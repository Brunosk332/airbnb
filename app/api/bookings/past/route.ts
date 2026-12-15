import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
// API
export async function GET() {
  try {
    // pega o token da sessão do usuário
    const user = await getSessionUser();
    // verifica se a sessão é válida
    if (!user) {
      return NextResponse.json(
        { error: "você precisa estar logado em uma conta" },
        { status: 401 },
      );
    }

    // busca as propriedades que o usuário já reservou anteriormente
    const result = await pool.query(
      `SELECT bookings.id,
                bookings.property_id,
                bookings.check_in::text  AS check_in,
                bookings.check_out::text AS check_out,
                bookings.total_price,
                bookings.guests,
                bookings.payment_method,
                bookings.guest_id,
                properties.type,
                properties.location,
                images.url AS cover
         FROM airbnb.bookings
         JOIN airbnb.properties  ON properties.id = bookings.property_id
         LEFT JOIN airbnb.images ON images.property_id = properties.id
                                AND images.category = 'cover'
         WHERE bookings.guest_id = $1
           AND bookings.status = 'confirmed'
           AND bookings.check_out <= CURRENT_DATE
         ORDER BY bookings.check_in DESC`,
      [user.user_id],
    );

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
