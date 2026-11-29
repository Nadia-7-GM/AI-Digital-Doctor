import {
  FaUsers,
  FaUserMd,
  FaHospital,
  FaChartBar,
} from "react-icons/fa";

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">

      <div className="mx-auto max-w-7xl">

        <div className="rounded-2xl bg-white p-6 shadow">

          <h1 className="text-4xl font-bold text-blue-700">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-gray-600">
            System monitoring and management.
          </p>

        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          <Stat
            title="Patients"
            value="5,280"
            icon={<FaUsers />}
          />

          <Stat
            title="Doctors"
            value="238"
            icon={<FaUserMd />}
          />

          <Stat
            title="Hospitals"
            value="41"
            icon={<FaHospital />}
          />

          <Stat
            title="AI Predictions"
            value="32,540"
            icon={<FaChartBar />}
          />

        </div>

      </div>
    </main>
  );
}

function Stat({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-white p-8 shadow">

      <div className="text-4xl text-blue-600">
        {icon}
      </div>

      <h2 className="mt-4 text-gray-500">
        {title}
      </h2>

      <p className="mt-2 text-4xl font-bold">
        {value}
      </p>

    </div>
  );
}