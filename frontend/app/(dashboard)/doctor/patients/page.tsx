"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/services/api";

interface Patient {
  id: number;
  full_name: string;
  email: string;
  gender: string | null;
  phone: string | null;
}

export default function DoctorPatientsPage() {
  const [patients, setPatients] =
    useState<Patient[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    api
      .get("/doctor/patients")
      .then((response) => {
        setPatients(response.data);
      })
      .catch((error) => {
        console.error(
          "Patients error:",
          error
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/doctor"
          className="text-blue-600"
        >
          ← Doctor Dashboard
        </Link>

        <h1 className="mt-5 text-3xl font-bold">
          Patients
        </h1>

        {loading ? (
          <p className="mt-6">
            Loading patients...
          </p>
        ) : patients.length === 0 ? (
          <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
            No patients found.
          </div>
        ) : (
          <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm">

            {patients.map((patient) => (
              <Link
                key={patient.id}
                href={`/doctor/patients/${patient.id}`}
                className="flex justify-between border-b p-5 hover:bg-slate-50"
              >
                <div>
                  <h2 className="font-semibold">
                    {patient.full_name}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {patient.email}
                  </p>
                </div>

                <span className="text-blue-600">
                  View →
                </span>
              </Link>
            ))}

          </div>
        )}
      </div>
    </main>
  );
}