import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-blue-600 py-24 text-center text-white">

      <h2 className="text-5xl font-bold">
        Ready to Experience AI Healthcare?
      </h2>

      <p className="mx-auto mt-6 max-w-3xl text-lg">
        Upload your chest X-ray, receive an AI-powered analysis,
        and explore healthcare with confidence.
      </p>

      <Link
        href="/signup"
        className="mt-10 inline-block rounded-xl bg-white px-8 py-4 font-semibold text-blue-600 transition hover:bg-gray-100"
      >
        Get Started
      </Link>

    </section>
  );
}