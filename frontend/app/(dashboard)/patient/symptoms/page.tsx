"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaArrowLeft,
  FaHeartbeat,
  FaNotesMedical,
  FaStethoscope,
  FaCheckCircle,
} from "react-icons/fa";

const symptomList = [
  "Cough",
  "Fever",
  "Chest pain",
  "Shortness of breath",
  "Fatigue",
  "Wheezing",
  "Headache",
  "Sore throat",
];

export default function SymptomsPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleSymptom = (symptom: string) => {
    setSelected((current) =>
      current.includes(symptom)
        ? current.filter((item) => item !== symptom)
        : [...current, symptom]
    );
  };

  const submitSymptoms = (e: React.FormEvent) => {
    e.preventDefault();

    if (selected.length === 0) return;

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
                Symptoms Checker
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
            Health Assessment
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            Symptoms Checker
          </h2>

          <p className="mt-2 text-gray-500">
            Tell us what symptoms you are experiencing.
          </p>
        </header>

        {submitted ? (
          <div className="rounded-3xl bg-white p-10 text-center shadow-xl">
            <FaCheckCircle className="mx-auto text-6xl text-green-500" />

            <h3 className="mt-5 text-2xl font-bold text-gray-900">
              Symptoms Recorded
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-gray-500">
              Your symptoms have been recorded for the next AI
              assessment step.
            </p>

            <button
              onClick={() => setSubmitted(false)}
              className="mt-7 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Update Symptoms
            </button>
          </div>
        ) : (
          <form
            onSubmit={submitSymptoms}
            className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-gray-100 sm:p-8"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <FaStethoscope size={25} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  Select your symptoms
                </h3>

                <p className="text-sm text-gray-500">
                  Select all that apply.
                </p>
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {symptomList.map((symptom) => {
                const active = selected.includes(symptom);

                return (
                  <button
                    key={symptom}
                    type="button"
                    onClick={() => toggleSymptom(symptom)}
                    className={`rounded-xl border p-4 text-left font-medium transition ${
                      active
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-gray-200 bg-white text-gray-700 hover:border-blue-200 hover:bg-blue-50"
                    }`}
                  >
                    <span className="flex items-center justify-between">
                      {symptom}

                      {active && (
                        <FaCheckCircle className="text-blue-600" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7">
              <label
                htmlFor="duration"
                className="mb-2 block text-sm font-semibold text-gray-800"
              >
                How long have you had these symptoms?
              </label>

              <select
                id="duration"
                required
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select duration</option>
                <option value="today">Today</option>
                <option value="few-days">A few days</option>
                <option value="week">About a week</option>
                <option value="weeks">Several weeks</option>
                <option value="months">Several months</option>
              </select>
            </div>

            <div className="mt-6">
              <label
                htmlFor="notes"
                className="mb-2 block text-sm font-semibold text-gray-800"
              >
                Additional details
              </label>

              <textarea
                id="notes"
                rows={5}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any additional information..."
                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <FaNotesMedical className="mt-1 shrink-0 text-amber-600" />

              <p className="text-sm leading-6 text-amber-800">
                This tool is for informational support and does not
                provide a medical diagnosis.
              </p>
            </div>

            <button
              type="submit"
              disabled={selected.length === 0 || !duration}
              className="mt-6 w-full rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              Continue Assessment
            </button>
          </form>
        )}
      </div>
    </main>
  );
}