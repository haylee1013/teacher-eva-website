import { NextResponse, type NextRequest } from "next/server";

const adminCookieName = "teacher-eva-admin-session";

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

async function isAdminAuthenticated(request: NextRequest) {
  const expectedToken = await getAdminSessionToken();
  if (!expectedToken) return false;

  return request.cookies.get(adminCookieName)?.value === expectedToken;
}

function isPublicAdminAuthRoute(pathname: string) {
  return pathname === "/admin/login" || pathname.startsWith("/api/admin/login");
}

function isLogoutRoute(pathname: string) {
  return pathname.startsWith("/api/admin/logout");
}

function isPublicApiRead(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (request.method !== "GET") return false;

  return pathname.startsWith("/api/products") || pathname.startsWith("/api/homepage-reviews");
}

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const authenticated = await isAdminAuthenticated(request);

  if (pathname === "/admin/login" && authenticated) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  if (isPublicAdminAuthRoute(pathname) || isLogoutRoute(pathname) || isPublicApiRead(request)) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/") && !authenticated) {
    return Response.json({ error: "Please log in to use admin actions." }, { status: 401 });
  }

  if (pathname.startsWith("/admin") && !authenticated) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
    "/api/cloudinary-signature",
    "/api/featured-products",
    "/api/homepage-reviews/:path*",
    "/api/products/:path*",
    "/api/upload",
  ],
};
