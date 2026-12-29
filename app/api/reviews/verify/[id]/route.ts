import { NextResponse } from "next/server";
import { getSessionUser } from "../../../../../lib/auth";
import pool from "@/lib/db";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    //  pega o id do usuario e verifica se ele está logado
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json(
        { error: "Precisa estar logado em uma conta para comentar" },
        { status: 401 },
      );
    }
    const { id: propertyId } = await params;
    // verifica se o id da propriedade é um número inteiro
    const propertyIdNumber = Number(propertyId);
    if (!Number.isInteger(propertyIdNumber)) {
      return NextResponse.json(
        { error: "id de propriedadade inválido" },
        { status: 400 },
      );
    }
    // verifica se o usuário ja reservou a propriedade alguma vez
    const booking = await pool.query(
      `SELECT id FROM airbnb.bookings WHERE property_id = $1 AND guest_id = $2 AND check_in <= CURRENT_DATE`,
      [propertyIdNumber, user.user_id],
    );
    if (booking.rows.length === 0) {
      return NextResponse.json(
        {
          error:
            "Você não pode comentar porque ainda não reservou a propriedade",
        },
        { status: 403 },
      );
    }

    // verifica se o usuário já comentou na propriedade
    const existingReview = await pool.query(
      `SELECT id, comment, rating FROM airbnb.reviews WHERE property_id = $1 AND user_id = $2`,
      [propertyIdNumber, user.user_id],
    );
    // se ele ja comentou retorna status 200
    if (existingReview.rows.length > 0) {
      return NextResponse.json(
        { review: existingReview.rows[0] },
        { status: 200 },
      );
    }
    // retorna a resposta
    return NextResponse.json({ canComment: true }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Ocorreu um erro ao avaliar a propriedade" },
      { status: 500 },
    );
  }
}
