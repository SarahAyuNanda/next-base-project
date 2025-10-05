import { NextRequest, NextResponse } from "next/server";

export const middleware = async (request: NextRequest) => {
  const token = request.cookies.get("token")?.value;
  const pathname = request.nextUrl.pathname;

  if (!token && pathname !== "/") {
    const url = new URL("/", request.url);
    const response = NextResponse.redirect(url);
    return response;
  }

  if (token && pathname === "/") {
    const url = new URL("/dashboard", request.url);
    const response = NextResponse.redirect(url);
    return response;
  }

  return NextResponse.next();
};

export const config = {
  matcher: ["/", "/dashboard"],
};
