
import hashlib
import os
import secrets
import zipfile

from io import BytesIO
from pathlib import Path

from cryptography.fernet import Fernet
from dotenv import load_dotenv
from fastapi import HTTPException, UploadFile


BACKEND_DIR = Path(__file__).resolve().parents[2]

load_dotenv(BACKEND_DIR / ".env")

STORAGE_DIR = BACKEND_DIR / "private_doctor_documents"


def cipher() -> Fernet:
    key = os.environ.get("DOCTOR_APP_FERNET_KEY")

    if not key:
        raise RuntimeError(
            "DOCTOR_APP_FERNET_KEY is missing in backend/.env"
        )

    try:
        return Fernet(key.encode("utf-8"))
    except (ValueError, TypeError) as exc:
        raise RuntimeError(
            "Invalid document encryption key"
        ) from exc


def encrypt_field(value: str) -> str:
    return cipher().encrypt(
        value.encode("utf-8")
    ).decode("ascii")


def decrypt_field(value: str) -> str:
    return cipher().decrypt(
        value.encode("ascii")
    ).decode("utf-8")


def detect_file_type(
    raw: bytes,
    filename: str,
    is_cv: bool,
) -> str:
    name = filename.lower()

    if raw.startswith(b"%PDF-") and name.endswith(".pdf"):
        return "application/pdf"

    if raw.startswith(b"\xff\xd8\xff") and name.endswith(
        (".jpg", ".jpeg")
    ):
        return "image/jpeg"

    if raw.startswith(b"\x89PNG\r\n\x1a\n") and name.endswith(".png"):
        return "image/png"

    if is_cv:
        if (
            raw.startswith(
                b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1"
            )
            and name.endswith(".doc")
        ):
            return "application/msword"

        if raw.startswith(b"PK\x03\x04") and name.endswith(".docx"):
            try:
                with zipfile.ZipFile(BytesIO(raw)) as archive:
                    if "word/document.xml" in archive.namelist():
                        return (
                            "application/vnd.openxmlformats-officedocument."
                            "wordprocessingml.document"
                        )
            except (zipfile.BadZipFile, OSError):
                pass

    raise HTTPException(
        status_code=422,
        detail=f"Unsupported document type: {filename}",
    )


async def store_file(
    file: UploadFile,
    *,
    is_cv: bool = False,
) -> dict:
    max_size = (10 if is_cv else 5) * 1024 * 1024

    raw = await file.read(max_size + 1)
    await file.close()

    if not raw or len(raw) > max_size:
        raise HTTPException(
            status_code=413,
            detail="Document is empty or exceeds the size limit",
        )

    filename = (
        file.filename or "document"
    ).replace("/", "_").replace("\\", "_")[:180]

    mime_type = detect_file_type(
        raw,
        filename,
        is_cv,
    )

    STORAGE_DIR.mkdir(
        parents=True,
        exist_ok=True,
        mode=0o700,
    )

    storage_name = secrets.token_hex(24) + ".enc"
    destination = STORAGE_DIR / storage_name

    encrypted_data = cipher().encrypt(raw)

    with destination.open("xb") as output:
        output.write(encrypted_data)

    try:
        os.chmod(destination, 0o600)
    except OSError:
        pass

    return {
        "original_filename": filename,
        "storage_name": storage_name,
        "mime_type": mime_type,
        "byte_size": len(raw),
        "sha256": hashlib.sha256(raw).hexdigest(),
    }


def read_file(storage_name: str) -> bytes:
    if (
        len(storage_name) != 52
        or not storage_name.endswith(".enc")
    ):
        raise HTTPException(404, "Document not found")

    path = STORAGE_DIR / storage_name

    if not path.is_file():
        raise HTTPException(404, "Document not found")

    return cipher().decrypt(path.read_bytes())


def remove_file(storage_name: str) -> None:
    (STORAGE_DIR / storage_name).unlink(
        missing_ok=True
    )
