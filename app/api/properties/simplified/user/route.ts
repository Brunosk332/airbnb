import { getSessionUser } from "@/lib/auth";
import pool from "@/lib/db";
import { NextResponse } from "next/server";
// busca as propriedades para exibir em miniatura
export async function GET() {
  try {
    // verifica a sessão do usuário
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json(
        { error: "Você precisa estar logado em uma conta" },
        { status: 401 },
      );
    }
    // seleciona todas as propriedades
    const propertyDetails = await pool.query(
      `SELECT p.id, p.type, p.location, p.price_per_night, i.url, COALESCE(AVG(r.rating), 0 ) AS rating, COUNT(r.id) AS total_reviews FROM airbnb.properties p JOIN airbnb.images i ON i.property_id = p.id AND category = 'cover' LEFT JOIN airbnb.reviews r ON r.property_id = p.id WHERE p.host_id = $1 AND p.status = 'active' GROUP BY p.id, i.url`,
      [user.user_id],
    );
    // se não tiver propriedades
    if (propertyDetails.rows.length === 0) {
      return NextResponse.json(
        { error: "não existem propriedades ainda" },
        { status: 200 },
      );
    }

    return NextResponse.json(propertyDetails.rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao buscar propriedade" },
      { status: 500 },
    );
  }
}
