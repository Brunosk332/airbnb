import pool from "@/lib/db";
import { error } from "console";
import { NextResponse } from "next/server";
// API para buscar o usuário pelo id
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  // recebe o id do parâmetro
  const { id } = await params;
  // transforma o id em um número
  const NumberId = Number(id);
  // verifica se é um número inteiro
  if (!Number.isInteger(NumberId)) {
    return NextResponse.json({ error: "id inválido" }, { status: 400 });
  }
  try {
    // retorna do banco de dados o usuário do id
    const user = await pool.query(
      "SELECT name, description, avatar_url, is_host FROM airbnb.users WHERE id = $1",
      [NumberId],
    );
    // verifica se o usuário foi encontrado
    if (!user.rowCount) {
      return NextResponse.json(
        { error: "Usuário não encontrado" },
        { status: 404 },
      );
    }
    console.log(user)
    // retorna o usuário
    return NextResponse.json(user.rows[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao buscar usuário" },
      { status: 500 },
    );
  }
}
