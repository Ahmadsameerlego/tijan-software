import { NextResponse, type NextRequest } from "next/server";

const locales = ["ar", "en"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  const locale = "ar"; // Arabic is the default
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|brand|icon|apple-icon|favicon|.*\\..*).*)"],
};
