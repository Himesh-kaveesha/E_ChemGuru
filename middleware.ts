import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export default async function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const pathname = url.pathname;

  const isTeacherArea = pathname.startsWith("/teacher");
  const isStudentArea = pathname.startsWith("/student");
  const isProtectedApi = pathname.startsWith("/api/quiz");

  if (!(isTeacherArea || isStudentArea || isProtectedApi)) {
    return NextResponse.next();
  }

  const token = await getToken({ req, secret: process.env.AUTH_SECRET });

  if (!token) {
    return NextResponse.redirect(new URL("/login", url));
  }

  const role = token.role;

  if (isTeacherArea && role !== "TUTOR") {
    return NextResponse.redirect(new URL("/unauthorized", url));
  }

  if (isStudentArea && role !== "STUDENT") {
    return NextResponse.redirect(new URL("/unauthorized", url));
  }

  if (isProtectedApi && role !== "STUDENT") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/teacher/:path*", "/student/:path*", "/api/quiz/:path*"],
};
