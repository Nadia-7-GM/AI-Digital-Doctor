
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
    FaArrowLeft,
    FaCheckCircle,
    FaDownload,
    FaHeartbeat,
    FaSearch,
    FaShieldAlt,
    FaTimesCircle,
    FaUserMd,
} from "react-icons/fa";

import api from "@/services/api";

type Status = "pending" | "approved" | "rejected";

type Application = {
    id: number;
    user_id: number;
    status: Status;
    full_name: string;
    email: string;
    specialization: string;
    medical_council: string;
    license_number: string;
    experience_years: number;
    hospital_clinic: string;
    practice_country: string;
    created_at: string;
    reviewed_at: string | null;
    review_notes: string | null;
};

type Qualification = {
    id: number;
    country: string;
    university: string;
    degree: string;
    graduation_year: number;
};

type DocumentItem = {
    id: number;
    document_type: string;
    original_filename: string;
    byte_size: number;
};

type Detail = Application & {
    date_of_birth: string | null;
    gender: string | null;
    phone: string | null;
    nationality: string;
    id_type: string;
    id_number: string | null;
    license_issue_date: string;
    license_expiry_date: string;
    license_type: string;
    disciplinary_history: string;
    disciplinary_details: string | null;
    specialist_registration_number: string | null;
    insurance_provider: string | null;
    policy_number: string | null;
    policy_expiry_date: string | null;
    licensed_scope: string;
    qualifications: Qualification[];
    documents: DocumentItem[];
};

type Checks = {
    verified_identity: boolean;
    verified_license: boolean;
    verified_qualifications: boolean;
    verified_scope: boolean;
};

const initialChecks: Checks = {
    verified_identity: false,
    verified_license: false,
    verified_qualifications: false,
    verified_scope: false,
};

function StatusBadge({ status }: { status: Status }) {
    const color =
        status === "approved"
            ? "bg-emerald-50 text-emerald-700"
            : status === "rejected"
                ? "bg-rose-50 text-rose-700"
                : "bg-amber-50 text-amber-700";

    const label =
        status === "pending"
            ? "Pending Review"
            : status === "approved"
                ? "Approved"
                : "Rejected";

    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${color}`}
        >
            {label}
        </span>
    );
}

function Info({
    label,
    value,
}: {
    label: string;
    value?: string | number | null;
}) {
    return (
        <div className="min-w-0 rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">{label}</p>
            <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                {value === null || value === undefined || value === ""
                    ? "Not provided"
                    : value}
            </p>
        </div>
    );
}

export default function DoctorApplicationsAdminPage() {
    const router = useRouter();

    const [applications, setApplications] = useState<
        Application[]
    >([]);

    const [selected, setSelected] = useState<Detail | null>(null);
    const [filter, setFilter] = useState("pending");
    const [search, setSearch] = useState("");
    const [notes, setNotes] = useState("");
    const [checks, setChecks] = useState<Checks>(initialChecks);

    const [loading, setLoading] = useState(true);
    const [detailLoading, setDetailLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [allowed, setAllowed] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        let active = true;

        async function initialize() {
            if (!localStorage.getItem("access_token")) {
                router.replace("/login");
                return;
            }

            try {
                const me = await api.get<{ role: string }>("/auth/me");

                if (!active) return;

                if (me.data.role.toLowerCase() !== "admin") {
                    setError(
                        "Only administrators can review doctor applications."
                    );
                    return;
                }

                setAllowed(true);

                const response = await api.get<Application[]>(
                    "/admin/doctor-applications"
                );

                if (active) setApplications(response.data);
            } catch (err: unknown) {
                const status = (
                    err as { response?: { status?: number } }
                )?.response?.status;

                if (status === 401) {
                    router.replace("/login");
                } else if (active) {
                    setError(
                        "Unable to load applications. Check your admin permissions and backend."
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        void initialize();

        return () => {
            active = false;
        };
    }, [router]);

    async function refresh() {
        const response = await api.get<Application[]>(
            "/admin/doctor-applications"
        );
        setApplications(response.data);
    }

    async function openApplication(id: number) {
        setDetailLoading(true);
        setSelected(null);
        setError("");
        setMessage("");

        try {
            const response = await api.get<Detail>(
                `/admin/doctor-applications/${id}`
            );

            setSelected(response.data);
            setNotes(response.data.review_notes || "");
            setChecks(initialChecks);
        } catch {
            setError("Unable to load the selected application.");
        } finally {
            setDetailLoading(false);
        }
    }

    async function downloadDocument(doc: DocumentItem) {
        if (!selected) return;

        setError("");

        try {
            const response = await api.get<Blob>(
                `/admin/doctor-applications/${selected.id}/documents/${doc.id}`,
                { responseType: "blob" }
            );

            const url = URL.createObjectURL(response.data);

            const anchor = document.createElement("a");
            anchor.href = url;
            anchor.download = doc.original_filename || `document-${doc.id}`;

            document.body.appendChild(anchor);
            anchor.click();
            anchor.remove();

            window.setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 2000);
        } catch {
            setError("Document download failed. Check your Admin session.");
        }
    }

    async function review(decision: "approved" | "rejected") {
        if (!selected || selected.status !== "pending" || submitting) {
            return;
        }

        setError("");
        setMessage("");

        if (notes.trim().length < 5) {
            setError("Please write at least 5 characters of review notes.");
            return;
        }

        if (
            decision === "approved" &&
            !Object.values(checks).every(Boolean)
        ) {
            setError(
                "Complete all four independent verification checks before approval."
            );
            return;
        }

        if (
            decision === "approved" &&
            !window.confirm(
                "Have you independently verified this doctor's identity, medical council registration, qualifications, and licensed practice scope?"
            )
        ) {
            return;
        }

        setSubmitting(true);

        try {
            const response = await api.patch<Application>(
                `/admin/doctor-applications/${selected.id}/review`,
                {
                    decision,
                    review_notes: notes.trim(),
                    ...checks,
                }
            );

            setSelected((prev) =>
                prev ? { ...prev, ...response.data } : null
            );

            await refresh();

            setMessage(
                `Application ${decision}. The backend confirmed the decision.`
            );
        } catch (err: unknown) {
            const status = (
                err as { response?: { status?: number } }
            )?.response?.status;

            if (status === 409) {
                setError(
                    "Application status changed or an existing Doctor record conflicts."
                );
            } else {
                setError(
                    "The server did not confirm the review decision."
                );
            }
        } finally {
            setSubmitting(false);
        }
    }

    const displayed = applications.filter((application) => {
        if (filter !== "all" && application.status !== filter) {
            return false;
        }

        const term = search.toLowerCase().trim();

        if (!term) return true;

        return [
            application.full_name,
            application.email,
            application.specialization,
            application.license_number,
        ]
            .join(" ")
            .toLowerCase()
            .includes(term);
    });

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-50 text-indigo-700">
                <FaHeartbeat className="mr-3 animate-pulse" />
                Loading applications...
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#F7F9FE] px-5 py-8 text-slate-800 sm:px-8">
            <div className="mx-auto max-w-7xl">
                <Link
                    href="/admin"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700"
                >
                    <FaArrowLeft />
                    Back to Admin
                </Link>

                <div className="mt-6 flex items-center gap-3">
                    <div className="rounded-2xl bg-indigo-100 p-4 text-indigo-700">
                        <FaUserMd className="text-2xl" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-extrabold sm:text-3xl">
                            Doctor Applications
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Review identity, qualifications and medical registration.
                        </p>
                    </div>
                </div>

                {error && (
                    <p
                        role="alert"
                        className="mt-5 rounded-xl bg-rose-50 p-4 text-sm text-rose-700"
                    >
                        {error}
                    </p>
                )}

                {message && (
                    <p
                        role="status"
                        className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
                    >
                        {message}
                    </p>
                )}

                {!allowed ? (
                    <div className="mt-8 rounded-2xl bg-white p-8 text-center">
                        <FaShieldAlt className="mx-auto text-3xl text-slate-400" />
                        <p className="mt-3 text-slate-600">
                            Administrator authorization required.
                        </p>
                    </div>
                ) : (
                    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
                        <section className="rounded-3xl bg-white p-5 shadow-sm">
                            <h2 className="text-lg font-bold">
                                Submitted Applications
                            </h2>

                            <div className="relative mt-4">
                                <FaSearch className="absolute left-4 top-4 text-sm text-slate-400" />

                                <input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search applicant..."
                                    className="w-full rounded-xl bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                            </div>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {[
                                    "all",
                                    "pending",
                                    "approved",
                                    "rejected",
                                ].map((item) => (
                                    <button
                                        key={item}
                                        type="button"
                                        onClick={() => setFilter(item)}
                                        className={`rounded-xl px-3 py-2 text-xs font-semibold capitalize ${filter === item
                                                ? "bg-indigo-600 text-white"
                                                : "bg-slate-100 text-slate-600"
                                            }`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>

                            <div className="mt-5 space-y-3">
                                {displayed.length === 0 && (
                                    <p className="py-8 text-center text-sm text-slate-500">
                                        No applications found.
                                    </p>
                                )}

                                {displayed.map((application) => (
                                    <button
                                        key={application.id}
                                        type="button"
                                        onClick={() =>
                                            openApplication(application.id)
                                        }
                                        className={`w-full rounded-2xl p-4 text-left transition ${selected?.id === application.id
                                                ? "bg-indigo-50"
                                                : "bg-slate-50 hover:bg-indigo-50"
                                            }`}
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <p className="font-bold text-slate-900">
                                                {application.full_name}
                                            </p>

                                            <StatusBadge status={application.status} />
                                        </div>

                                        <p className="mt-1 break-all text-xs text-slate-500">
                                            {application.email}
                                        </p>

                                        <p className="mt-2 text-sm text-indigo-700">
                                            {application.specialization}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </section>

                        <section className="min-w-0 rounded-3xl bg-white p-5 shadow-sm sm:p-7">
                            {detailLoading ? (
                                <p>Loading application details...</p>
                            ) : !selected ? (
                                <div className="py-20 text-center text-slate-500">
                                    <FaUserMd className="mx-auto text-4xl text-indigo-200" />
                                    <p className="mt-4">
                                        Select an application to review.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-7">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <h2 className="text-2xl font-bold text-slate-900">
                                                {selected.full_name}
                                            </h2>

                                            <p className="mt-1 text-sm text-slate-500">
                                                Application #{selected.id}
                                            </p>
                                        </div>

                                        <StatusBadge status={selected.status} />
                                    </div>

                                    <div>
                                        <h3 className="mb-3 font-bold">
                                            Personal and Identity Details
                                        </h3>

                                        <div className="grid gap-3 sm:grid-cols-2">
                                            <Info label="Email" value={selected.email} />
                                            <Info label="Phone" value={selected.phone} />
                                            <Info label="DOB" value={selected.date_of_birth} />
                                            <Info label="Gender" value={selected.gender} />
                                            <Info label="Nationality" value={selected.nationality} />
                                            <Info label="ID Type" value={selected.id_type} />
                                            <Info label="ID Number" value={selected.id_number} />
                                            <Info
                                                label="Practice Country"
                                                value={selected.practice_country}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-3 font-bold">
                                            Medical License
                                        </h3>

                                        <div className="grid gap-3 sm:grid-cols-2">
                                            <Info
                                                label="Medical Council"
                                                value={selected.medical_council}
                                            />
                                            <Info
                                                label="Registration Number"
                                                value={selected.license_number}
                                            />
                                            <Info
                                                label="Issue Date"
                                                value={selected.license_issue_date}
                                            />
                                            <Info
                                                label="Expiry Date"
                                                value={selected.license_expiry_date}
                                            />
                                            <Info
                                                label="License Type"
                                                value={selected.license_type}
                                            />
                                            <Info
                                                label="Disciplinary History"
                                                value={selected.disciplinary_history}
                                            />
                                            <Info
                                                label="Disciplinary Details"
                                                value={selected.disciplinary_details}
                                            />
                                            <Info
                                                label="Specialist Registration"
                                                value={
                                                    selected.specialist_registration_number
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-3 font-bold">
                                            Specialty and Workplace
                                        </h3>

                                        <div className="grid gap-3 sm:grid-cols-2">
                                            <Info
                                                label="Specialty"
                                                value={selected.specialization}
                                            />
                                            <Info
                                                label="Experience"
                                                value={`${selected.experience_years} years`}
                                            />
                                            <Info
                                                label="Hospital/Clinic"
                                                value={selected.hospital_clinic}
                                            />
                                            <Info
                                                label="Licensed Jurisdictions"
                                                value={selected.licensed_scope}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-3 font-bold">
                                            Insurance
                                        </h3>

                                        <div className="grid gap-3 sm:grid-cols-2">
                                            <Info
                                                label="Provider"
                                                value={selected.insurance_provider}
                                            />
                                            <Info
                                                label="Policy Number"
                                                value={selected.policy_number}
                                            />
                                            <Info
                                                label="Policy Expiry"
                                                value={selected.policy_expiry_date}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-3 font-bold">
                                            Qualifications
                                        </h3>

                                        <div className="space-y-3">
                                            {selected.qualifications.map((q) => (
                                                <div
                                                    key={q.id}
                                                    className="rounded-xl bg-slate-50 p-4"
                                                >
                                                    <p className="font-bold">{q.degree}</p>
                                                    <p className="mt-1 text-sm text-slate-600">
                                                        {q.university}, {q.country}
                                                    </p>
                                                    <p className="mt-1 text-xs text-slate-500">
                                                        Graduated: {q.graduation_year}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-3 font-bold">
                                            Supporting Documents
                                        </h3>

                                        <div className="space-y-2">
                                            {selected.documents.map((doc) => (
                                                <div
                                                    key={doc.id}
                                                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"
                                                >
                                                    <div className="min-w-0">
                                                        <p className="break-all text-sm font-semibold">
                                                            {doc.original_filename}
                                                        </p>

                                                        <p className="mt-1 text-xs text-slate-500">
                                                            {doc.document_type}
                                                        </p>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            downloadDocument(doc)
                                                        }
                                                        className="flex items-center gap-2 rounded-lg bg-indigo-100 px-3 py-2 text-xs font-semibold text-indigo-700"
                                                    >
                                                        <FaDownload />
                                                        Download
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {selected.status === "pending" ? (
                                        <div className="rounded-2xl bg-indigo-50 p-5">
                                            <h3 className="font-bold text-slate-900">
                                                Administrator Verification
                                            </h3>

                                            <p className="mt-2 text-xs leading-6 text-slate-600">
                                                Check each item only after independently
                                                verifying it. The checkboxes themselves
                                                do not verify a medical license.
                                            </p>

                                            <div className="mt-4 space-y-3">
                                                {(
                                                    [
                                                        [
                                                            "verified_identity",
                                                            "Identity independently verified",
                                                        ],
                                                        [
                                                            "verified_license",
                                                            "License checked against official council registry",
                                                        ],
                                                        [
                                                            "verified_qualifications",
                                                            "Qualifications and specialty verified",
                                                        ],
                                                        [
                                                            "verified_scope",
                                                            "Authorized practice scope verified",
                                                        ],
                                                    ] as const
                                                ).map(([key, label]) => (
                                                    <label
                                                        key={key}
                                                        className="flex items-start gap-3 text-sm"
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={checks[key]}
                                                            onChange={(e) =>
                                                                setChecks((prev) => ({
                                                                    ...prev,
                                                                    [key]: e.target.checked,
                                                                }))
                                                            }
                                                            className="mt-1 accent-indigo-600"
                                                        />
                                                        {label}
                                                    </label>
                                                ))}
                                            </div>

                                            <label
                                                htmlFor="review_notes"
                                                className="mt-5 block text-sm font-semibold"
                                            >
                                                Review Notes
                                            </label>

                                            <textarea
                                                id="review_notes"
                                                rows={4}
                                                value={notes}
                                                onChange={(e) => setNotes(e.target.value)}
                                                placeholder="Document your verification findings..."
                                                className="mt-2 w-full rounded-xl bg-white p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                            />

                                            <div className="mt-5 flex flex-wrap gap-3">
                                                <button
                                                    type="button"
                                                    disabled={submitting}
                                                    onClick={() => review("approved")}
                                                    className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                                                >
                                                    <FaCheckCircle />
                                                    Approve
                                                </button>

                                                <button
                                                    type="button"
                                                    disabled={submitting}
                                                    onClick={() => review("rejected")}
                                                    className="flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                                                >
                                                    <FaTimesCircle />
                                                    Reject
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="rounded-xl bg-slate-50 p-5">
                                            <p className="font-bold">
                                                Review Completed
                                            </p>
                                            <p className="mt-2 text-sm text-slate-600">
                                                {selected.review_notes ||
                                                    "No review notes available."}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </section>
                    </div>
                )}
            </div>
        </main>
    );
}
