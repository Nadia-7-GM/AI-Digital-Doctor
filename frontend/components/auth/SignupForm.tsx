"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, SignupFormData } from "@/lib/validators";
import { registerUser } from "@/services/auth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";



export default function SignupForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      terms: false,
    },
    mode: "onChange",
  });

  const password = watch("password", "");

  const passwordRules = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  const passwordValid =
    passwordRules.length &&
    passwordRules.uppercase &&
    passwordRules.lowercase &&
    passwordRules.number &&
    passwordRules.special;


    const onInvalid = (formErrors: any) => {
  console.error("SIGNUP VALIDATION FAILED:", formErrors);

  const firstError = Object.values(formErrors)[0] as any;

  const message =
    firstError?.message ||
    "Please check all required fields.";

  setServerError(message);
  toast.error(message);
}; 
  const onSubmit = async (data: SignupFormData) => {
     console.log("SIGNUP SUBMIT STARTED:", data);
    try {
      setLoading(true);
      setServerError("");

      await registerUser({
        fullName: data.fullName,
        email: data.email,
        password: data.password,

      });

      toast.success("Account created successfully!");

      router.push("/login");
    } catch (error: any) {
      console.error("REGISTER STATUS:", error.response?.status);
      console.error("REGISTER RESPONSE:", error.response?.data);

      const status = error.response?.status;
      const detail = error.response?.data?.detail;

      if (status === 400) {
        const message =
          typeof detail === "string"
            ? detail
            : "Email already registered. Please use another email.";

        setServerError(message);
        toast.error(message);
      } else if (status === 422) {
        let message = "Please check your information and try again.";

        if (Array.isArray(detail) && detail.length > 0) {
          message = detail
            .map((item: any) => item.msg)
            .join(" ");
        }

        setServerError(message);
        toast.error(message);
      } else if (!error.response) {
        const message =
          "Unable to connect to the server. Please make sure FastAPI is running.";

        setServerError(message);
        toast.error(message);
      } else {
        const message =
          "Registration failed. Please try again.";

        setServerError(message);
        toast.error(message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      className="space-y-5"
    >

      {/* Full Name */}
      <div>
        <label className="mb-2 block font-medium">
          Full Name
        </label>

        <input
          {...register("fullName")}
          className="w-full rounded-lg border px-4 py-3"
          placeholder="Enter your full name"
        />

        <p className="mt-1 text-sm text-red-500">
          {errors.fullName?.message}
        </p>
      </div>

      {/* Email */}
      <div>
        <label className="mb-2 block font-medium">
          Email
        </label>

        <input
          {...register("email")}
          type="email"
          className="w-full rounded-lg border px-4 py-3"
          placeholder="Enter your email"
        />

        <p className="mt-1 text-sm text-red-500">
          {errors.email?.message}
        </p>
      </div>

      {/* Password */}
      <div>
        <label className="mb-2 block font-medium">
          Password
        </label>

        <div className="relative">
          <input
            {...register("password")}
            type={showPassword ? "text" : "password"}
            className="w-full rounded-lg border px-4 py-3 pr-12"
            placeholder="Create password"
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <FaEyeSlash size={18} />
            ) : (
              <FaEye size={18} />
            )}
          </button>
        </div>

        <div className="mt-3 space-y-1 text-sm">

          <p
            className={
              passwordRules.length
                ? "text-green-600"
                : "text-gray-500"
            }
          >
            {passwordRules.length ? "✓" : "○"} At least 8 characters
          </p>

          <p
            className={
              passwordRules.uppercase
                ? "text-green-600"
                : "text-gray-500"
            }
          >
            {passwordRules.uppercase ? "✓" : "○"} One uppercase letter
          </p>

          <p
            className={
              passwordRules.lowercase
                ? "text-green-600"
                : "text-gray-500"
            }
          >
            {passwordRules.lowercase ? "✓" : "○"} One lowercase letter
          </p>

          <p
            className={
              passwordRules.number
                ? "text-green-600"
                : "text-gray-500"
            }
          >
            {passwordRules.number ? "✓" : "○"} One number
          </p>

          <p
            className={
              passwordRules.special
                ? "text-green-600"
                : "text-gray-500"
            }
          >
            {passwordRules.special ? "✓" : "○"} One special character
          </p>

          {password.length > 0 && (
            <p
              className={
                passwordValid
                  ? "pt-1 font-medium text-green-600"
                  : "pt-1 font-medium text-red-500"
              }
            >
              {passwordValid
                ? "✓ Password meets all requirements"
                : "Password does not meet all requirements"}
            </p>
          )}
        </div>

        <p className="mt-1 text-sm text-red-500">
          {errors.password?.message}
        </p>
      </div>

      {/* Confirm Password */}
      <div>
        <label className="mb-2 block font-medium">
          Confirm Password
        </label>

      <div className="relative">
  <input
    {...register("confirmPassword")}
    type={showConfirmPassword ? "text" : "password"}
    className="w-full rounded-lg border px-4 py-3 pr-12"
    placeholder="Confirm password"
  />

  <button
    type="button"
    onClick={() =>
      setShowConfirmPassword((prev) => !prev)
    }
    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
    aria-label={
      showConfirmPassword
        ? "Hide confirm password"
        : "Show confirm password"
    }
  >
    {showConfirmPassword ? (
      <FaEyeSlash size={18} />
    ) : (
      <FaEye size={18} />
    )}
  </button>
</div>

        <p className="mt-1 text-sm text-red-500">
          {errors.confirmPassword?.message}
        </p>
      </div>

      {/* Role  Removed*/}


      {/* Terms */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          {...register("terms")}
        />

        <span>
          I agree to Terms & Conditions
        </span>
      </div>

      <p className="text-sm text-red-500">
        {errors.terms?.message}
      </p>

      {/* Server Error */}
      {serverError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {serverError}
        </div>
      )}

      {/* Button */}
      <button
        type="submit"
        disabled={loading || !passwordValid}
        className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading
          ? "Creating Account..."
          : "Create Account"}
      </button>

      {/* Authentication Links */}
      <div className="mt-6 space-y-3 text-center text-sm">

        <p className="text-gray-600">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            Login
          </button>
        </p>

        <p>
          <button
            type="button"
            onClick={() => router.push("/forgot-password")}
            className="font-medium text-gray-500 hover:text-blue-600 hover:underline"
          >
            Forgot Password?
          </button>
        </p>

      </div>
    </form>
  );
}