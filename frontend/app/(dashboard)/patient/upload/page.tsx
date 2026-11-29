"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaArrowLeft,
  FaCloudUploadAlt,
  FaFileMedical,
  FaHeartbeat,
  FaTimes,
} from "react-icons/fa";

export default function UploadXrayPage() {
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [message, setMessage] = useState("");

  const handleFile = (selectedFile: File | undefined) => {
    if (!selectedFile) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/jpg",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setMessage("Please select a JPG, JPEG, or PNG image.");
      setFile(null);
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setMessage("File size must be less than 10 MB.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setMessage("");
  };

  const handleUpload = () => {
    if (!file) {
      setMessage("Please select a chest X-ray first.");
      return;
    }

    /*
      Backend prediction API will be connected here.

      Example later:

      const formData = new FormData();
      formData.append("file", file);

      await api.post("/prediction/predict", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    */

    setMessage(
      "X-ray selected successfully. AI analysis API will be connected next."
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Navbar */}
      <nav className="border-b border-gray-200 bg-white/90 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow">
              <FaHeartbeat size={22} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-900">
                AI Digital Doctor
              </h1>

              <p className="text-xs text-gray-500">
                Chest X-ray Analysis
              </p>
            </div>
          </div>

          <Link
            href="/patient"
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
          >
            <FaArrowLeft />
            Dashboard
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-4xl px-6 py-10">
        {/* Heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600">
            AI DIAGNOSIS
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            Upload Chest X-ray
          </h2>

          <p className="mt-2 text-gray-500">
            Upload a chest X-ray image for AI-powered analysis.
          </p>
        </div>

        {/* Upload Card */}
        <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-gray-100">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              handleFile(e.dataTransfer.files?.[0]);
            }}
            className={`rounded-2xl border-2 border-dashed p-12 text-center transition ${
              dragging
                ? "border-blue-600 bg-blue-50"
                : "border-gray-300 bg-gray-50"
            }`}
          >
            <FaCloudUploadAlt className="mx-auto text-6xl text-blue-600" />

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              Upload your chest X-ray
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Drag and drop your image here, or select a file.
            </p>

            <p className="mt-2 text-xs text-gray-400">
              JPG, JPEG or PNG • Maximum 10 MB
            </p>

            <label className="mt-6 inline-flex cursor-pointer items-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow transition hover:bg-blue-700">
              <FaCloudUploadAlt className="mr-2" />
              Choose X-ray
              <input
                type="file"
                accept="image/jpeg,image/jpg,image/png"
                className="hidden"
                onChange={(e) =>
                  handleFile(e.target.files?.[0])
                }
              />
            </label>
          </div>

          {/* Selected File */}
          {file && (
            <div className="mt-6 flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 p-4">
              <div className="flex items-center gap-3">
                <FaFileMedical className="text-2xl text-blue-600" />

                <div>
                  <p className="font-semibold text-gray-900">
                    {file.name}
                  </p>

                  <p className="text-xs text-gray-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>

              <button
                onClick={() => setFile(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-white hover:text-red-600"
              >
                <FaTimes />
              </button>
            </div>
          )}

          {/* Message */}
          {message && (
            <div className="mt-5 rounded-xl bg-blue-50 p-4 text-sm font-medium text-blue-700">
              {message}
            </div>
          )}

          {/* Analyze */}
          <button
            onClick={handleUpload}
            disabled={!file}
            className="mt-6 w-full rounded-xl bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            Analyze X-ray
          </button>

          <p className="mt-4 text-center text-xs text-gray-400">
            AI predictions are intended to support healthcare professionals
            and should not replace medical advice.
          </p>
        </div>
      </div>
    </main>
  );
}