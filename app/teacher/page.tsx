import Link from "next/link";
import { auth } from "@/auth";

export default async function TeacherDashboard() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-[color:var(--background)] px-6 py-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-accent-2)]">
              Tutor dashboard
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[color:var(--chem-ink)]">
              Welcome back{session?.user?.name ? `, ${session.user.name}` : ""}.
            </h1>
            <p className="mt-2 text-sm text-[color:var(--chem-ink-soft)]">
              Track cohorts, manage labs, and monitor mastery.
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
              Live cohorts
            </h2>
            <div className="mt-6 grid gap-4">
              {[
                {
                  name: "Grade 11 Electrochem",
                  students: "28 students",
                  next: "Lab: Daniell cell, 6:30 PM",
                },
                {
                  name: "Organic Sprint",
                  students: "19 students",
                  next: "Quiz: Reagents, 5:00 PM",
                },
              ].map((cohort) => (
                <div
                  key={cohort.name}
                  className="rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface-2)] p-4"
                >
                  <p className="font-display text-lg font-semibold text-[color:var(--chem-ink)]">
                    {cohort.name}
                  </p>
                  <p className="mt-1 text-sm text-[color:var(--chem-ink-soft)]">
                    {cohort.students}
                  </p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-accent-2)]">
                    {cohort.next}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-ink)] p-6 text-white">
            <h2 className="font-display text-2xl font-semibold">
              Today's focus
            </h2>
            <div className="mt-6 grid gap-3 text-sm text-white/70">
              {[
                "Review redox misconceptions from quiz 4",
                "Send lab rubric update to Grade 11",
                "Prepare worksheet: balancing redox equations",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  {item}
                </div>
              ))}
            </div>
            <button className="mt-6 rounded-full bg-[color:var(--chem-accent)] px-4 py-2 text-sm font-semibold text-[color:var(--chem-ink)]">
              Create lesson plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
