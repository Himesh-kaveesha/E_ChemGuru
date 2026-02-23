import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-[color:var(--background)] px-6 py-20">
      <div className="mx-auto w-full max-w-xl rounded-3xl border border-[color:var(--chem-line)] bg-[color:var(--chem-surface)] p-10 text-center shadow-[0_25px_70px_rgba(12,18,32,0.12)]">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--chem-accent-2)]">
          Access denied
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-[color:var(--chem-ink)]">
          You do not have permission to view this page.
        </h1>
        <p className="mt-4 text-sm text-[color:var(--chem-ink-soft)]">
          Please sign in with the correct role or return to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link
            className="rounded-full border border-[color:var(--chem-line)] px-5 py-2 text-sm font-semibold text-[color:var(--chem-ink)]"
            href="/login"
          >
            Sign in
          </Link>
          <Link
            className="rounded-full bg-[color:var(--chem-ink)] px-5 py-2 text-sm font-semibold text-white"
            href="/"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
