import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const vista = request.nextUrl.searchParams.get("vista");
  const cookieAttuale = request.cookies.get("vista_accesso")?.value;
  const referer = request.headers.get("referer");

  let navigazioneInterna = false;

  if (referer) {
    try {
      navigazioneInterna =
        new URL(referer).origin === request.nextUrl.origin;
    } catch {
      navigazioneInterna = false;
    }
  }

  const response = NextResponse.next();

  if (vista === "sito") {
    response.cookies.set("vista_accesso", "sito", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
  } else if (
  request.nextUrl.pathname === "/" &&
  cookieAttuale === "sito" &&
  !navigazioneInterna
) {
    response.cookies.delete("vista_accesso");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};