import {
  FaBrain,
  FaComments,
  FaHeartbeat,
  FaShieldAlt,
  FaLanguage,
  FaClock,
} from "react-icons/fa";

export default function Features() {
  const features = [
    {
      icon: <FaBrain size={35} />,
      title: "AI Diagnosis",
      description:
        "Analyze chest X-rays using advanced deep learning models.",
    },
    {
      icon: <FaComments size={35} />,
      title: "Medical Chatbot",
      description:
        "Ask health-related questions and receive AI-powered explanations.",
    },
    {
      icon: <FaHeartbeat size={35} />,
      title: "Health Monitoring",
      description:
        "Track previous reports and monitor your health over time.",
    },
    {
      icon: <FaShieldAlt size={35} />,
      title: "Secure Data",
      description:
        "Patient information is encrypted and securely stored.",
    },
    {
      icon: <FaLanguage size={35} />,
      title: "Multilingual",
      description:
        "Supports English and Urdu for better accessibility.",
    },
    {
      icon: <FaClock size={35} />,
      title: "24/7 Available",
      description:
        "AI assistance is available anytime, anywhere.",
    },
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Features
          </span>

          <h2 className="mt-6 text-4xl font-bold text-gray-900">
            Why Choose AI Digital Doctor?
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Intelligent healthcare powered by Artificial Intelligence.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-gray-200 p-8 transition hover:shadow-xl hover:-translate-y-2"
            >
              <div className="text-blue-600 mb-5">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}