import SignupForm from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-blue-600">
            AI Digital Doctor
          </h1>

          <h2 className="mt-4 text-2xl font-semibold">
            Create Account
          </h2>

          <p className="mt-2 text-gray-500">
            Join AI Digital Doctor today.
          </p>
        </div>

        <SignupForm />

      </div>
    </main>
  );
}