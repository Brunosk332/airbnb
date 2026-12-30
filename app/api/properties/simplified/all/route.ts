import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { rows } = await pool.query(
      `SELECT p.id, p.type, p.location, p.price_per_night, i.url,
              COALESCE(AVG(r.rating), 0) AS rating,
              COUNT(r.id) AS total_reviews
       FROM airbnb.properties p
       JOIN airbnb.images i ON i.property_id = p.id AND i.category = 'cover'
       LEFT JOIN airbnb.reviews r ON r.property_id = p.id
       WHERE p.status = 'active'
       GROUP BY p.id, i.url`,
    );

    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao buscar propriedades" },
      { status: 500 },
    );
  }
}
