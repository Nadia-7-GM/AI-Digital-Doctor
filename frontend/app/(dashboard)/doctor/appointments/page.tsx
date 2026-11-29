"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";
import api from "@/services/api";


interface Appointment {
  id: number;
  patient_name: string | null;
  appointment_date: string;
  reason: string | null;
  status: string;
}


export default function DoctorAppointmentsPage() {
  const [appointments, setAppointments] =
    useState<Appointment[]>([]);

  const [loading, setLoading] =
    useState(true);


  const loadAppointments = async () => {
    try {
      const response =
        await api.get(
          "/appointments/doctor"
        );

      setAppointments(response.data);
    } catch (error) {
      console.error(
        "Appointments error:",
        error
      );
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadAppointments();
  }, []);


  const updateStatus = async (
    id: number,
    status: string
  ) => {
    try {
      await api.patch(
        `/appointments/${id}/status`,
        { status }
      );

      await loadAppointments();
    } catch (error) {
      console.error(
        "Status update error:",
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
          Appointments
        </h1>

        {loading ? (
          <p className="mt-6">
            Loading appointments...
          </p>
        ) : appointments.length === 0 ? (
          <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
            No appointments yet.
          </div>
        ) : (
          <div className="mt-6 space-y-4">

            {appointments.map(
              (appointment) => (
                <div
                  key={appointment.id}
                  className="rounded-xl bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-4 md:flex-row">

                    <div>
                      <h2 className="font-semibold">
                        {appointment.patient_name ||
                          "Patient"}
                      </h2>

                      <p className="mt-1 text-sm text-gray-500">
                        {new Date(
                          appointment.appointment_date
                        ).toLocaleString()}
                      </p>

                      <p className="mt-2">
                        {appointment.reason ||
                          "No reason provided"}
                      </p>

                      <p className="mt-2 text-sm font-medium">
                        Status:{" "}
                        {appointment.status}
                      </p>
                    </div>

                    {appointment.status ===
                      "pending" && (
                      <div className="flex gap-2">

                        <button
                          onClick={() =>
                            updateStatus(
                              appointment.id,
                              "confirmed"
                            )
                          }
                          className="rounded-lg bg-green-600 px-4 py-2 text-white"
                        >
                          Confirm
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(
                              appointment.id,
                              "rejected"
                            )
                          }
                          className="rounded-lg bg-red-600 px-4 py-2 text-white"
                        >
                          Reject
                        </button>

                      </div>
                    )}

                  </div>
                </div>
              )
            )}

          </div>
        )}
      </div>
    </main>
  );
}