import {
  FaUpload,
  FaBrain,
  FaFileMedical,
} from "react-icons/fa";

export default function HowItWorks() {
  const steps = [
    {
      icon: <FaUpload size={45} />,
      title: "Upload Chest X-ray",
      description:
        "Securely upload your chest X-ray using our AI Digital Doctor platform.",
    },
    {
      icon: <FaBrain size={45} />,
      title: "AI Analysis",
      description:
        "Our deep learning model analyzes your X-ray and predicts pneumonia with an AI confidence score.",
    },
    {
      icon: <FaFileMedical size={45} />,
      title: "Get AI Report",
      description:
        "Receive a detailed AI-generated medical report and chat with the AI assistant for further guidance.",
    },
  ];

  return (
    <section id="how-it-works" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            How It Works
          </span>

          <h2 className="mt-6 text-4xl font-bold text-gray-900">
            Diagnose in 3 Simple Steps
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Experience fast, secure and intelligent healthcare powered by AI.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative rounded-2xl bg-white p-8 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Step Number */}
              <div className="absolute -top-5 left-8 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                {index + 1}
              </div>

              {/* Icon */}
              <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                {step.icon}
              </div>

              {/* Title */}
              <h3 className="mt-6 text-2xl font-semibold text-gray-900">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-4 leading-7 text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}