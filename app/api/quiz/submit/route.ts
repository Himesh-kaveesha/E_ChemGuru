import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const GRACE_SECONDS = 30;

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user || session.user.role !== "STUDENT") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const attemptId = String(body?.attemptId ?? "");
  const score = Number.isFinite(body?.score) ? Number(body.score) : null;

  if (!attemptId) {
    return NextResponse.json({ error: "attemptId required" }, { status: 400 });
  }

  const attempt = await prisma.quizAttempt.findUnique({
    where: { id: attemptId },
  });

  if (!attempt || attempt.userId !== session.user.id) {
    return NextResponse.json({ error: "Attempt not found" }, { status: 404 });
  }

  if (attempt.submittedAt) {
    return NextResponse.json(
      { error: "Attempt already submitted" },
      { status: 409 }
    );
  }

  const now = new Date();
  const deadline = new Date(
    attempt.startedAt.getTime() + (attempt.durationSeconds + GRACE_SECONDS) * 1000
  );

  if (now > deadline) {
    return NextResponse.json(
      { error: "Time limit exceeded" },
      { status: 403 }
    );
  }

  const updated = await prisma.quizAttempt.update({
    where: { id: attempt.id },
    data: {
      submittedAt: now,
      score: score ?? attempt.score,
    },
  });

  return NextResponse.json({
    attemptId: updated.id,
    submittedAt: updated.submittedAt,
    score: updated.score,
  });
}
