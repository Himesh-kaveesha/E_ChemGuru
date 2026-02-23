"use client";

import { useState } from "react";
import Link from "next/link";

type Role = "TUTOR" | "STUDENT";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("STUDENT");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      setError(data?.error ?? "Registration failed.");
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[color:var(--background)] px-6 py-16">
      <div className="mx-auto w-full max-w-lg rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-8 shadow-[0_25px_70px_rgba(12,18,32,0.1)]">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-accent-2)]">
          Get started
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[color:var(--chem-ink)]">
          Create your ChemGuru account
        </h1>
        <p className="mt-3 text-sm text-[color:var(--chem-ink-soft)]">
          Choose your role and start building your chemistry learning flow.
        </p>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-2">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-ink-soft)]">
              Name
            </label>
            <input
              className="rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface-2)] px-4 py-3 text-sm text-[color:var(--chem-ink)] outline-none focus:ring-2 focus:ring-[color:var(--chem-ring)]"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>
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
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-ink-soft)]">
              Role
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              {(["STUDENT", "TUTOR"] as Role[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setRole(option)}
                  className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${
                    role === option
                      ? "border-[color:var(--chem-accent-2)] bg-[color:var(--chem-accent-2)]/15 text-[color:var(--chem-ink)]"
                      : "border-[color:var(--chem-line)] text-[color:var(--chem-ink-soft)]"
                  }`}
                >
                  {option === "STUDENT" ? "Student" : "Tutor"}
                </button>
              ))}
            </div>
          </div>
          {error ? (
            <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          ) : null}
          {success ? (
            <p className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              Account created. You can sign in now.
            </p>
          ) : null}
          <button
            className="mt-2 rounded-full bg-[color:var(--chem-ink)] px-6 py-3 text-sm font-semibold text-white"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create account"}
          </button>
        </form>
        <div className="mt-6 text-sm text-[color:var(--chem-ink-soft)]">
          Already have an account?{" "}
          <Link className="font-semibold text-[color:var(--chem-ink)]" href="/login">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
