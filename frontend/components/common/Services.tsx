import {
  FaXRay,
  FaRobot,
  FaFileMedical,
  FaUserMd,
  FaChartLine,
  FaShieldAlt,
} from "react-icons/fa";

export default function Services() {
  const services = [
    {
      icon: <FaXRay size={40} />,
      title: "Chest X-ray Analysis",
      description:
        "Upload chest X-rays and receive AI-powered disease prediction with confidence scores.",
    },
    {
      icon: <FaRobot size={40} />,
      title: "AI Medical Chatbot",
      description:
        "Ask medical questions and receive intelligent explanations in simple language.",
    },
    {
      icon: <FaFileMedical size={40} />,
      title: "Medical Reports",
      description:
        "Generate structured and easy-to-understand AI medical reports.",
    },
    {
      icon: <FaUserMd size={40} />,
      title: "Doctor Dashboard",
      description:
        "Doctors can review patient reports, verify AI predictions and monitor history.",
    },
    {
      icon: <FaChartLine size={40} />,
      title: "Prediction History",
      description:
        "Securely store previous diagnoses, reports and uploaded X-rays.",
    },
    {
      icon: <FaShieldAlt size={40} />,
      title: "Secure Healthcare",
      description:
        "Patient information is protected using secure authentication and encrypted storage.",
    },
  ];

  return (
    <section id="services" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Our Services
          </span>

          <h2 className="mt-6 text-4xl font-bold text-gray-900">
            AI-Powered Healthcare Solutions
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-lg text-gray-600">
            Our platform combines Artificial Intelligence, Medical Imaging,
            Explainable AI, and intelligent healthcare assistance to provide
            fast and reliable support.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl bg-white p-8 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-6 inline-flex rounded-xl bg-blue-100 p-4 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold text-gray-900">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}