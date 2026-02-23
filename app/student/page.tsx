import Link from "next/link";
import { auth } from "@/auth";
import StartQuizCard from "./start-quiz-card";

export default async function StudentDashboard() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-[color:var(--background)] px-6 py-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-accent-2)]">
              Student dashboard
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[color:var(--chem-ink)]">
              Hey{session?.user?.name ? `, ${session.user.name}` : ""}.
            </h1>
            <p className="mt-2 text-sm text-[color:var(--chem-ink-soft)]">
              Your next milestones and lab tasks are ready.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              className="rounded-full border border-[color:var(--chem-line)] px-4 py-2 text-sm font-semibold text-[color:var(--chem-ink)]"
              href="/"
            >
              Back home
            </Link>
            <form action="/api/auth/signout" method="post">
              <button className="rounded-full bg-[color:var(--chem-ink)] px-4 py-2 text-sm font-semibold text-white">
                Sign out
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-6">
            <h2 className="font-display text-2xl font-semibold text-[color:var(--chem-ink)]">
              Today's study plan
            </h2>
            <div className="mt-6 grid gap-4">
              {[
                "Watch: Electrolysis walkthrough",
                "Lab: Acid-base titration simulation",
                "Quiz: Redox balancing (20 mins)",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface-2)] px-4 py-3 text-sm text-[color:var(--chem-ink-soft)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <StartQuizCard />
        </div>
      </div>
    </div>
  );
}
