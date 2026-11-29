"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      /*
       * Backend reset-password API will be connected here.
       * For now, we only validate the email on the frontend.
       */

      toast.success("Password reset request submitted.");

    } catch (error) {
      console.error("FORGOT PASSWORD ERROR:", error);

      setError(
        "Something went wrong. Please try again."
      );

      toast.error("Unable to process your request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        {/* Header */}
        <div className="mb-8 text-center">

          <h1 className="text-3xl font-bold text-blue-600">
            AI Digital Doctor
          </h1>

          <h2 className="mt-4 text-2xl font-semibold text-gray-900">
            Forgot Password?
          </h2>

          <p className="mt-2 text-gray-500">
            Enter your email address and we&apos;ll help you reset your password.
          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block font-medium text-gray-700"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="Enter your registered email"
              autoComplete="email"
              className={`w-full rounded-lg border px-4 py-3 outline-none transition focus:ring-2 focus:ring-blue-500 ${
                error
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            />

            {error && (
              <p className="mt-2 text-sm text-red-500">
                {error}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {loading
              ? "Sending..."
              : "Send Reset Instructions"}
          </button>

        </form>

        {/* Navigation */}
        <div className="mt-6 space-y-3 text-center text-sm">

          <p className="text-gray-600">
            Remember your password?{" "}
            <Link
              href="/login"
              className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              Login
            </Link>
          </p>

          <p className="text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              Sign Up
            </Link>
          </p>

        </div>

      </div>
    </main>
  );
}