"use client";

import { useState } from "react";

type StartResponse = {
  attemptId: string;
  quizId: string;
  durationSeconds: number;
};

export default function StartQuizCard() {
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">(
    "idle"
  );
  const [attempt, setAttempt] = useState<StartResponse | null>(null);
  const [error, setError] = useState("");

  const startQuiz = async () => {
    setStatus("loading");
    setError("");

    const response = await fetch("/api/quiz/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quizId: "demo-quiz" }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      setError(data?.error ?? "Unable to start quiz.");
      setStatus("error");
      return;
    }

    const data = (await response.json()) as StartResponse;
    setAttempt(data);
    setStatus("ready");
  };

  return (
    <div className="rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-ink)] p-6 text-white">
      <h2 className="font-display text-2xl font-semibold">Timed quiz</h2>
      <p className="mt-3 text-sm text-white/70">
        Quiz timing is enforced server-side. You can only submit within the
        allowed window.
      </p>
      {status === "ready" && attempt ? (
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">
          Attempt started. Duration: {Math.round(attempt.durationSeconds / 60)}{" "}
          minutes. Attempt ID: {attempt.attemptId}
        </div>
      ) : null}
      {status === "error" ? (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      ) : null}
      <button
        onClick={startQuiz}
        disabled={status === "loading"}
        className="mt-6 rounded-full bg-[color:var(--chem-accent)] px-4 py-2 text-sm font-semibold text-[color:var(--chem-ink)]"
      >
        {status === "loading" ? "Starting..." : "Start quiz"}
      </button>
    </div>
  );
}
