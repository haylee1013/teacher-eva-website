import { NextResponse } from "next/server";

export const runtime = "nodejs";

const adminCookieName = "teacher-eva-admin-session";
const sessionAgeSeconds = 60 * 60 * 8;

async function sha256(value: string) {
  const data = new TextEncoder().encode(value);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function getAdminSessionToken() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return "";

  const secret = process.env.ADMIN_SESSION_SECRET || password;
  return sha256(`${password}:${secret}`);
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const password = String(formData.get("password") || "");
  const nextPath = String(formData.get("next") || "/admin");
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword || password !== adminPassword) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("error", adminPassword ? "1" : "missing-config");
    if (nextPath.startsWith("/admin")) loginUrl.searchParams.set("next", nextPath);
    return NextResponse.redirect(loginUrl, { status: 303 });
  }

  const response = NextResponse.redirect(new URL(nextPath.startsWith("/admin") ? nextPath : "/admin", request.url), {
    status: 303,
  });

  response.cookies.set({
    name: adminCookieName,
    value: await getAdminSessionToken(),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: sessionAgeSeconds,
    path: "/",
  });

  return response;
}
