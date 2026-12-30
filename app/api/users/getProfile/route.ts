import pool from "@/lib/db";
import { NextResponse } from "next/server";
// API para buscar usuários
export async function POST(request: Request) {
  // recebe o corpo que foi enviado
  const body = await request.json();
  // pega o nome do corpo da requisição
  const name = body.name;
  // verifica se o nome ée string e se não é somente espaços
  if (typeof name !== "string" || !name.trim()) {
    return NextResponse.json(
      { error: "Digite algum nome para pesquisar" },
      { status: 400 },
    );
  }
  // remove os espaços antes e depois do texto
  const nameFormatted = name.trim();
  const escapedName = nameFormatted.replace(/[\\%_]/g, "\\$&");
  try {
    // pega da banco de dados os usuários que tem nome parecido
    const users = await pool.query(
      `SELECT u.id, u.name, u.avatar_url, u.is_host
        FROM airbnb.users u WHERE u.name ILIKE $1 ESCAPE '\\'`,
      [`%${escapedName}%`],
    );
    return NextResponse.json(users.rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao buscar usuários" },
      { status: 500 },
    );
  }
}
