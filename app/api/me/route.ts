import { NextResponse } from "next/server";
import { getSessionUserData } from "@/lib/auth";
// API
export async function GET() {
 try {
    // pega a sessão do usuário
    const user = await getSessionUserData();
    // verifica se o usuário  está logado
    if (!user) {
      return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    }
    // retorna os dados do usuário
    return NextResponse.json(user);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro ao buscar o usuário" }, { status: 500 });
    }
}