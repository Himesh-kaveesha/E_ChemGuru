"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: true,
      callbackUrl: "/",
    });

    if (result?.error) {
      setError("Invalid email or password.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[color:var(--background)] px-6 py-16">
      <div className="mx-auto w-full max-w-md rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-8 shadow-[0_25px_70px_rgba(12,18,32,0.1)]">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-accent-2)]">
          Welcome back
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[color:var(--chem-ink)]">
          Sign in to ChemGuru
        </h1>
        <p className="mt-3 text-sm text-[color:var(--chem-ink-soft)]">
          Access your dashboard, lessons, and lab simulations.
        </p>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-2">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-ink-soft)]">
              Email
            </label>
            <input
              className="rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface-2)] px-4 py-3 text-sm text-[color:var(--chem-ink)] outline-none focus:ring-2 focus:ring-[color:var(--chem-ring)]"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-ink-soft)]">
              Password
            </label>
            <input
              className="rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface-2)] px-4 py-3 text-sm text-[color:var(--chem-ink)] outline-none focus:ring-2 focus:ring-[color:var(--chem-ring)]"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          {error ? (
            <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          ) : null}
          <button
            className="mt-2 rounded-full bg-[color:var(--chem-ink)] px-6 py-3 text-sm font-semibold text-white"
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <div className="mt-6 text-sm text-[color:var(--chem-ink-soft)]">
          New here?{" "}
          <Link className="font-semibold text-[color:var(--chem-ink)]" href="/register">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
