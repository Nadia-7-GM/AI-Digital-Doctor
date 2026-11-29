"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "next/navigation";

import Link from "next/link";
import api from "@/services/api";


interface Patient {
  id: number;
  full_name: string;
  email: string;
  date_of_birth: string | null;
  gender: string | null;
  phone: string | null;
}


export default function PatientDetailsPage() {
  const params = useParams();

  const patientId =
    params.id as string;

  const [patient, setPatient] =
    useState<Patient | null>(null);

  const [loading, setLoading] =
    useState(true);


  useEffect(() => {
    if (!patientId) return;

    api
      .get(
        `/doctor/patients/${patientId}`
      )
      .then((response) => {
        setPatient(response.data);
      })
      .catch((error) => {
        console.error(
          "Patient details error:",
          error
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, [patientId]);


  if (loading) {
    return (
      <main className="p-8">
        Loading patient...
      </main>
    );
  }


  if (!patient) {
    return (
      <main className="p-8">
        Patient not found.
      </main>
    );
  }


  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/doctor/patients"
          className="text-blue-600"
        >
          ← Patients
        </Link>

        <div className="mt-6 rounded-2xl bg-white p-7 shadow-sm">

          <h1 className="text-3xl font-bold">
            {patient.full_name}
          </h1>

          <div className="mt-6 grid gap-5 md:grid-cols-2">

            <Detail
              label="Email"
              value={patient.email}
            />

            <Detail
              label="Phone"
              value={patient.phone}
            />

            <Detail
              label="Gender"
              value={patient.gender}
            />

            <Detail
              label="Date of Birth"
              value={patient.date_of_birth}
            />

          </div>

          <Link
            href={`/doctor/consultations?patient=${patient.id}`}
            className="mt-7 inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Start Consultation
          </Link>

        </div>
      </div>
    </main>
  );
}


function Detail({
  label,
  value,
}: {
  label: string;
  value: string | null;
}) {
  return (
    <div>
      <p className="text-sm text-gray-500">
        {label}
      </p>

      <p className="mt-1 font-medium">
        {value || "Not provided"}
      </p>
    </div>
  );
}