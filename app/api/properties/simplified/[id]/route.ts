import pool from "@/lib/db";
import { NextResponse } from "next/server";
// busca as propriedades do usuário para exibir em miniatura
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  // pega o id do parâmetro
  const { id } = await params;
  const userIdNum = Number(id);
  //  verifica se o número é inteiro válido
  if (!Number.isInteger(userIdNum) || userIdNum <= 0) {
    return NextResponse.json(
      { error: "id de usuário inválido" },
      { status: 400 },
    );
  }
  try {
    // seleciona todas as propriedades
    const propertyDetails = await pool.query(
      `SELECT p.id, p.type, p.location, p.price_per_night, i.url, COALESCE(AVG(r.rating), 0 ) AS rating, COUNT(r.id) AS total_reviews FROM airbnb.properties p JOIN airbnb.images i ON i.property_id = p.id AND category = 'cover' LEFT JOIN airbnb.reviews r ON r.property_id = p.id WHERE p.host_id = $1 AND p.status = 'active' GROUP BY p.id, i.url`,
      [userIdNum],
    );
    // retorna as propriedades
    return NextResponse.json(propertyDetails.rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao buscar propriedade" },
      { status: 500 },
    );
  }
}
