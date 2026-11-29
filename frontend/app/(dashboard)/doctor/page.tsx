"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  FaUserMd,
  FaUsers,
  FaCalendarCheck,
  FaNotesMedical,
  FaFileMedical,
  FaSignOutAlt,
} from "react-icons/fa";
import api from "@/services/api";

interface CurrentUser {
  role: string;
}

interface DoctorProfile {
  id: number;
  full_name: string;
  specialization: string;
  verification_status: string;
}

interface Patient {
  id: number;
}

interface Appointment {
  id: number;
  status: string;
}

function httpStatus(error: unknown): number | undefined {
  return (error as { response?: { status?: number } })?.response?.status;
}

export default function DoctorDashboard() {
  const router = useRouter();
  const [profile, setProfile] = useState<DoctorProfile | null>(null);
  const [patientCount, setPatientCount] = useState(0);
  const [appointmentCount, setAppointmentCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      if (!localStorage.getItem("access_token")) {
        router.replace("/login");
        return;
      }

      try {
        // Check the actual account role BEFORE calling doctor endpoints.
        const me = await api.get<CurrentUser>("/auth/me");
        if (!active) return;

        const role = String(me.data.role || "").trim().toLowerCase();
        if (role === "patient") {
          router.replace("/patient");
          return;
        }
        if (role === "admin") {
          router.replace("/admin");
          return;
        }
        if (role !== "doctor") {
          setError("Your account does not have Doctor access.");
          return;
        }

        const profileResponse = await api.get<DoctorProfile>("/doctor/profile");
        if (!active) return;

        const doctor = profileResponse.data;
        if (doctor.verification_status.toLowerCase() !== "approved") {
          setError("Your Doctor account is awaiting admin verification.");
          return;
        }

        setProfile(doctor);

        // Keep the main dashboard accessible even if a stats API fails.
        const [patientsResult, appointmentsResult] = await Promise.allSettled([
          api.get<Patient[]>("/doctor/patients"),
          api.get<Appointment[]>("/appointments/doctor"),
        ]);
        if (!active) return;

        if (patientsResult.status === "fulfilled") {
          setPatientCount(patientsResult.value.data.length);
        } else {
          setWarning("Some dashboard statistics are temporarily unavailable.");
        }

        if (appointmentsResult.status === "fulfilled") {
          const appointments = appointmentsResult.value.data;
          setAppointmentCount(appointments.length);
          setPendingCount(
            appointments.filter((item) => item.status.toLowerCase() === "pending").length
          );
        } else {
          setWarning("Some dashboard statistics are temporarily unavailable.");
        }
      } catch (err: unknown) {
        if (!active) return;
        const status = httpStatus(err);

        if (status === 401) {
          localStorage.removeItem("access_token");
          router.replace("/login");
          return;
        }
        if (status === 403) {
          setError("Doctor access is not approved or permitted for this account.");
          return;
        }
        if (status === 404) {
          setError("Doctor profile was not found. Contact the website administrator.");
          return;
        }
        setError("Could not load your Doctor Dashboard. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadDashboard();
    return () => { active = false; };
  }, [router]);

  function logout() {
    localStorage.removeItem("access_token");
    router.replace("/login");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100">
        <p className="text-lg text-gray-600">Loading doctor dashboard...</p>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
        <div className="max-w-lg rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">Doctor access</h1>
          <p className="mt-3 text-sm text-slate-600">
            {error || "Your Doctor profile is currently unavailable."}
          </p>
          <button onClick={logout} className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">
            Sign in with another account
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <p className="font-medium text-blue-600">Doctor Portal</p>
              <h1 className="mt-1 text-3xl font-bold text-slate-900">
                Welcome, Dr. {profile.full_name}
              </h1>
              <p className="mt-2 text-gray-500">{profile.specialization}</p>
            </div>
            <button onClick={logout} className="flex items-center gap-2 rounded-lg border px-4 py-2 text-red-600 hover:bg-red-50">
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>

        {warning && (
          <p role="status" className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
            {warning}
          </p>
        )}

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <DashboardCard title="Patients" value={patientCount} icon={<FaUsers />} />
          <DashboardCard title="Appointments" value={appointmentCount} icon={<FaCalendarCheck />} />
          <DashboardCard title="Pending Appointments" value={pendingCount} icon={<FaNotesMedical />} />
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <DoctorLink href="/doctor/patients" title="Patients" description="View registered patients." icon={<FaUsers />} />
          <DoctorLink href="/doctor/appointments" title="Appointments" description="Manage patient appointments." icon={<FaCalendarCheck />} />
          <DoctorLink href="/doctor/consultations" title="Consultations" description="Diagnosis and consultation notes." icon={<FaUserMd />} />
          <DoctorLink href="/doctor/reports" title="Reports" description="Review patient medical reports." icon={<FaFileMedical />} />
        </div>
      </div>
    </main>
  );
}

function DashboardCard({ title, value, icon }: { title: string; value: number; icon: ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="text-2xl text-blue-600">{icon}</div>
      <p className="mt-4 text-gray-500">{title}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
    </div>
  );
}

function DoctorLink({ href, title, description, icon }: { href: string; title: string; description: string; icon: ReactNode }) {
  return (
    <Link href={href} className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="text-2xl text-blue-600">{icon}</div>
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-gray-500">{description}</p>
    </Link>
  );
}
