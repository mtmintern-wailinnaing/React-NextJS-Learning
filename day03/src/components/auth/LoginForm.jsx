"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/api";
import Link from "next/link";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [fieldErrors, setFieldErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFieldErrors({});
    setGeneralError("");

    try {
      await loginUser({ email, password });

      router.push("/posts");
      router.refresh();
    } catch (error) {
      try {
        const apiError = JSON.parse(error.message);
        if (apiError.errors) {
          setFieldErrors(apiError.errors);
        } else {
          setGeneralError(apiError.message || "Something Went Wrong...");
        }
      } catch {
        setGeneralError(error.message || "Something Went Wrong...");
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-6 max-w-md bg-zinc-900 rounded-lg text-white mx-auto mt-10"
    >
      <h2 className="text-xl font-bold mb-2 text-center text-blue-400">
        Account Login
      </h2>

      {generalError && (
        <p className="text-red-500 text-sm font-semibold bg-red-500/10 p-2 rounded border border-red-500/20">
          {generalError}
        </p>
      )}

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-400">Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`border bg-transparent p-2 rounded text-white focus:outline-none ${
            fieldErrors.email ? "border-red-500" : "border-zinc-700"
          }`}
        />
        {fieldErrors.email?._errors && (
          <p className="text-red-400 text-xs mt-1">
            {fieldErrors.email._errors[0]}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-400">Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`border bg-transparent p-2 rounded text-white focus:outline-none ${
            fieldErrors.password ? "border-red-500" : "border-zinc-700"
          }`}
        />
        {fieldErrors.password?._errors && (
          <p className="text-red-400 text-xs mt-1">
            {fieldErrors.password._errors[0]}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="bg-blue-600 p-2 rounded font-semibold hover:bg-blue-700 transition mt-2"
      >
        Login
      </button>
      <div className="flex items-center justify-center gap-1">
        <span className="text-sm text-red-400">
          If you don't have an account
        </span>
        <Link href="/register" className="underline text-blue-400 text-xs">
          Register Here
        </Link>
      </div>
    </form>
  );
}
