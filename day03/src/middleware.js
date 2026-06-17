import { NextResponse } from "next/server";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  const sessionId = request.cookies.get("session_id")?.value;

  const isProtectedRoute =
    pathname.startsWith("/posts") || pathname.startsWith("/dashboard");

  const isAuthRoute = pathname === "/login" || pathname === "/register";

  if (isProtectedRoute && !sessionId) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute && sessionId) {
    const postUrl = new URL("/posts", request.url);
    return NextResponse.redirect(postUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/posts/:path*", "/dashboard/:path*", "/login", "/register"],
};
