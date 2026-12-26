import { getSessionUserData } from "@/lib/auth";
import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // pega a sessão e dados do usuário
    const user = await getSessionUserData();
    // veririfica se o usuário está logado
    if (!user) {
      return NextResponse.json(
        { error: "Você deve estar logado em uma conta para ver isto" },
        { status: 401 },
      );
    }
    // verifica se o usuário é host
    if (!user.is_host) {
      return NextResponse.json(
        { error: "Você ainda não desbloqueou esta funcionalidade" },
        { status: 403 },
      );
    }
    // seleciona o usuáario, propriedade, reserva e dados da avaliação dos hóspedes
    const guests = await pool.query(
      `
  SELECT
    b.id AS booking_id,
    b.guest_id,
    b.property_id,
    b.check_in,
    b.check_out,
    b.total_price,
    b.created_at,
    b.payment_method,
    p.id AS property_id_ref,
    p.type,
    p.location,
    i.url,
    u.id AS guest_user_id,
    u.name,
    u.avatar_url,
    r.rating,
    ROUND(AVG(r.rating) OVER (PARTITION BY r.property_id)::numeric, 2) AS avg_rating
  FROM airbnb.properties p
  JOIN airbnb.bookings b ON b.property_id = p.id
  JOIN airbnb.users u ON u.id = b.guest_id
  LEFT JOIN airbnb.reviews r ON r.property_id = b.property_id AND r.user_id = b.guest_id
  JOIN airbnb.images i ON i.property_id = p.id AND i.category = 'cover'
  WHERE p.host_id = $1
  `,
      [user.user_id],
    );
    // verifica se a query retornou algo
    if (guests.rowCount === 0) {
      return NextResponse.json(
        { message: "Você ainda não recebeu nenhum hóspede" },
        { status: 200 },
      );
    }
    // retorna os dados
    return NextResponse.json(guests.rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao buscar hóspedes" },
      { status: 500 },
    );
  }
}
