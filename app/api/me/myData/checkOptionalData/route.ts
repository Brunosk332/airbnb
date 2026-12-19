import { getSessionUser } from "@/lib/auth";
import { NextResponse } from "next/server";
import pool from "@/lib/db";
export async function GET() {
  try {
    // pega a sessão do usuário
    const user = await getSessionUser();
    // verifica se a sessão é válida
    if (!user) {
      return NextResponse.json(
        { error: "Você precisa estar logado em uma conta" },
        { status: 401 },
      );
    }
    // pega a descrição e a foto de perfil do usuário
    const data = await pool.query(`SELECT description, avatar_url FROM airbnb.users WHERE id = $1`, [user.user_id])
    // retorna a descrição e foto de perfil do usuário
    return NextResponse.json({data: data.rows[0]})
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
