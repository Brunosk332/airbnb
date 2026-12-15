import { NextRequest, NextResponse } from "next/server";

//middleware para verificar se o usuario esta logado na pagina de perfil
export function proxy(request: NextRequest) {
  const cookie = request.cookies.get("sessionToken")?.value;
if (!cookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}
export const config = {
  matcher: ["/profile/:path*", "/newProperty/:path*", "/property/:id/payment/:path*"],
};
