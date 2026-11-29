import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          AI Digital Doctor
        </Link>

        {/* Navigation */}
        <div className="hidden gap-8 md:flex">
          <Link href="/">Home</Link>
          <Link href="#services">Services</Link>
          <Link href="#features">Features</Link>
          <Link href="#contact">Contact</Link>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <Link
            href="/login"
            className="rounded-lg border border-blue-600 px-5 py-2 text-blue-600 transition hover:bg-blue-50"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
          >
            Sign Up
          </Link>
        </div>
      </nav>
    </header>
  );
}