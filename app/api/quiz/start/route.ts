import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const DEMO_QUIZ = {
  id: "demo-quiz",
  title: "Redox Basics",
  durationSeconds: 20 * 60,
};

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user || session.user.role !== "STUDENT") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const quizId = String(body?.quizId ?? DEMO_QUIZ.id);

  const quiz = await prisma.quiz.upsert({
    where: { id: quizId },
    update: {},
    create: {
      id: quizId,
      title: DEMO_QUIZ.title,
      durationSeconds: DEMO_QUIZ.durationSeconds,
    },
  });

  const attempt = await prisma.quizAttempt.create({
    data: {
      quizId: quiz.id,
      userId: session.user.id,
      startedAt: new Date(),
      durationSeconds: quiz.durationSeconds,
    },
  });

  return NextResponse.json({
    attemptId: attempt.id,
    quizId: quiz.id,
    durationSeconds: attempt.durationSeconds,
  });
}
