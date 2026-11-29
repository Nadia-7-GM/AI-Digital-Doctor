import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-12 text-gray-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">

        <div>
          <h2 className="text-2xl font-bold text-white">
            AI Digital Doctor
          </h2>

          <p className="mt-2 text-sm">
            AI-powered healthcare platform for intelligent diagnosis.
          </p>
        </div>

        <div className="flex gap-6">
          <Link href="/">Home</Link>
          <Link href="#services">Services</Link>
          <Link href="#features">Features</Link>
          <Link href="/login">Login</Link>
        </div>

      </div>

      <p className="mt-8 text-center text-sm text-gray-500">
        © 2026 AI Digital Doctor. All Rights Reserved.
      </p>
    </footer>
  );
}