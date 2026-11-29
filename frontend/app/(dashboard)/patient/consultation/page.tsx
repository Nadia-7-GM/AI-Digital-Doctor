"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaArrowLeft,
  FaHeartbeat,
  FaUserMd,
  FaCalendarAlt,
  FaClock,
  FaNotesMedical,
  FaCheckCircle,
} from "react-icons/fa";

export default function ConsultationPage() {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    reason: "",
    date: "",
    time: "",
    notes: "",
  });

  const submitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <nav className="border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
              <FaHeartbeat size={22} />
            </div>

            <div>
              <h1 className="font-bold text-gray-900">
                AI Digital Doctor
              </h1>
              <p className="text-xs text-gray-500">
                Doctor Consultation
              </p>
            </div>
          </div>

          <Link
            href="/patient"
            className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-600"
          >
            <FaArrowLeft />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-10">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Doctor Consultation
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            Request a Consultation
          </h2>

          <p className="mt-2 text-gray-500">
            Tell us what you need help with and your preferred
            consultation time.
          </p>
        </header>

        {submitted ? (
          <div className="rounded-3xl bg-white p-10 text-center shadow-xl">
            <FaCheckCircle className="mx-auto text-6xl text-green-500" />

            <h3 className="mt-5 text-2xl font-bold text-gray-900">
              Request Submitted
            </h3>

            <p className="mx-auto mt-3 max-w-md text-gray-500">
              Your consultation request has been recorded. You can
              check your appointment status from the Appointments page.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/patient/appointments"
                className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                View Appointments
              </Link>

              <button
                onClick={() => setSubmitted(false)}
                className="rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
              >
                New Request
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={submitRequest}
            className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-gray-100 sm:p-8"
          >
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <FaUserMd size={25} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  Consultation Details
                </h3>
                <p className="text-sm text-gray-500">
                  Please provide the information below.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label
                  htmlFor="reason"
                  className="mb-2 block text-sm font-semibold text-gray-800"
                >
                  Reason for consultation
                </label>

                <select
                  id="reason"
                  required
                  value={form.reason}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      reason: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Select a reason</option>
                  <option value="general">General health concern</option>
                  <option value="xray">X-ray / prediction discussion</option>
                  <option value="symptoms">Symptoms discussion</option>
                  <option value="followup">Follow-up consultation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="date"
                    className="mb-2 block text-sm font-semibold text-gray-800"
                  >
                    Preferred date
                  </label>

                  <div className="relative">
                    <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                      id="date"
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          date: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-gray-200 px-11 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="time"
                    className="mb-2 block text-sm font-semibold text-gray-800"
                  >
                    Preferred time
                  </label>

                  <div className="relative">
                    <FaClock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                      id="time"
                      type="time"
                      required
                      value={form.time}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          time: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-gray-200 px-11 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="notes"
                  className="mb-2 block text-sm font-semibold text-gray-800"
                >
                  Additional information
                </label>

                <div className="relative">
                  <FaNotesMedical className="absolute left-4 top-4 text-gray-400" />

                  <textarea
                    id="notes"
                    rows={5}
                    value={form.notes}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        notes: e.target.value,
                      })
                    }
                    placeholder="Briefly describe anything the doctor should know..."
                    className="w-full resize-none rounded-xl border border-gray-200 px-11 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-700">
              Please provide accurate information. A consultation
              request does not replace emergency medical care.
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Submit Consultation Request
            </button>
          </form>
        )}
      </div>
    </main>
  );
}