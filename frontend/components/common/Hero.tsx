import Link from "next/link";
import { FaHeartbeat, FaRobot, FaXRay } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-white py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

        {/* Left Side */}
        <div>
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            AI Powered Healthcare
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight">
            Your Smart
            <span className="text-blue-600"> AI Digital Doctor</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Upload chest X-rays, receive AI-powered predictions,
            chat with an intelligent medical assistant, and access
            professional medical reports—all in one platform.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              href="/signup"
              className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
            >
              Get Started
            </Link>

            <Link
              href="#services"
              className="rounded-lg border border-blue-600 px-6 py-3 text-blue-600"
            >
              Explore
            </Link>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <div className="rounded-3xl bg-white p-10 shadow-xl">

            <div className="mb-6 flex items-center gap-4">
              <FaXRay className="text-5xl text-blue-600" />
              <div>
                <h3 className="font-bold">Chest X-Ray Analysis</h3>
                <p className="text-gray-500">
                  AI detects pneumonia in seconds.
                </p>
              </div>
            </div>

            <div className="mb-6 flex items-center gap-4">
              <FaRobot className="text-5xl text-green-600" />
              <div>
                <h3 className="font-bold">Medical Chatbot</h3>
                <p className="text-gray-500">
                  Ask health-related questions.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaHeartbeat className="text-5xl text-red-500" />
              <div>
                <h3 className="font-bold">Health Monitoring</h3>
                <p className="text-gray-500">
                  Track reports and predictions.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}