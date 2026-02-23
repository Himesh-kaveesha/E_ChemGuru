import Link from "next/link";

export default function Home() {
  const features = [
    {
      title: "Adaptive Lesson Paths",
      description:
        "Master stoichiometry, kinetics, and equilibrium with lessons that adapt after each quiz.",
    },
    {
      title: "Virtual Lab Bench",
      description:
        "Run titrations, calorimetry, and spectroscopy simulations with live data.",
    },
    {
      title: "Exam Readiness",
      description:
        "Topic-level mastery maps and timed practice for school and board exams.",
    },
    {
      title: "Parent Reports",
      description:
        "Auto-generated progress updates with weekly goals and attention areas.",
    },
  ];

  const courses = [
    {
      name: "Chem Foundations",
      focus: "Atomic structure, periodic trends, bonding",
      level: "Grades 8-10",
    },
    {
      name: "Organic Sprint",
      focus: "Mechanisms, functional groups, synthesis maps",
      level: "Grades 10-12",
    },
    {
      name: "Physical Chem Lab",
      focus: "Thermo, kinetics, electrochem, analytics",
      level: "Grades 11-12",
    },
    {
      name: "Exam Builder",
      focus: "Topic drills, past papers, mock exams",
      level: "Exam prep",
    },
  ];

  const teacherTools = [
    "Lesson planner with auto-generated worksheets",
    "Live class monitor with engagement pulses",
    "Gradebook with mastery bands per unit",
    "Assignment scheduler with automated reminders",
  ];

  const studentTools = [
    "Daily study plan with time estimates",
    "Flashcards for reactions and formulas",
    "Concept videos with note highlights",
    "Ask-a-mentor chat with response SLA",
  ];

  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--chem-ink)]">
      <header className="sticky top-0 z-40 border-b border-[color:var(--chem-line)] bg-[color:var(--background)]/80 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[color:var(--chem-accent)] text-[color:var(--chem-ink)] font-semibold">
              CG
            </span>
            <div>
              <p className="font-display text-lg font-semibold tracking-tight">
                ChemGuru
              </p>
              <p className="text-xs text-[color:var(--chem-ink-soft)]">
                Online Chemistry Tuition
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-8 text-sm font-semibold text-[color:var(--chem-ink-soft)] md:flex">
            <span>Programs</span>
            <span>Labs</span>
            <span>Dashboards</span>
            <span>Pricing</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              className="rounded-full border border-[color:var(--chem-line)] px-4 py-2 text-sm font-semibold"
              href="/login"
            >
              Log in
            </Link>
            <Link
              className="rounded-full bg-[color:var(--chem-ink)] px-4 py-2 text-sm font-semibold text-white"
              href="/register"
            >
              Get started
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-14">
        <section className="relative overflow-hidden rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-10 shadow-[0_30px_80px_rgba(12,18,32,0.12)] sm:p-14">
          <div className="absolute inset-0 chem-grid opacity-80" />
          <div className="absolute -right-24 -top-16 h-64 w-64 rounded-full chem-orb opacity-80 floaty" />
          <div className="absolute bottom-6 left-10 hidden h-32 w-32 rounded-full bg-[color:var(--chem-accent-2)]/30 blur-3xl lg:block" />
          <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="reveal">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-accent-2)]">
                Chemistry-first learning
              </p>
              <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-[color:var(--chem-ink)] md:text-5xl">
                Build a tuition platform that feels like a modern chemistry lab.
              </h1>
              <p className="mt-4 max-w-xl text-lg text-[color:var(--chem-ink-soft)]">
                ChemGuru blends interactive labs, adaptive lessons, and coaching
                workflows so students master concepts and teachers scale their
                time. Launch your online tuition with dashboards built for
                clarity.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  className="rounded-full bg-[color:var(--chem-accent)] px-6 py-3 text-sm font-semibold text-[color:var(--chem-ink)]"
                  href="/register"
                >
                  Start building
                </Link>
                <Link
                  className="rounded-full border border-[color:var(--chem-line)] px-6 py-3 text-sm font-semibold text-[color:var(--chem-ink)]"
                  href="/student"
                >
                  View student view
                </Link>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-[color:var(--chem-ink-soft)] sm:grid-cols-4">
                <div>
                  <p className="font-display text-2xl font-semibold text-[color:var(--chem-ink)]">
                    92%
                  </p>
                  <p>Student retention</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-[color:var(--chem-ink)]">
                    4.9/5
                  </p>
                  <p>Average rating</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-[color:var(--chem-ink)]">
                    120+
                  </p>
                  <p>Lab simulations</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-[color:var(--chem-ink)]">
                    24/7
                  </p>
                  <p>Mentor support</p>
                </div>
              </div>
            </div>

            <div className="reveal flex flex-col gap-6">
              <div className="lift rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-6 shadow-[0_20px_60px_rgba(12,18,32,0.12)]">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-[color:var(--chem-ink-soft)]">
                    Live class dashboard
                  </p>
                  <span className="rounded-full bg-[color:var(--chem-accent)]/20 px-3 py-1 text-xs font-semibold text-[color:var(--chem-accent)]">
                    Live
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[color:var(--chem-ink)]">
                  Electrochemistry - Grade 11
                </h3>
                <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
                  <div className="rounded-2xl bg-[color:var(--chem-surface-2)] p-4">
                    <p className="text-xs text-[color:var(--chem-ink-soft)]">
                      Attendance
                    </p>
                    <p className="font-display text-xl font-semibold">28/30</p>
                  </div>
                  <div className="rounded-2xl bg-[color:var(--chem-surface-2)] p-4">
                    <p className="text-xs text-[color:var(--chem-ink-soft)]">
                      Avg score
                    </p>
                    <p className="font-display text-xl font-semibold">84%</p>
                  </div>
                  <div className="rounded-2xl bg-[color:var(--chem-surface-2)] p-4">
                    <p className="text-xs text-[color:var(--chem-ink-soft)]">
                      Focus
                    </p>
                    <p className="font-display text-xl font-semibold">High</p>
                  </div>
                </div>
                <div className="mt-6 rounded-2xl border border-[color:var(--chem-line)] p-4">
                  <div className="flex items-center justify-between text-xs text-[color:var(--chem-ink-soft)]">
                    <span>Lab progress</span>
                    <span>76%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-[color:var(--chem-line)]">
                    <div className="h-2 w-3/4 rounded-full bg-[color:var(--chem-accent-2)]" />
                  </div>
                </div>
              </div>

              <div className="lift rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-ink)] p-6 text-white shadow-[0_20px_60px_rgba(12,18,32,0.2)]">
                <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--chem-accent)]">
                  Study flow
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold">
                  Daily learning path
                </h3>
                <p className="mt-2 text-sm text-white/70">
                  3 micro-lessons, 1 lab simulation, 1 timed quiz
                </p>
                <div className="mt-5 grid gap-3">
                  {["Bonding review", "Titration lab", "Redox quiz"].map(
                    (item) => (
                      <div
                        key={item}
                        className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-sm"
                      >
                        <span>{item}</span>
                        <span className="text-[color:var(--chem-accent)]">
                          Ready
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-accent-2)]">
              Why ChemGuru
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[color:var(--chem-ink)]">
              Everything you need for a chemistry-focused tuition business.
            </h2>
            <p className="mt-4 text-[color:var(--chem-ink-soft)]">
              Your platform combines scheduling, instruction, labs, and analytics
              with chemistry-specific visuals and resources. Students feel the
              subject, teachers feel the time saved.
            </p>
            <div className="mt-6 rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-6">
              <p className="text-sm font-semibold text-[color:var(--chem-ink)]">
                Upcoming live lab
              </p>
              <p className="mt-2 font-display text-xl font-semibold">
                Calorimetry: Energy in action
              </p>
              <p className="mt-2 text-sm text-[color:var(--chem-ink-soft)]">
                Tuesday - 6:30 PM - Instructor: Ms. Rana
              </p>
              <Link
                className="mt-4 inline-flex rounded-full bg-[color:var(--chem-accent)] px-5 py-2 text-sm font-semibold text-[color:var(--chem-ink)]"
                href="/student"
              >
                Join lab session
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="lift rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-5"
              >
                <h3 className="font-display text-lg font-semibold text-[color:var(--chem-ink)]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm text-[color:var(--chem-ink-soft)]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-accent-2)]">
                Programs
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[color:var(--chem-ink)]">
                Chemistry tuition designed for every level.
              </h2>
            </div>
            <Link
              className="rounded-full border border-[color:var(--chem-line)] px-5 py-2 text-sm font-semibold text-[color:var(--chem-ink)]"
              href="/teacher"
            >
              Tutor dashboard
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {courses.map((course) => (
              <div
                key={course.name}
                className="lift rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-6"
              >
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-ink-soft)]">
                  <span>{course.level}</span>
                  <span className="rounded-full bg-[color:var(--chem-accent)]/20 px-2 py-1 text-[color:var(--chem-accent)]">
                    Live + On-demand
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[color:var(--chem-ink)]">
                  {course.name}
                </h3>
                <p className="mt-2 text-sm text-[color:var(--chem-ink-soft)]">
                  {course.focus}
                </p>
                <div className="mt-5 flex flex-wrap gap-3 text-xs text-[color:var(--chem-ink-soft)]">
                  <span className="rounded-full border border-[color:var(--chem-line)] px-3 py-1">
                    12 modules
                  </span>
                  <span className="rounded-full border border-[color:var(--chem-line)] px-3 py-1">
                    Weekly quizzes
                  </span>
                  <span className="rounded-full border border-[color:var(--chem-line)] px-3 py-1">
                    Mentor feedback
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-accent-2)]">
              Lab simulations
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[color:var(--chem-ink)]">
              A virtual lab bench for every student.
            </h2>
            <p className="mt-4 text-[color:var(--chem-ink-soft)]">
              Students run experiments, record observations, and export reports.
              Teachers can replay lab attempts and grade practical skills with
              rubrics.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Rate of reaction simulator",
                "Acid-base titration lab",
                "Spectroscopy explorer",
                "Electrochemical cell builder",
              ].map((lab) => (
                <div
                  key={lab}
                  className="rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface-2)] p-4 text-sm"
                >
                  {lab}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            <div className="lift rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-ink)] p-6 text-white">
              <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--chem-accent)]">
                Lab analytics
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold">
                Completion + accuracy
              </h3>
              <p className="mt-2 text-sm text-white/70">
                Identify which labs need reteaching and which are exam ready.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs">
                {["Completed", "Needs redo", "Mastered"].map((label) => (
                  <div key={label} className="rounded-xl bg-white/10 p-3">
                    <p className="font-display text-lg font-semibold">34</p>
                    <p className="text-white/70">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lift rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-6">
              <p className="text-sm font-semibold text-[color:var(--chem-ink)]">
                Lab report auto-check
              </p>
              <p className="mt-2 text-sm text-[color:var(--chem-ink-soft)]">
                Flag calculation errors, missing safety steps, and incomplete
                observations before submission.
              </p>
              <Link
                className="mt-4 inline-flex rounded-full border border-[color:var(--chem-line)] px-4 py-2 text-sm font-semibold"
                href="/teacher"
              >
                Enable lab auto-check
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-semibold text-[color:var(--chem-ink)]">
                Teacher dashboard
              </h2>
              <span className="rounded-full bg-[color:var(--chem-accent)]/20 px-3 py-1 text-xs font-semibold text-[color:var(--chem-accent)]">
                Pro tools
              </span>
            </div>
            <p className="mt-4 text-[color:var(--chem-ink-soft)]">
              Plan, teach, and measure mastery with a dashboard built for
              chemistry instruction.
            </p>
            <div className="mt-6 grid gap-3 text-sm text-[color:var(--chem-ink-soft)]">
              {teacherTools.map((tool) => (
                <div
                  key={tool}
                  className="flex items-center justify-between rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface-2)] px-4 py-3"
                >
                  <span>{tool}</span>
                  <span className="text-xs font-semibold text-[color:var(--chem-accent-2)]">
                    Enabled
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-semibold text-[color:var(--chem-ink)]">
                Student dashboard
              </h2>
              <span className="rounded-full bg-[color:var(--chem-accent-2)]/20 px-3 py-1 text-xs font-semibold text-[color:var(--chem-accent-2)]">
                Personalized
              </span>
            </div>
            <p className="mt-4 text-[color:var(--chem-ink-soft)]">
              Students see their focus areas, lab tasks, and upcoming assessments
              in one calm view.
            </p>
            <div className="mt-6 grid gap-3 text-sm text-[color:var(--chem-ink-soft)]">
              {studentTools.map((tool) => (
                <div
                  key={tool}
                  className="flex items-center justify-between rounded-2xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface-2)] px-4 py-3"
                >
                  <span>{tool}</span>
                  <span className="text-xs font-semibold text-[color:var(--chem-warm)]">
                    Scheduled
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-ink)] px-8 py-10 text-white">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-accent)]">
                Tuition operations
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold">
                Manage classes, payments, and outcomes in one flow.
              </h2>
              <p className="mt-4 text-white/70">
                Automate class reminders, send invoices, and monitor progress by
                cohort or by student. Built for chemistry educators who want a
                premium learning brand.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                {["Payments", "Analytics", "Zoom links", "Homework"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/20 px-4 py-2"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
            <div className="rounded-3xl bg-white/10 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                Weekly highlights
              </p>
              <div className="mt-4 grid gap-4 text-sm">
                {[
                  "21 students completed redox mastery map",
                  "8 lab reports auto-graded",
                  "4 students flagged for extra tutoring",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-accent-2)]">
            Ready to launch
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-[color:var(--chem-ink)]">
            Start your chemistry tuition platform today.
          </h2>
          <p className="mt-4 text-[color:var(--chem-ink-soft)]">
            We will complete your onboarding, import your students, and tailor
            your lessons in one week.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              className="rounded-full bg-[color:var(--chem-ink)] px-6 py-3 text-sm font-semibold text-white"
              href="/register"
            >
              Launch now
            </Link>
            <Link
              className="rounded-full border border-[color:var(--chem-line)] px-6 py-3 text-sm font-semibold text-[color:var(--chem-ink)]"
              href="/login"
            >
              Talk to us
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[color:var(--chem-line)] bg-[color:var(--chem-surface)]">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-8 text-sm text-[color:var(--chem-ink-soft)]">
          <div>
            <p className="font-display text-lg font-semibold text-[color:var(--chem-ink)]">
              ChemGuru
            </p>
            <p>Built for chemistry teachers and students.</p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm font-semibold text-[color:var(--chem-ink)]">
            <span>Support</span>
            <span>Careers</span>
            <span>Privacy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
