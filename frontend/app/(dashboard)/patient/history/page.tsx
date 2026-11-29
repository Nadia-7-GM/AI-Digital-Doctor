"use client";

import Link from "next/link";
import {
  FaArrowLeft,
  FaHeartbeat,
  FaHistory,
  FaFileMedical,
} from "react-icons/fa";

interface Prediction {
  id: number;
  date: string;
  fileName: string;
  result: string;
  confidence: string;
  status: string;
}

export default function PredictionHistoryPage() {
  const predictions: Prediction[] = [];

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
                Prediction History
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

      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600">
            HISTORY
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            Prediction History
          </h2>

          <p className="mt-2 text-gray-500">
            Review your previous AI chest X-ray predictions.
          </p>
        </div>

        {predictions.length === 0 ? (
          <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-xl ring-1 ring-gray-100">
            <FaHistory className="mx-auto text-6xl text-blue-200" />

            <h3 className="mt-6 text-2xl font-bold text-gray-900">
              No predictions yet
            </h3>

            <p className="mx-auto mt-3 max-w-md text-gray-500">
              Your previous chest X-ray analyses will appear here
              once you start using the AI prediction service.
            </p>

            <Link
              href="/patient/upload"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <FaFileMedical />
              Upload X-ray
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {predictions.map((prediction) => (
              <div
                key={prediction.id}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {prediction.fileName}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {prediction.date}
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold text-blue-600">
                      {prediction.result}
                    </p>

                    <p className="text-sm text-gray-500">
                      Confidence: {prediction.confidence}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}