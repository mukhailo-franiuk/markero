import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const userRole = request.cookies.get("session_user_role")?.value;
  const { pathname } = request.nextUrl;

  // 1. ЗАХИСТ АДМІНКИ
  if (pathname.startsWith("/admin") && userRole !== "ADMIN") {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 2. ЗАХИСТ КАБІНЕТУ: Якщо шлях починається з /cabinet
  if (pathname.startsWith("/cabinet")) {
    // Будь-яка роль (CUSTOMER, SELLER, ADMIN) має право зайти, якщо вона взагалі авторизована (кука є)
    if (!userRole) {
      const loginUrl = new URL("/auth/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  // Додаємо кабінет до списку відстежуваних марок
  matcher: ["/admin/:path*", "/cabinet/:path*"],
};
