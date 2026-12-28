import { getSessionUser } from "@/lib/auth";
import pool from "@/lib/db";
import { NextResponse } from "next/server";
// API para cancelar um booking
export async function PUT(request: Request) {
  try {
    // pega a sessão do usuário e verifica se é válida
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json(
        { error: "Você precisa estar logado em uma conta para fazer isto" },
        { status: 401 },
      );
    }
    // recebe o que foi enviado na requisição
    const  bookingId  = await request.json();
    // verifica se o id  é válido

    if (!Number?.isInteger(bookingId) || bookingId <= 0) {
      return NextResponse.json(
        { error: "Erro ao obter o id da reserva" },
        { status: 400 },
      );
    }
    // altera o status da reserva para cancelled
    const cancelledBooking = await pool.query(
      `UPDATE airbnb.bookings SET status = 'cancelled', updated_at = NOW() WHERE guest_id = $1 AND id = $2 AND status = 'confirmed' AND check_in > CURRENT_DATE RETURNING id`,
      [user.user_id, bookingId],
    );
    // verifica se a reserva foi cancelada com sucesso
    if (cancelledBooking.rowCount === 0) { 
      return NextResponse.json(
        { error: "Não foi possível cancelar esta reserva" },
        { status: 403 },
      );
    }
    // retorna sucesso
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao deletar reserva" },
      { status: 500 },          
    );
  }
}
