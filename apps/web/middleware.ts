import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // セキュリティヘッダの付与
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  // 発行画面(/create)の簡易PIN保護（ISSUER_PINが設定されている場合のみ有効）
  const issuerPin = process.env.ISSUER_PIN;
  if (issuerPin && request.nextUrl.pathname.startsWith("/create")) {
    const queryPin = request.nextUrl.searchParams.get("pin");
    const cookiePin = request.cookies.get("kb_issuer_pin")?.value;

    if (queryPin === issuerPin) {
      response.cookies.set("kb_issuer_pin", issuerPin, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7日間
      });
      return response;
    }

    if (cookiePin !== issuerPin) {
      return new NextResponse(
        "発行画面へのアクセス権限がありません。URLに ?pin=発行者PIN を付けてアクセスしてください。",
        { status: 401, headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};