import { getSessionUser } from "@/lib/auth";
import { NextResponse } from "next/server";
import pool from "@/lib/db";
export async function GET() {
    // verifica se o usuário está logado
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json(
      { error: "Você precisa estar logado em uma conta" },
      { status: 401 },
    );
  }
  try {
    // seleciona as propriedades do usuário
    const properties = await pool.query(
      `SELECT p.*, i.url AS cover FROM airbnb.properties p JOIN airbnb.images i ON i.property_id = p.id and category ='cover'  WHERE host_id = $1`,
      [user.user_id],
    );
    return NextResponse.json(properties.rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
