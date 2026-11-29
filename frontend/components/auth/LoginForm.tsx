"use client";

import { useState } from "react";
import { loginUser } from "@/services/auth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await loginUser(
        email.trim(),
        password
      );

      if (!response?.access_token) {
        throw new Error("Access token not received.");
      }

      localStorage.setItem(
        "access_token",
        response.access_token
      );

      toast.success("Login successful!");

     toast.success("Login successful!");

const role = response?.role?.toLowerCase();

if (role === "doctor") {
  router.replace("/doctor");
} else if (role === "admin") {
  router.replace("/admin");
} else {
  router.replace("/patient");
}
    } catch (error: any) {
      console.error("Login error:", error);

      const message =
        error?.response?.data?.detail ||
        "Invalid email or password.";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleLogin}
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
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          autoComplete="email"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
        />
      </div>

      {/* Password */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="password"
            className="block font-medium text-gray-700"
          >
            Password
          </label>

          <Link
            href="/forgot-password"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Forgot password?
          </Link>
        </div>

      <div className="relative">
  <input
    id="password"
    type={showPassword ? "text" : "password"}
    placeholder="Enter your password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    disabled={loading}
    autoComplete="current-password"
    className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
  />

  <button
    type="button"
    onClick={() => setShowPassword((prev) => !prev)}
    disabled={loading}
    aria-label={showPassword ? "Hide password" : "Show password"}
    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-blue-600 disabled:cursor-not-allowed"
  >
    {showPassword ? (
      <FaEyeSlash size={18} />
    ) : (
      <FaEye size={18} />
    )}
  </button>
</div>
      </div>

      {/* Login button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      {/* Signup */}
      <p className="text-center text-sm text-gray-500">
        Don't have an account?{" "}
        <Link
          href="/signup"
          className="font-semibold text-blue-600 hover:text-blue-700"
        >
          Create account
        </Link>
      </p>
    </form>
  );
}