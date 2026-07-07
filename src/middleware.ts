import { NextRequest, NextResponse } from "next/server";

// ─── Route Groups ────────────────────────────────────────────────────────────

// 🔓 Always accessible — logged in or not
const OPEN_ROUTES    = ["/about", "/contact", "/pricing", "/terms", "/privacy"] as const;

// 🔐 Only for guests (logged-out users)
const PUBLIC_ROUTES  = ["/login", "/signup", "/forget-password"] as const;

// 🔒 Only for authenticated users
const PRIVATE_ROUTES = ["dashboard", "/company", "/platform-users", "/settings", "/update-password"] as const;

// ─── Helpers ─────────────────────────────────────────────────────────────────

const isOpenRoute    = (path: string) => OPEN_ROUTES.some((r) => path.startsWith(r));
const isPublicRoute  = (path: string) => PUBLIC_ROUTES.some((r) => path === r);
const isPrivateRoute = (path: string) => PRIVATE_ROUTES.some((r) => path.startsWith(r));

// ─── Middleware ───────────────────────────────────────────────────────────────

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get("accessToken")?.value;

  if (pathname === "/") {
    return NextResponse.next();
  }

  // 1️⃣ Open routes — let anyone through immediately
  if (isOpenRoute(pathname)) {
    return NextResponse.next();
  }

  // // 2️⃣ Logout — clear cookie and redirect to login
  // if (pathname === "/logout") {
  //   const response = NextResponse.redirect(new URL("/login", req.url));
  //   response.cookies.delete("accessToken");
  //   return response;
  // }

  // 3️⃣ Not logged in → trying to access private route
  if (!token && isPrivateRoute(pathname)) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // 4️⃣ Logged in → trying to access guest-only route (e.g. /login)
  if (token && isPublicRoute(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

// ─── Matcher ─────────────────────────────────────────────────────────────────

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};