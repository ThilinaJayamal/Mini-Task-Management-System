"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import toast from "react-hot-toast";

type AuthFormProps = {
  mode: "login" | "register";
  onSubmit: (payload: { fullName?: string; email: string; password: string }) => Promise<void>;
};

export function AuthForm({ mode, onSubmit }: AuthFormProps) {
  const isRegister = mode === "register";
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      await onSubmit({
        fullName: isRegister ? fullName : undefined,
        email,
        password,
      });
      toast.success(isRegister ? "Account created successfully" : "Welcome back!");
    } catch (submissionError) {
      toast.error(submissionError instanceof Error ? submissionError.message : "Failed to continue");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
      <h1 className="text-2xl font-bold text-slate-900 text-center">
        {isRegister ? "Create account" : "Welcome back"}
      </h1>
      <p className="text-center text-slate-500 mt-2 mb-6">
        {isRegister ? "Register to start managing your tasks." : "Sign in to manage your tasks."}
      </p>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {isRegister && (
          <div className="space-y-1.5">
            <label htmlFor="fullName" className="label">Full Name</label>
            <input
              id="fullName"
              type="text"
              className="input"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
              minLength={2}
            />
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="email" className="label">Email</label>
          <input
            id="email"
            type="email"
            className="input"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="password" className="label">Password</label>
          <input
            id="password"
            type="password"
            className="input"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={8}
          />
        </div>

        <button className="btn-primary w-full" type="submit" disabled={loading}>
          {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
        </button>
      </form>

      <p className="text-center text-slate-500 text-sm mt-6">
        {isRegister ? "Already registered? " : "No account yet? "}
        <Link href={isRegister ? "/login" : "/register"} className="text-indigo-600 hover:text-indigo-700 font-medium">
          {isRegister ? "Login" : "Register"}
        </Link>
      </p>
    </div>
  );
}
