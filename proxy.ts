// Next.js 16: o antigo middleware.ts chama-se agora proxy.ts.
// Só verifica a presença do cookie de sessão (barato, sem rede); a validação real
// é feita por getSession() no layout do portal.
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (!request.cookies.has("gossi_access_token")) {
    const url = request.nextUrl.clone();
    url.pathname = "/entrar";
    url.search = `?next=${encodeURIComponent(request.nextUrl.pathname)}`;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/portal/:path*"],
};
