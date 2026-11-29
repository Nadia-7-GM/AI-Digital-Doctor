"use client";

import Link from "next/link";
import {
  FaArrowLeft,
  FaHeartbeat,
  FaCalendarAlt,
  FaClock,
  FaUserMd,
  FaHistory,
} from "react-icons/fa";

export default function AppointmentsPage() {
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
                Appointments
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

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Appointments
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            My Appointments
          </h2>

          <p className="mt-2 text-gray-500">
            Manage your upcoming and previous doctor consultations.
          </p>
        </header>

        {/* Upcoming */}
        <section className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-gray-100 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FaCalendarAlt />
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Upcoming Appointments
              </h3>

              <p className="text-sm text-gray-500">
                Your scheduled doctor appointments will appear here.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-dashed border-gray-300 bg-slate-50 p-10 text-center">
            <FaCalendarAlt className="mx-auto text-4xl text-gray-300" />

            <h4 className="mt-4 text-lg font-bold text-gray-900">
              No upcoming appointments
            </h4>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              You don't have a scheduled appointment yet. Start a
              consultation request when you are ready.
            </p>

            <Link
              href="/patient/consultation"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <FaUserMd />
              Request Consultation
            </Link>
          </div>
        </section>

        {/* Appointment history */}
        <section className="mt-6 rounded-3xl bg-white p-6 shadow-lg ring-1 ring-gray-100 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
              <FaHistory />
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Appointment History
              </h3>

              <p className="text-sm text-gray-500">
                Your completed and previous appointments.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-gray-100 p-8 text-center">
            <p className="text-sm text-gray-500">
              No previous appointments available.
            </p>
          </div>
        </section>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <FaClock className="mt-1 shrink-0 text-blue-600" />

          <p className="text-sm leading-6 text-blue-700">
            Appointment times will be displayed according to your
            selected time zone.
          </p>
        </div>
      </div>
    </main>
  );
}