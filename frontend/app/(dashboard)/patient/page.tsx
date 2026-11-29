

"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import {

  FaUpload,

  FaRobot,

  FaHistory,

  FaFileMedical,

  FaUserCircle,

  FaSignOutAlt,

  FaHeartbeat,

  FaCalendarAlt,

  FaChevronLeft,

  FaChevronRight,

  FaArrowRight,

  FaStethoscope,

  FaBolt,

  FaHome,

} from "react-icons/fa";

import api from "@/services/api";

interface User {

  id: number;

  full_name: string;

  email: string;

  role: string;

}

const services = [

  {

    title: "Upload Chest X-ray",

    desc: "Upload a new chest X-ray for AI-powered analysis.",

    icon: FaUpload,

    href: "/patient/upload",

    iconBg: "bg-blue-50",

    iconColor: "text-blue-600",

  },

  {

    title: "Prediction History",

    desc: "View your previous AI diagnosis and predictions.",

    icon: FaHistory,

    href: "/patient/history",

    iconBg: "bg-violet-50",

    iconColor: "text-violet-600",

  },

  {

    title: "Medical Reports",

    desc: "View and download your generated medical reports.",

    icon: FaFileMedical,

    href: "/patient/reports",

    iconBg: "bg-emerald-50",

    iconColor: "text-emerald-600",

  },

  {

    title: "AI Assistant",

    desc: "Chat with your AI Digital Doctor for assistance.",

    icon: FaRobot,

    href: "/patient/chat",

    iconBg: "bg-purple-50",

    iconColor: "text-purple-600",

  },

  {

    title: "Symptoms Checker",

    desc: "Enter your symptoms and get AI-assisted health guidance.",

    icon: FaHeartbeat,

    href: "/patient/symptoms",

    iconBg: "bg-rose-50",

    iconColor: "text-rose-500",

  },

  {

    title: "Doctor Consultation",

    desc: "Request and manage consultations with a doctor.",

    icon: FaStethoscope,

    href: "/patient/consultation",

    iconBg: "bg-cyan-50",

    iconColor: "text-cyan-600",

  },

  {

    title: "Appointments",

    desc: "View your upcoming and previous doctor appointments.",

    icon: FaCalendarAlt,

    href: "/patient/appointments",

    iconBg: "bg-amber-50",

    iconColor: "text-amber-600",

  },

];

export default function PatientDashboard() {

  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);

  const [loading, setLoading] = useState(true);

  const [desktopSidebarOpen, setDesktopSidebarOpen] =

    useState(true);

  const [mobileSidebarOpen, setMobileSidebarOpen] =

    useState(false);

  useEffect(() => {

    const getCurrentUser = async () => {

      const token = localStorage.getItem("access_token");

      if (!token) {

        router.replace("/login");

        return;

      }

      try {

        const response = await api.get("/auth/me");

        setUser(response.data);

      } catch (error: any) {

        console.error("AUTH ERROR:", error);

        console.error("STATUS:", error?.response?.status);

        console.error("DATA:", error?.response?.data);

        setLoading(false);

      } finally {

        setLoading(false);

      }

    };

    getCurrentUser();

  }, [router]);

  const handleLogout = () => {

    localStorage.removeItem("access_token");

    router.replace("/login");

  };

const closeMobileSidebar = () => {

    setMobileSidebarOpen(false);

  };

  if (loading) {

    return (

      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">

        <div className="text-center">

          <div className="mx-auto flex h-20 w-20 animate-pulse items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-xl shadow-blue-200">

            <FaHeartbeat className="text-4xl text-white" />

          </div>

          <h2 className="mt-6 text-xl font-bold text-slate-800">

            AI Digital Doctor

          </h2>

          <p className="mt-2 text-sm text-slate-500">

            Loading your dashboard...

          </p>

        </div>

      </main>

    );

  }

  if (!user) {

    return null;

  }

  const firstName =

    user.full_name.trim().split(/\s+/)[0] || "there";

  return (

    <div className="min-h-screen bg-[#F7F9FE] font-sans text-slate-800">

      {mobileSidebarOpen && (

        <button

          type="button"

          aria-label="Close sidebar"

          onClick={closeMobileSidebar}

          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[3px] lg:hidden"

        />

      )}

      <aside

        id="patient-sidebar"

        aria-label="Patient navigation"

        className={`

          fixed inset-y-0 left-0 z-50

          flex w-[270px] max-w-[85vw] flex-col

          bg-white

          shadow-2xl shadow-slate-300/20

          transition-transform duration-300 ease-in-out

          lg:shadow-none

          ${

            mobileSidebarOpen

              ? "translate-x-0"

              : "-translate-x-full"

          }

          ${

            desktopSidebarOpen

              ? "lg:translate-x-0"

              : "lg:-translate-x-full"

          }

        `}

      >

        <div className="flex min-h-[90px] items-center gap-2 px-5">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 shadow-lg shadow-indigo-200">

              <FaHeartbeat className="text-xl text-white" />

            </div>

            <div>

              <h1 className="text-[16px] font-extrabold leading-tight tracking-tight text-slate-900">

                AI Digital

                <span className="block text-blue-600">

                  Doctor

                </span>

              </h1>

              <p className="mt-1 text-[9px] font-semibold tracking-widest text-slate-400">

                SMART HEALTHCARE

              </p>

            </div>

          </div>

        </div>

        <div className="px-5 pt-8 pb-3">

          <p className="px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">

            Main Menu

          </p>

        </div>

        <nav

          aria-label="Main navigation"

          className="flex-1 space-y-1.5 overflow-y-auto px-4 pb-6"

        >

          <Link

            href="/patient"

            aria-current="page"

            onClick={closeMobileSidebar}

            className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:shadow-lg"

          >

            <FaHome className="shrink-0 text-base" />

            <span className="flex-1">

              Home

            </span>

            <FaChevronRight className="text-[10px] opacity-70" />

          </Link>

          {services.map((service) => {

            const Icon = service.icon;

            return (

              <Link

                key={service.href}

                href={service.href}

                onClick={closeMobileSidebar}

                className="group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium text-slate-500 transition-all duration-200 hover:bg-blue-50 hover:text-blue-700"

              >

                <Icon className="shrink-0 text-base text-slate-400 transition-colors group-hover:text-blue-600" />

                <span className="flex-1">

                  {service.title}

                </span>

                <FaChevronRight className="text-[10px] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />

              </Link>

            );

          })}

        </nav>

        <div className="bg-white p-4">

          <button

            type="button"

            onClick={handleLogout}

            className="flex w-full items-center justify-center gap-3 rounded-xl bg-red-50 px-4 py-3.5 text-sm font-semibold text-red-600 transition-all duration-200 hover:bg-red-100"

          >

            <FaSignOutAlt className="text-base" />

            Logout

          </button>

        </div>

      </aside>

      <div

        className={`

          min-h-screen

          transition-[margin] duration-300 ease-in-out

          ${

            desktopSidebarOpen

              ? "lg:ml-[270px]"

              : "lg:ml-0"

          }

        `}

      >

        <header className="sticky top-0 z-30 bg-white/95 shadow-sm shadow-slate-100/60 backdrop-blur-xl">

          <div className="flex min-h-[82px] items-center justify-between gap-4 px-5 sm:px-8 xl:px-10">

            <div className="flex min-w-0 items-center gap-3 sm:gap-4">

              <button

                type="button"

                onClick={() =>

                  setMobileSidebarOpen((prev) => !prev)

                }

                aria-label="Toggle navigation"

                aria-controls="patient-sidebar"

                aria-expanded={mobileSidebarOpen}

                title="Toggle navigation"

                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100 lg:hidden"

              >

                <FaChevronRight className="text-xs" />

              </button>

              <button

                type="button"

                onClick={() =>

                  setDesktopSidebarOpen((prev) => !prev)

                }

                aria-label={

                  desktopSidebarOpen

                    ? "Collapse sidebar"

                    : "Expand sidebar"

                }

                aria-controls="patient-sidebar"

                aria-expanded={desktopSidebarOpen}

                title={

                  desktopSidebarOpen

                    ? "Collapse sidebar"

                    : "Expand sidebar"

                }

                className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100 lg:flex"

              >

                {desktopSidebarOpen ? (
                  <FaChevronLeft className="text-xs" />
                ) : (
                  <FaChevronRight className="text-xs" />
                )}

              </button>

              <div className="min-w-0">

                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">

                  Health Hub

                </h2>

                <p className="mt-1 hidden text-xs font-medium text-slate-500 sm:block sm:text-sm">

                  Your healthcare tools, all in one place.

                </p>

              </div>

            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <Link
                href="/patient/apply-doctor"
                title="Apply as a Doctor"
                aria-label="Apply as a Doctor"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3 text-sm font-semibold text-white shadow-sm transition hover:from-blue-700 hover:to-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:h-11 sm:px-4"
              >
                <FaStethoscope className="text-base" />
                <span className="hidden md:inline">Apply as a Doctor</span>
              </Link>
              <Link
  
                href="/patient/profile"
  
                aria-label="My Profile"
  
                title="My Profile"
  
                className="group relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 shadow-sm transition-all hover:bg-blue-100 hover:shadow-md"
  
              >
  
                <FaUserCircle className="text-[29px]" />
  
                <span className="pointer-events-none absolute right-0 top-full z-20 mt-2 whitespace-nowrap rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">
  
                  My Profile
  
                </span>
  
              </Link>
            </div>

          </div>

        </header>

        <main className="mx-auto max-w-[1500px] space-y-9 px-5 py-7 sm:px-8 xl:px-10 xl:py-10">

          <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#7C3AED] text-white shadow-xl shadow-indigo-200/40">

            <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-white/5 blur-2xl" />

            <div className="pointer-events-none absolute -bottom-40 right-20 h-80 w-80 rounded-full bg-fuchsia-400/20 blur-3xl" />

            <div className="pointer-events-none absolute left-1/2 top-0 h-60 w-60 rounded-full bg-cyan-300/10 blur-3xl" />

            <div className="relative grid gap-8 p-7 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center xl:p-11">

              <div className="max-w-2xl">

                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-blue-50 backdrop-blur">

                  <FaBolt className="text-yellow-300" />

                  AI-Powered Healthcare

                </div>

                <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl xl:text-[42px]">

                  Welcome back,

                  <span className="mt-1 block">

                    {firstName}! 👋

                  </span>

                </h1>

                <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-[15px]">

                  Your AI-powered healthcare companion is ready to help you

                  analyze your reports, review predictions, and answer your

                  health-related questions.

                </p>

                <div className="mt-8 flex flex-wrap gap-3">

                  <Link

                    href="/patient/chat"

                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow-lg shadow-indigo-900/10 transition hover:-translate-y-0.5 hover:bg-blue-50"

                  >

                    <FaRobot />

                    Talk to AI Assistant

                    <FaArrowRight className="ml-1 text-xs" />

                  </Link>

                  <Link

                    href="/patient/upload"

                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"

                  >

                    <FaUpload />

                    Upload X-ray

                  </Link>

                </div>

              </div>

              <div className="relative hidden h-56 w-56 items-center justify-center xl:flex">

                <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl" />

                <div className="relative flex h-32 w-32 items-center justify-center rounded-[32px] bg-white/15 shadow-2xl backdrop-blur-xl">

                  <FaHeartbeat className="text-6xl text-white" />

                </div>

                <div className="absolute -left-1 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-lg">

                  <FaRobot className="text-xl" />

                </div>

                <div className="absolute -bottom-1 right-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-lg">

                  <FaStethoscope className="text-xl" />

                </div>

              </div>

            </div>

          </section>

          <section aria-labelledby="services-heading">

            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">

              <div>

                <span className="text-xs font-bold uppercase tracking-[0.15em] text-blue-600">

                  Explore Services

                </span>

                <h2

                  id="services-heading"

                  className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[27px]"

                >

                  Your Health Services

                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">

                  Everything you need to manage your healthcare journey.

                </p>

              </div>

            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

              {services.map((service) => {

                const Icon = service.icon;

                return (

                  <Link

                    key={service.href}

                    href={service.href}

                    className="group relative flex min-h-[235px] flex-col overflow-hidden rounded-[22px] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-slate-200/70"

                  >

                    <div className="flex items-start justify-between">

                      <div

                        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${service.iconBg} ${service.iconColor} transition-transform duration-300 group-hover:scale-110`}

                      >

                        <Icon className="text-2xl" />

                      </div>

                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-all group-hover:bg-blue-600 group-hover:text-white">

                        <FaArrowRight className="text-xs" />

                      </div>

                    </div>

                    <h3 className="mt-6 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">

                      {service.title}

                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">

                      {service.desc}

                    </p>

                    <div className="mt-5 flex items-center gap-2 text-xs font-bold text-blue-600">

                      Open Service

                      <FaChevronRight className="text-[9px] transition-transform group-hover:translate-x-1" />

                    </div>

                  </Link>

                );

              })}

            </div>

          </section>

          <footer className="pt-6 pb-4">

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

              <div>

                <p className="flex items-center gap-2 text-sm font-bold text-slate-700">

                  <FaHeartbeat className="text-blue-600" />

                  Your health matters. 💙

                </p>

                <p className="mt-2 text-xs leading-5 text-slate-500">

                  Supporting your healthcare journey with

                  intelligent digital tools.

                </p>

              </div>

              <p className="text-xs font-medium text-slate-400">

                AI Digital Doctor

              </p>

            </div>

            <p className="mt-5 max-w-3xl text-xs leading-5 text-slate-400">

              AI-generated health information is for informational

              purposes only and is not a substitute for professional

              medical diagnosis, advice, or treatment.

            </p>

          </footer>

        </main>

      </div>

    </div>

  );

}


// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   FaUpload,
//   FaRobot,
//   FaHistory,
//   FaFileMedical,
//   FaUserCircle,
//   FaSignOutAlt,
//   FaHeartbeat,
//   FaCalendarAlt,
// } from "react-icons/fa";
// import api from "@/services/api";

// interface User {
//   id: number;
//   full_name: string;
//   email: string;
//   role: string;
// }

// export default function PatientDashboard() {
//   const router = useRouter();

//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const getCurrentUser = async () => {
//       const token = localStorage.getItem("access_token");

//       if (!token) {
//         router.replace("/login");
//         return;
//       }

//       try {
//         const response = await api.get("/auth/me");
//         setUser(response.data);
//       } catch (error: any) {
//         console.error("AUTH ERROR:", error);
//         console.error("STATUS:", error?.response?.status);
//         console.error("DATA:", error?.response?.data);

//         setLoading(false);
//       } finally {
//         setLoading(false);
//       }
//     };

//     getCurrentUser();
//   }, [router]);

//   const handleLogout = () => {
//     localStorage.removeItem("access_token");
//     router.replace("/login");
//   };

//   if (loading) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-slate-50">
//         <div className="text-center">
//           <FaHeartbeat className="mx-auto animate-pulse text-5xl text-blue-600" />

//           <p className="mt-4 text-gray-600">
//             Loading your dashboard...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   if (!user) {
//     return null;
//   }

//   const cards = [
//     {
//       title: "Upload Chest X-ray",
//       desc: "Upload a new chest X-ray for AI-powered analysis.",
//       icon: <FaUpload />,
//       href: "/patient/upload",
//     },
//     {
//       title: "Prediction History",
//       desc: "View your previous AI diagnosis and predictions.",
//       icon: <FaHistory />,
//       href: "/patient/history",
//     },
//     {
//       title: "Medical Reports",
//       desc: "View and download your generated medical reports.",
//       icon: <FaFileMedical />,
//       href: "/patient/reports",
//     },
//     {
//       title: "AI Assistant",
//       desc: "Chat with your AI Digital Doctor for assistance.",
//       icon: <FaRobot />,
//       href: "/patient/chat",
//     },
//     {
//       title: "Symptoms Checker",
//       desc: "Enter your symptoms and get AI-assisted health guidance.",
//       icon: <FaHeartbeat />,
//       href: "/patient/symptoms",
//     },
//     {
//       title: "Doctor Consultation",
//       desc: "Request and manage consultations with a doctor.",
//       icon: <FaUserCircle />,
//       href: "/patient/consultation",
//     },
//     {
//   title: "My Profile",
//   desc: "View your personal and account information.",
//   icon: <FaUserCircle />,
//   href: "/patient/profile",
// },
// {
//   title: "Appointments",
//   desc: "View your upcoming and previous doctor appointments.",
//   icon: <FaCalendarAlt />,
//   href: "/patient/appointments",
// },

//   ];

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">

//       {/* Navbar */}
//       <nav className="border-b border-gray-200 bg-white/90 shadow-sm backdrop-blur">
//         <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

//           <div className="flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow">
//               <FaHeartbeat size={22} />
//             </div>

//             <div>
//               <h1 className="text-xl font-bold text-gray-900">
//                 AI Digital Doctor
//               </h1>

//               <p className="text-xs text-gray-500">
//                 Your intelligent health companion
//               </p>
//             </div>
//           </div>

//           <button
//             onClick={handleLogout}
//             className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition hover:bg-red-50 hover:text-red-600"
//           >
//             <FaSignOutAlt />
//             Logout
//           </button>

//         </div>
//       </nav>

//       {/* Main */}
//       <div className="mx-auto max-w-7xl px-6 py-10">

//         {/* Welcome section */}
//         <section className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-cyan-600 p-8 text-white shadow-xl">

//           <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

//             <div>
//               <p className="mb-2 text-sm font-medium text-blue-100">
//                 Patient Portal
//               </p>

//               <h2 className="text-3xl font-bold md:text-4xl">
//                 Welcome back, {user.full_name} 👋
//               </h2>

//               <p className="mt-3 max-w-xl text-blue-100">
//                 Your AI-powered healthcare companion is ready to help you
//                 analyze your reports, review predictions, and answer your
//                 health-related questions.
//               </p>
//             </div>

//             <FaUserCircle
//               className="hidden text-white/90 md:block"
//               size={90}
//             />

//           </div>
//         </section>

//         {/* User information */}
//         <section className="mb-10 grid gap-4 md:grid-cols-3">

//           <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
//             <p className="text-sm text-gray-500">
//               Patient Name
//             </p>

//             <p className="mt-1 text-lg font-bold text-gray-900">
//               {user.full_name}
//             </p>
//           </div>

//           <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
//             <p className="text-sm text-gray-500">
//               Email
//             </p>

//             <p className="mt-1 truncate text-lg font-bold text-gray-900">
//               {user.email}
//             </p>
//           </div>

//           <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
//             <p className="text-sm text-gray-500">
//               Account Type
//             </p>

//             <p className="mt-1 text-lg font-bold text-blue-600">
//               {user.role}
//             </p>
//           </div>

//         </section>

//         {/* Services */}
//         <div className="mb-6">
//           <h2 className="text-2xl font-bold text-gray-900">
//             Your Health Services
//           </h2>

//           <p className="mt-1 text-gray-500">
//             Choose a service to get started.
//           </p>
//         </div>

//         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

//           {cards.map((card) => (
//             <Link
//               key={card.title}
//               href={card.href}
//               className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
//             >

//               <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
//                 {card.icon}
//               </div>

//               <h3 className="mt-5 text-xl font-bold text-gray-900">
//                 {card.title}
//               </h3>

//               <p className="mt-3 text-sm leading-6 text-gray-500">
//                 {card.desc}
//               </p>

//               <div className="mt-5 text-sm font-semibold text-blue-600">
//                 Open →
//               </div>

//             </Link>
//           ))}

//         </div>

//         {/* Footer message */}
//         <div className="mt-12 rounded-2xl border border-blue-100 bg-blue-50 p-6 text-center">
//           <p className="font-semibold text-blue-800">
//             Your health matters. 💙
//           </p>

//           <p className="mt-1 text-sm text-blue-600">
//             AI Digital Doctor is here to support your healthcare journey.
//           </p>
//         </div>

//       </div>
//     </main>
//   );
// }