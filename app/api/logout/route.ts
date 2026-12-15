import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { cookies } from "next/headers";
// API
export async function POST() {
  try {
    // pega o cookie da sessão do usuário
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json(
        { error: "Não foi possível encontrar uma sessão" },
        { status: 401 },
      );
    }
    // deleta o cookie da sessão
    await pool.query(
      "DELETE FROM airbnb.sessions WHERE session_token = $1",
      [user.session_token],
    );

    // apaga o cookie do navegador
    const cookieStore = await cookies();
    cookieStore.delete("sessionToken");

    // retorno da mensagem de sucesso
    return NextResponse.json({ message: "Sessão deletada com sucesso" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao deletar sessão" },
      { status: 500 },
    );
  }
}
