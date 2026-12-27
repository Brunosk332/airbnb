import { getSessionUser } from "@/lib/auth";
import pool from "@/lib/db";
import { NextResponse } from "next/server";
// API para deeletar uma avaliação
export async function DELETE(request: Request) {
  try {
    // pega a sessão do usuário e verifica se é válida
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json(
        { error: "Você precisa estar logado em uma conta para fazer isto" },
        { status: 401 },
      );
    }
    // recebe os ids que foram enviados na requisição
    const { reviewId } = await request.json();
    // verifica se o id da review é válido
    if (!Number?.isInteger(reviewId) || reviewId <= 0) {
      return NextResponse.json(
        { error: "Erro ao obter o id da avaliação" },
        { status: 400 },
      );
    }
    // deleta a avaliação
    const cancelledReview = await pool.query(
      `DELETE FROM airbnb.reviews WHERE id = $1 AND user_id = $2 RETURNING id`,
      [reviewId, user.user_id],
    );
    // verifica se a avaliação foi cancelada com sucesso
    if (cancelledReview.rowCount === 0) {
      return NextResponse.json(
        { error: "Avaliação não encontrada" },
        { status: 404 },
      );
    }
    // retorna sucesso
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao deletar avaliação" },
      { status: 500 },
    );
  }
}
