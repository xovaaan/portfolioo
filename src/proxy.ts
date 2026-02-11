import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  
  // Strip cookies to prevent HTTP 431 errors
  // This is often caused by too many large cookies accumulating during dev
  headers.delete("cookie");

  return NextResponse.next({
    request: {
      headers,
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
