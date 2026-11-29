import Link from "next/link";

export default function DoctorReportsPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/doctor"
          className="text-blue-600"
        >
          ← Doctor Dashboard
        </Link>

        <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-bold">
            Patient Reports
          </h1>

          <p className="mt-3 text-gray-500">
            Patient medical and AI-generated reports
            will be available here for doctor review.
          </p>
        </div>

      </div>
    </main>
  );
}