"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/services/api";

type Consultation = {
  id: number;
  title: string;
  date: string;
  status: "Completed" | "In Progress";
};

export default function DashboardPage() {
  const router = useRouter();

  const [patientName, setPatientName] = useState("Patient");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [consultations] = useState<Consultation[]>([]);

 useEffect(() => {
  const getCurrentUser = async () => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      const response = await api.get("/auth/me");

      setPatientName(response.data.full_name);
    } catch (error) {
      console.error("Failed to get current user:", error);

      localStorage.removeItem("access_token");
      router.replace("/login");
    }
  };

  getCurrentUser();
}, [router]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    router.replace("/login");
  };

  const navigation = [
    {
      label: "Dashboard",
      icon: "▦",
      active: true,
      action: () => router.push("/patient"),
    },
    {
      label: "AI Doctor",
      icon: "✦",
      action: () => router.push("/patient/consultation"),
    },
    {
      label: "Symptom Checker",
      icon: "⌁",
      action: () => router.push("/patient/symptoms"),
    },
    {
      label: "Medical History",
      icon: "▤",
      action: () => router.push("/patient/history"),
    },
    {
      label: "Appointments",
      icon: "◷",
      action: () => router.push("/patient/appointments"),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* ================= SIDEBAR ================= */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-xl text-white shadow-lg shadow-blue-600/20">
            ✦
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              AI Digital Doctor
            </h1>
            <p className="text-xs text-slate-400">Patient Portal</p>
          </div>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="ml-auto text-xl text-slate-400 lg:hidden"
          >
            ×
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Main Menu
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                  item.active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                    item.active
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {item.icon}
                </span>

                {item.label}
              </button>
            ))}
          </nav>

          <p className="mb-3 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Account
          </p>

          <button
            onClick={() => router.push("/patient/profile")}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100">
              ◉
            </span>
            My Profile
          </button>
        </div>

        {/* Emergency */}
        <div className="px-4 pb-4">
          <div className="rounded-2xl border border-red-100 bg-red-50 p-4">
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-600">
                !
              </span>
              <span className="text-sm font-semibold text-red-800">
                Medical Emergency?
              </span>
            </div>

            <p className="mb-3 text-xs leading-5 text-red-600">
              AI Digital Doctor is not a replacement for emergency medical
              services.
            </p>

            <button
              type="button"
              className="w-full rounded-xl bg-red-600 py-2.5 text-xs font-semibold text-white transition hover:bg-red-700"
            >
              Emergency Help
            </button>
          </div>
        </div>

        {/* User */}
        <div className="border-t border-slate-100 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
              {patientName.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{patientName}</p>
              <p className="text-xs text-slate-400">Patient</p>
            </div>

            <button
              onClick={handleLogout}
              title="Logout"
              className="text-slate-400 transition hover:text-red-500"
            >
              ↪
            </button>
          </div>
        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <div className="lg:pl-72">
        {/* ================= HEADER ================= */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="flex h-20 items-center gap-4 px-4 sm:px-6 lg:px-8">
            {/* Mobile menu */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 lg:hidden"
            >
              ☰
            </button>

            {/* Search */}
            <div className="hidden max-w-md flex-1 md:block">
              <div className="flex items-center gap-3 rounded-xl bg-slate-100 px-4 py-2.5">
                <span className="text-slate-400">⌕</span>
                <input
                  type="text"
                  placeholder="Search your health information..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="ml-auto flex items-center gap-3">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() =>
                    setShowNotifications(!showNotifications)
                  }
                  className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50"
                >
                  ♧
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600" />
                </button>

                {showNotifications && (
                  <div className="absolute right-0 top-14 z-50 w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="font-semibold">Notifications</h3>
                      <span className="rounded-full bg-blue-50 px-2 py-1 text-xs text-blue-600">
                        1 new
                      </span>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-sm font-medium">
                        Welcome to AI Digital Doctor
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Your patient dashboard is ready.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-3 rounded-xl p-1.5 pr-3 transition hover:bg-slate-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                    {patientName.charAt(0).toUpperCase()}
                  </div>

                  <div className="hidden text-left sm:block">
                    <p className="text-sm font-semibold">{patientName}</p>
                    <p className="text-xs text-slate-400">Patient</p>
                  </div>

                  <span className="text-xs text-slate-400">⌄</span>
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 top-14 z-50 w-48 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                    <button
                      onClick={() => router.push("/patient/profile")}
                      className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-50"
                    >
                      My Profile
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full rounded-xl px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* ================= CONTENT ================= */}
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {/* Welcome */}
          <section className="mb-8">
            <p className="mb-1 text-sm font-medium text-blue-600">
              Patient Dashboard
            </p>

            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Good evening, {patientName} 👋
            </h2>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              How are you feeling today? Your digital health assistant is
              ready to help.
            </p>
          </section>

          {/* ================= HERO ================= */}
          <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-xl shadow-blue-600/10 sm:p-8">
            <div className="relative z-10 max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                AI Assistant Available
              </div>

              <h3 className="text-2xl font-bold sm:text-3xl">
                Start your AI health consultation
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                Describe your symptoms and health concerns. Our AI assistant
                can help you understand possible causes and guide you toward
                appropriate next steps.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() =>
                    router.push("/patient/consultation")
                  }
                  className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-lg transition hover:bg-blue-50"
                >
                  ✦ Start AI Consultation
                </button>

                <button
                  onClick={() => router.push("/patient/symptoms")}
                  className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  Check Symptoms
                </button>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -right-10 -top-20 hidden h-72 w-72 rounded-full bg-white/10 blur-3xl sm:block" />
            <div className="absolute -bottom-24 right-20 hidden h-64 w-64 rounded-full bg-indigo-300/20 blur-3xl sm:block" />

            <div className="absolute bottom-8 right-10 hidden text-8xl opacity-20 lg:block">
              ✚
            </div>
          </section>

          {/* ================= QUICK ACTIONS ================= */}
          <section className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">Quick Actions</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Access your most important health tools.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <button
                onClick={() =>
                  router.push("/patient/consultation")
                }
                className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  ✦
                </div>

                <h4 className="font-semibold">AI Doctor</h4>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Talk to your AI health assistant.
                </p>
              </button>

              <button
                onClick={() => router.push("/patient/symptoms")}
                className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                  ⌁
                </div>

                <h4 className="font-semibold">Symptom Checker</h4>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Analyze symptoms and get guidance.
                </p>
              </button>

              <button
                onClick={() => router.push("/dashboard/history")}
                className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-xl text-purple-600 transition group-hover:bg-purple-600 group-hover:text-white">
                  ▤
                </div>

                <h4 className="font-semibold">Medical History</h4>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Review your previous health records.
                </p>
              </button>

              <button
                onClick={() =>
                  router.push("/patient/appointments")
                }
                className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-600 transition group-hover:bg-orange-600 group-hover:text-white">
                  ◷
                </div>

                <h4 className="font-semibold">Appointments</h4>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Manage your upcoming appointments.
                </p>
              </button>
            </div>
          </section>

          {/* ================= HEALTH OVERVIEW ================= */}
          <section className="mb-8">
            <div className="mb-4">
              <h3 className="text-lg font-bold">Health Overview</h3>
              <p className="mt-1 text-sm text-slate-500">
                Your health information at a glance.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Consultations
                  </span>

                  <span className="rounded-lg bg-blue-50 px-2 py-1 text-blue-600">
                    ✦
                  </span>
                </div>

                <p className="mt-4 text-3xl font-bold">
                  {consultations.length}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Total consultations
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Medical Records
                  </span>

                  <span className="rounded-lg bg-purple-50 px-2 py-1 text-purple-600">
                    ▤
                  </span>
                </div>

                <p className="mt-4 text-3xl font-bold">0</p>

                <p className="mt-1 text-xs text-slate-400">
                  Records available
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Appointments
                  </span>

                  <span className="rounded-lg bg-orange-50 px-2 py-1 text-orange-600">
                    ◷
                  </span>
                </div>

                <p className="mt-4 text-3xl font-bold">0</p>

                <p className="mt-1 text-xs text-slate-400">
                  Upcoming appointments
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Health Profile
                  </span>

                  <span className="rounded-lg bg-emerald-50 px-2 py-1 text-emerald-600">
                    ✓
                  </span>
                </div>

                <p className="mt-4 text-lg font-bold text-emerald-600">
                  Not completed
                </p>

                <button
                  onClick={() =>
                    router.push("/patient/profile")
                  }
                  className="mt-2 text-xs font-medium text-blue-600 hover:underline"
                >
                  Complete profile →
                </button>
              </div>
            </div>
          </section>

          {/* ================= LOWER CONTENT ================= */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Recent consultations */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold">Recent Consultations</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Your latest AI health consultations.
                  </p>
                </div>

                <button
                  onClick={() =>
                    router.push("/patient/history")
                  }
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  View all
                </button>
              </div>

              {consultations.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-600">
                    ✦
                  </div>

                  <h4 className="font-semibold">
                    No consultations yet
                  </h4>

                  <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-500">
                    Your completed AI consultations will appear here.
                  </p>

                  <button
                    onClick={() =>
                      router.push("/patient/consultation")
                    }
                    className="mt-4 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    Start First Consultation
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {consultations.map((consultation) => (
                    <div
                      key={consultation.id}
                      className="flex items-center gap-4 rounded-xl border border-slate-100 p-4"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        ✦
                      </div>

                      <div className="flex-1">
                        <p className="text-sm font-semibold">
                          {consultation.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {consultation.date}
                        </p>
                      </div>

                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                        {consultation.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Health assistant */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  ✦
                </div>

                <div>
                  <h3 className="font-bold">Your AI Health Assistant</h3>
                  <p className="text-xs text-emerald-600">
                    ● Available now
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-700">
                    What can I help with?
                  </p>

                  <ul className="mt-3 space-y-2 text-xs text-slate-500">
                    <li>• Understand your symptoms</li>
                    <li>• Get health information</li>
                    <li>• Prepare for a doctor visit</li>
                    <li>• Review your health history</li>
                  </ul>
                </div>

                <button
                  onClick={() =>
                    router.push("/patient/consultation")
                  }
                  className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Talk to AI Doctor
                </button>
              </div>
            </section>
          </div>

          {/* ================= DISCLAIMER ================= */}
          <section className="mt-8 rounded-2xl border border-amber-100 bg-amber-50 p-5">
            <div className="flex gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                !
              </div>

              <div>
                <h4 className="text-sm font-semibold text-amber-900">
                  Important Health Notice
                </h4>

                <p className="mt-1 text-xs leading-5 text-amber-800">
                  AI Digital Doctor provides informational health guidance
                  and is not a substitute for professional medical diagnosis
                  or emergency care. Always consult a qualified healthcare
                  professional when appropriate.
                </p>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-8 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} AI Digital Doctor. All rights
            reserved.
          </footer>
        </main>
      </div>
    </div>
  );
}