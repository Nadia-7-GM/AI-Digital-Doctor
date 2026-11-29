import {
  FaBrain,
  FaRobot,
  FaDatabase,
  FaCloud,
} from "react-icons/fa";

export default function Technology() {
  const tech = [
    "Deep Learning (CNN)",
    "Explainable AI",
    "Large Language Models",
    "Medical Knowledge Base",
  ];

  return (
    <section className="bg-blue-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Powered By Modern AI
          </h2>

          <p className="mt-4 text-gray-600">
            Technologies used in AI Digital Doctor.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">

          <div className="space-y-6">
            {tech.map((item) => (
              <div
                key={item}
                className="rounded-xl bg-white p-5 shadow"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center text-8xl text-blue-600">
            <FaBrain />
          </div>

        </div>

      </div>
    </section>
  );
}