"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FaArrowLeft,
  FaHeartbeat,
  FaUserCircle,
  FaEnvelope,
  FaIdBadge,
  FaCog,
  FaSignOutAlt,
  FaTrashAlt,
  FaSave,
  FaTimes,
  FaCheckCircle,
} from "react-icons/fa";
import api from "@/services/api";

interface User {
  id: number;
  full_name: string;
  email: string;
  date_of_birth: string | null;
  gender: string | null;
  phone: string | null;
  role: string;
}

interface Preferences {
  response_style: string;
  timezone: string;
  language: string;
  chat_history: boolean;
  medical_records: boolean;
  medical_consent: boolean;
}

const defaultPreferences: Preferences = {
  response_style: "Default",
  timezone: "UTC",
  language: "English",
  chat_history: true,
  medical_records: true,
  medical_consent: false,
};

function calculateAge(dateOfBirth: string | null) {
  if (!dateOfBirth) return null;

  const today = new Date();
  const birthDate = new Date(dateOfBirth);

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDifference =
    today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 &&
      today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}

export default function ProfilePage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);

  const [preferences, setPreferences] =
    useState<Preferences>(defaultPreferences);

  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPreferences, setSavingPreferences] =
    useState(false);

  const [editingProfile, setEditingProfile] =
    useState(false);

  const [editName, setEditName] = useState("");
  const [editDateOfBirth, setEditDateOfBirth] = useState("");
  const [editGender, setEditGender] = useState("");
  const [editPhone, setEditPhone] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const [profileResponse, preferencesResponse] =
        await Promise.all([
          api.get("/auth/me"),
          api.get("/users/me/preferences"),
        ]);

      const profile = profileResponse.data;

      setUser(profile);

      setEditName(profile.full_name || "");
      setEditDateOfBirth(profile.date_of_birth || "");
      setEditGender(profile.gender || "");
      setEditPhone(profile.phone || "");

      setPreferences({
        ...defaultPreferences,
        ...preferencesResponse.data,
      });
    } catch (error: any) {
      console.error("PROFILE ERROR:", error);

      if (error?.response?.status === 401) {
        localStorage.removeItem("access_token");
        router.replace("/login");
        return;
      }

      setError(
        error?.response?.data?.detail ||
          "Unable to load your profile."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    const name = editName.trim();

    if (name.length < 2) {
      setError(
        "Full name must contain at least 2 characters."
      );
      return;
    }

    try {
      setSavingProfile(true);
      setError("");
      setMessage("");

      const response = await api.patch("/users/me", {
        full_name: name,
        date_of_birth: editDateOfBirth || null,
        gender: editGender || null,
        phone: editPhone || null,
      });

      setUser(response.data.user);

      setEditName(response.data.user.full_name);
      setEditDateOfBirth(
        response.data.user.date_of_birth || ""
      );
      setEditGender(
        response.data.user.gender || ""
      );
      setEditPhone(
        response.data.user.phone || ""
      );

      setEditingProfile(false);
      setMessage("Profile updated successfully.");
    } catch (error: any) {
      console.error("UPDATE PROFILE ERROR:", error);

      setError(
        error?.response?.data?.detail ||
          "Unable to update your profile."
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handleCancelEdit = () => {
    setEditName(user?.full_name || "");
    setEditDateOfBirth(user?.date_of_birth || "");
    setEditGender(user?.gender || "");
    setEditPhone(user?.phone || "");

    setEditingProfile(false);
    setError("");
  };

  const updatePreference = <
    K extends keyof Preferences
  >(
    key: K,
    value: Preferences[K]
  ) => {
    setPreferences((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const handleSavePreferences = async () => {
    try {
      setSavingPreferences(true);
      setError("");
      setMessage("");

      const response = await api.patch(
        "/users/me/preferences",
        preferences
      );

      setPreferences(response.data);

      setMessage(
        "Your preferences have been saved successfully."
      );
    } catch (error: any) {
      console.error(
        "UPDATE PREFERENCES ERROR:",
        error
      );

      setError(
        error?.response?.data?.detail ||
          "Unable to save your preferences."
      );
    } finally {
      setSavingPreferences(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    router.replace("/login");
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <FaHeartbeat className="mx-auto animate-pulse text-5xl text-blue-600" />

          <p className="mt-4 text-gray-600">
            Loading your profile...
          </p>
        </div>
      </main>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-20 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow">
              <FaHeartbeat size={22} />
            </div>

            <div>
              <h1 className="font-bold text-gray-900">
                AI Digital Doctor
              </h1>

              <p className="text-xs text-gray-500">
                My Profile
              </p>
            </div>
          </div>

          <Link
            href="/patient"
            className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
          >
            <FaArrowLeft />

            <span className="hidden sm:inline">
              Dashboard
            </span>
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
        {/* Page Header */}
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Account
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            Profile & Settings
          </h2>

          <p className="mt-2 text-gray-500">
            Manage your account and healthcare preferences.
          </p>
        </header>

        {/* Messages */}
        {message && (
          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
            <FaCheckCircle />
            <span>{message}</span>
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* ================= PROFILE ================= */}
        <section className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-100">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-700 to-cyan-600 px-6 py-8 text-white sm:px-8">
            <div className="flex items-center gap-5">
              <FaUserCircle
                size={76}
                className="shrink-0"
              />

              <div className="min-w-0">
                <h3 className="truncate text-2xl font-bold">
                  {user.full_name}
                </h3>

                <p className="mt-1 text-blue-100">
                  {user.role}
                </p>

                <p className="mt-1 truncate text-sm text-blue-100">
                  {user.email}
                </p>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="p-6 sm:p-8">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  Personal Information
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Your basic personal and contact information.
                </p>
              </div>

              {!editingProfile ? (
                <button
                  type="button"
                  onClick={() => {
                    setEditName(user.full_name);
                    setEditDateOfBirth(
                      user.date_of_birth || ""
                    );
                    setEditGender(user.gender || "");
                    setEditPhone(user.phone || "");
                    setEditingProfile(true);
                    setMessage("");
                    setError("");
                  }}
                  className="shrink-0 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Edit Profile
                </button>
              ) : (
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    disabled={savingProfile}
                    className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                  >
                    <FaTimes />
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveProfile}
                    disabled={savingProfile}
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                  >
                    <FaSave />

                    {savingProfile
                      ? "Saving..."
                      : "Save"}
                  </button>
                </div>
              )}
            </div>

            {/* IMPORTANT: Every item is now a separate grid item */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Full Name */}
              <InfoCard
                icon={<FaUserCircle />}
                label="Full Name"
              >
                {editingProfile ? (
                  <input
                    value={editName}
                    onChange={(e) =>
                      setEditName(e.target.value)
                    }
                    maxLength={100}
                    className="mt-3 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 font-semibold text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder="Enter your full name"
                  />
                ) : (
                  <p className="mt-3 font-semibold text-gray-900">
                    {user.full_name}
                  </p>
                )}
              </InfoCard>

              {/* Date of Birth */}
              <InfoCard
                icon={<FaIdBadge />}
                label="Date of Birth"
              >
                {editingProfile ? (
                  <input
                    type="date"
                    value={editDateOfBirth}
                    onChange={(e) =>
                      setEditDateOfBirth(e.target.value)
                    }
                    className="mt-3 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 font-semibold text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                ) : (
                  <p className="mt-3 font-semibold text-gray-900">
                    {user.date_of_birth || "Not provided"}
                  </p>
                )}
              </InfoCard>

              {/* Age */}
              <InfoCard
                icon={<FaHeartbeat />}
                label="Age"
              >
                <p className="mt-3 font-semibold text-gray-900">
                  {calculateAge(user.date_of_birth) !== null
                    ? `${calculateAge(
                        user.date_of_birth
                      )} years`
                    : "Not provided"}
                </p>
              </InfoCard>

              {/* Gender */}
              <InfoCard
                icon={<FaUserCircle />}
                label="Gender"
              >
                {editingProfile ? (
                  <select
                    value={editGender}
                    onChange={(e) =>
                      setEditGender(e.target.value)
                    }
                    className="mt-3 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 font-semibold text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">
                      Select gender
                    </option>
                    <option value="Male">
                      Male
                    </option>
                    <option value="Female">
                      Female
                    </option>
                    <option value="Other">
                      Other
                    </option>
                    <option value="Prefer not to say">
                      Prefer not to say
                    </option>
                  </select>
                ) : (
                  <p className="mt-3 font-semibold text-gray-900">
                    {user.gender || "Not provided"}
                  </p>
                )}
              </InfoCard>

              {/* Phone */}
              <InfoCard
                icon={<FaEnvelope />}
                label="Phone Number"
              >
                {editingProfile ? (
                  <input
                    type="tel"
                    value={editPhone}
                    onChange={(e) =>
                      setEditPhone(e.target.value)
                    }
                    placeholder="Enter phone number"
                    className="mt-3 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 font-semibold text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                ) : (
                  <p className="mt-3 font-semibold text-gray-900">
                    {user.phone || "Not provided"}
                  </p>
                )}
              </InfoCard>

              {/* Email */}
              <InfoCard
                icon={<FaEnvelope />}
                label="Email Address"
              >
                <p className="mt-3 break-all font-semibold text-gray-900">
                  {user.email}
                </p>
              </InfoCard>

              {/* Patient ID */}
              <InfoCard
                icon={<FaIdBadge />}
                label="Patient ID"
              >
                <p className="mt-3 font-semibold text-gray-900">
                  #{user.id}
                </p>
              </InfoCard>

              {/* Account Type */}
              <InfoCard
                icon={<FaHeartbeat />}
                label="Account Type"
              >
                <p className="mt-3 font-semibold capitalize text-gray-900">
                  {user.role}
                </p>
              </InfoCard>
            </div>

            <p className="mt-5 text-xs leading-5 text-gray-400">
              Email and patient ID are account identifiers and
              cannot be changed from the patient portal.
            </p>
          </div>
        </section>

        {/* ================= PREFERENCES ================= */}
        <section className="mt-6 rounded-3xl bg-white p-6 shadow-lg ring-1 ring-gray-100 sm:p-8">
          <SectionHeading
            icon={<FaCog />}
            title="Preferences"
            description="Customize how your patient portal and AI assistant work."
          />

          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <SelectField
              label="Response Style"
              value={preferences.response_style}
              onChange={(value) =>
                updatePreference(
                  "response_style",
                  value
                )
              }
              options={[
                "Default",
                "Concise",
                "Detailed",
              ]}
            />

            <SelectField
              label="Time Zone"
              value={preferences.timezone}
              onChange={(value) =>
                updatePreference(
                  "timezone",
                  value
                )
              }
              options={[
                "UTC",
                "Asia/Karachi",
                "Asia/Dubai",
                "Asia/Kolkata",
                "Europe/London",
                "America/New_York",
              ]}
            />

            <SelectField
              label="Language"
              value={preferences.language}
              onChange={(value) =>
                updatePreference(
                  "language",
                  value
                )
              }
              options={[
                "English",
                "Urdu",
              ]}
            />
          </div>

          <div className="mt-6 space-y-3">
            <ToggleRow
              title="Reference Chat History"
              description="Allow the AI assistant to use previous conversations for context."
              enabled={preferences.chat_history}
              onChange={(value) =>
                updatePreference(
                  "chat_history",
                  value
                )
              }
            />

            <ToggleRow
              title="Reference Medical Records"
              description="Allow the assistant to use available medical records when appropriate."
              enabled={preferences.medical_records}
              onChange={(value) =>
                updatePreference(
                  "medical_records",
                  value
                )
              }
            />

            <ToggleRow
              title="Medical Record Consent"
              description="Allow the AI assistant to retrieve connected medical records for personalized assistance."
              enabled={preferences.medical_consent}
              onChange={(value) =>
                updatePreference(
                  "medical_consent",
                  value
                )
              }
            />
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={handleSavePreferences}
              disabled={savingPreferences}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FaSave />

              {savingPreferences
                ? "Saving Preferences..."
                : "Save Preferences"}
            </button>
          </div>
        </section>

        {/* ================= ACCOUNT ================= */}
        <section className="mt-6 rounded-3xl bg-white p-6 shadow-lg ring-1 ring-gray-100 sm:p-8">
          <SectionHeading
            icon={<FaUserCircle />}
            title="Account"
            description="Manage your current session."
          />

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-4 rounded-2xl border border-gray-200 p-5 text-left transition hover:border-red-200 hover:bg-red-50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <FaSignOutAlt />
              </div>

              <div>
                <h4 className="font-semibold text-gray-900">
                  Log Out
                </h4>

                <p className="mt-1 text-sm text-gray-500">
                  Sign out from this device.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                const confirmed = window.confirm(
                  "Are you sure you want to delete your account? This action cannot be undone."
                );

                if (confirmed) {
                  alert(
                    "Account deletion will be connected to the backend account-management module."
                  );
                }
              }}
              className="flex w-full items-center gap-4 rounded-2xl border border-gray-200 p-5 text-left transition hover:border-red-200 hover:bg-red-50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <FaTrashAlt />
              </div>

              <div>
                <h4 className="font-semibold text-red-600">
                  Delete Account
                </h4>

                <p className="mt-1 text-sm text-gray-500">
                  Permanently remove your account and
                  associated data.
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* ================= SAFETY ================= */}
        <section className="mt-6 rounded-2xl border border-amber-100 bg-amber-50 p-5">
          <p className="text-sm leading-6 text-amber-800">
            <strong>Important:</strong> AI Digital Doctor
            provides AI-generated health information and does
            not replace a qualified healthcare professional.
            For diagnosis, treatment decisions, or urgent
            concerns, consult a doctor.
          </p>
        </section>

        <p className="mt-6 text-center text-xs text-gray-400">
          AI Digital Doctor • Patient Portal
        </p>
      </div>
    </main>
  );
}

/* ================= INFO CARD ================= */

function InfoCard({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 rounded-2xl bg-slate-50 p-5">
      {/* Icon + Label always stay on same horizontal line */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
          {icon}
        </div>

        <span className="text-sm font-medium text-gray-500">
          {label}
        </span>
      </div>

      {/* Value comes underneath with proper spacing */}
      <div className="min-w-0">
        {children}
      </div>
    </div>
  );
}

/* ================= SECTION HEADING ================= */

function SectionHeading({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        {icon}
      </div>

      <div className="min-w-0">
        <h3 className="text-xl font-bold text-gray-900">
          {title}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {description}
        </p>
      </div>
    </div>
  );
}

/* ================= SELECT FIELD ================= */

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </span>

      <select
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      >
        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

/* ================= TOGGLE ROW ================= */

function ToggleRow({
  title,
  description,
  enabled,
  onChange,
}: {
  title: string;
  description: string;
  enabled: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-gray-100 p-5">
      <div className="min-w-0">
        <h4 className="font-semibold text-gray-900">
          {title}
        </h4>

        <p className="mt-1 max-w-xl text-sm leading-6 text-gray-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={() => onChange(!enabled)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${
          enabled
            ? "bg-blue-600"
            : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
            enabled
              ? "left-6"
              : "left-1"
          }`}
        />
      </button>
    </div>
  );
}