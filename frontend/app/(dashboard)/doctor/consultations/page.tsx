"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useSearchParams,
} from "next/navigation";

import Link from "next/link";
import api from "@/services/api";


interface Consultation {
  id: number;
  patient_name: string | null;
  diagnosis: string;
  prescription: string | null;
  created_at: string;
}


export default function DoctorConsultationsPage() {
  const searchParams =
    useSearchParams();

  const patientFromUrl =
    searchParams.get("patient") || "";

  const [patientId, setPatientId] =
    useState(patientFromUrl);

  const [symptoms, setSymptoms] =
    useState("");

  const [diagnosis, setDiagnosis] =
    useState("");

  const [prescription, setPrescription] =
    useState("");

  const [notes, setNotes] =
    useState("");

  const [consultations, setConsultations] =
    useState<Consultation[]>([]);


  const loadConsultations = async () => {
    try {
      const response =
        await api.get(
          "/consultations/doctor"
        );

      setConsultations(response.data);
    } catch (error) {
      console.error(error);
    }
  };


  useEffect(() => {
    loadConsultations();
  }, []);


  const submitConsultation = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    if (!patientId || !diagnosis.trim()) {
      return;
    }

    try {
      await api.post(
        "/consultations",
        {
          patient_id: Number(patientId),
          symptoms:
            symptoms || null,
          diagnosis,
          prescription:
            prescription || null,
          notes:
            notes || null,
        }
      );

      setSymptoms("");
      setDiagnosis("");
      setPrescription("");
      setNotes("");

      await loadConsultations();
    } catch (error) {
      console.error(
        "Consultation error:",
        error
      );
    }
  };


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
          Consultations
        </h1>

        <form
          onSubmit={submitConsultation}
          className="mt-6 space-y-4 rounded-2xl bg-white p-6 shadow-sm"
        >

          <input
            type="number"
            value={patientId}
            onChange={(e) =>
              setPatientId(e.target.value)
            }
            placeholder="Patient ID"
            className="w-full rounded-lg border p-3"
            required
          />

          <textarea
            value={symptoms}
            onChange={(e) =>
              setSymptoms(e.target.value)
            }
            placeholder="Symptoms"
            className="w-full rounded-lg border p-3"
          />

          <textarea
            value={diagnosis}
            onChange={(e) =>
              setDiagnosis(e.target.value)
            }
            placeholder="Diagnosis"
            className="w-full rounded-lg border p-3"
            required
          />

          <textarea
            value={prescription}
            onChange={(e) =>
              setPrescription(e.target.value)
            }
            placeholder="Prescription"
            className="w-full rounded-lg border p-3"
          />

          <textarea
            value={notes}
            onChange={(e) =>
              setNotes(e.target.value)
            }
            placeholder="Doctor notes"
            className="w-full rounded-lg border p-3"
          />

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white"
          >
            Save Consultation
          </button>

        </form>


        <h2 className="mt-10 text-2xl font-bold">
          Consultation History
        </h2>

        <div className="mt-4 space-y-4">
          {consultations.map(
            (consultation) => (
              <div
                key={consultation.id}
                className="rounded-xl bg-white p-5 shadow-sm"
              >
                <h3 className="font-semibold">
                  {consultation.patient_name ||
                    "Patient"}
                </h3>

                <p className="mt-2">
                  <strong>
                    Diagnosis:
                  </strong>{" "}
                  {consultation.diagnosis}
                </p>

                <p className="mt-1">
                  <strong>
                    Prescription:
                  </strong>{" "}
                  {consultation.prescription ||
                    "None"}
                </p>
              </div>
            )
          )}
        </div>

      </div>
    </main>
  );
}