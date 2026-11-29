"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/services/api";

interface Doctor {
  full_name: string;
  email: string;
  phone: string | null;
  specialization: string;
  qualification: string;
  license_number: string;
  verification_status: string;
  experience_years: number | null;
  hospital_clinic: string | null;
  bio: string | null;
}

export default function DoctorProfilePage() {
  const router = useRouter();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      if (!localStorage.getItem("access_token")) {
        router.replace("/login");
        return;
      }

      try {
        const me = await api.get<{ role: string }>("/auth/me");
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
          setError("Doctor access is required.");
          return;
        }

        const response = await api.get<Doctor>("/doctor/profile");
        if (!active) return;

        if (response.data.verification_status.toLowerCase() !== "approved") {
          setError("Your Doctor profile is awaiting admin approval.");
          return;
        }
        setDoctor(response.data);
      } catch (err: unknown) {
        if (!active) return;
        const status = (err as { response?: { status?: number } })?.response?.status;
        if (status === 401) {
          localStorage.removeItem("access_token");
          router.replace("/login");
          return;
        }
        if (status === 403) {
          setError("Your Doctor profile is not approved or accessible yet.");
          return;
        }
        setError("Doctor profile could not be loaded.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadProfile();
    return () => { active = false; };
  }, [router]);

  if (loading) {
    return <main className="p-8">Loading profile...</main>;
  }

  if (!doctor) {
    return (
      <main className="min-h-screen bg-slate-100 p-8">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-7 shadow-sm">
          <h1 className="text-xl font-bold">Doctor Profile</h1>
          <p className="mt-3 text-slate-600">{error || "Doctor profile not found."}</p>
          <Link href="/doctor" className="mt-5 inline-block text-blue-600">Back to Doctor Dashboard</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/doctor" className="text-blue-600">← Doctor Dashboard</Link>
        <div className="mt-6 rounded-2xl bg-white p-7 shadow-sm">
          <h1 className="text-3xl font-bold">Dr. {doctor.full_name}</h1>
          <p className="mt-2 text-blue-600">{doctor.specialization}</p>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <Item title="Email" value={doctor.email} />
            <Item title="Phone" value={doctor.phone} />
            <Item title="Qualification" value={doctor.qualification} />
            <Item title="License Number" value={doctor.license_number} />
            <Item title="Verification" value={doctor.verification_status} />
            <Item title="Experience" value={doctor.experience_years !== null ? `${doctor.experience_years} years` : null} />
            <Item title="Hospital / Clinic" value={doctor.hospital_clinic} />
          </div>
          {doctor.bio && (
            <div className="mt-7">
              <h2 className="font-semibold">About</h2>
              <p className="mt-2 text-gray-600">{doctor.bio}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function Item({ title, value }: { title: string; value: string | null }) {
  return (
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-1 font-medium">{value || "Not provided"}</p>
    </div>
  );
}
