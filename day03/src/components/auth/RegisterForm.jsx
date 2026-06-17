"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "@/lib/api";
import Link from "next/link";

export default function RegisterForm() {
  const [username, setUsername] = useState("");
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
      await registerUser({ username, email, password });
      alert("Registered Successfully...");
      router.push("/posts");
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
        Create New Account
      </h2>

      {generalError && (
        <p className="text-red-500 text-sm font-semibold bg-red-500/10 p-2 rounded border border-red-500/20">
          {generalError}
        </p>
      )}

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-400">Username</label>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className={`border bg-transparent p-2 rounded text-white focus:outline-none ${
            fieldErrors.username ? "border-red-500" : "border-zinc-700"
          }`}
        />
        {fieldErrors.username?._errors && (
          <p className="text-red-400 text-xs mt-1">
            {fieldErrors.username._errors[0]}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-400">Email Address</label>
        <input
          type="email"
          placeholder="Enter email"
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
          placeholder="Enter password (min 6 chars)"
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
        Register
      </button>
      <div className="flex items-center justify-center gap-1">
        <span className="text-sm text-red-400">Already have an account?</span>
        <Link href="/login" className="underline text-blue-400 text-xs">
          Login Here
        </Link>
      </div>
    </form>
  );
}
