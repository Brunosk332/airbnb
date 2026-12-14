import { getSessionUser } from "@/lib/auth";
import { NextResponse } from "next/server";
import pool from "@/lib/db";
export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json(
      { error: "Você precisa estar logado em uma conta" },
      { status: 401 },
    );
  }
  try {
    const properties = await pool.query(
      `SELECT p.*, i.url AS cover FROM airbnb.properties p JOIN airbnb.images i ON i.property_id = p.id and category ='cover'  WHERE host_id = $1`,
      [user.user_id],
    );
    if (properties.rows.length === 0) {
      return NextResponse.json(
        { error: "Você ainda não publicou nenhuma propriedade" },
        { status: 404 },
      );
    }
    return NextResponse.json(properties.rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
