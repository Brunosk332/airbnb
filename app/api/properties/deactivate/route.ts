import { getSessionUser } from "@/lib/auth";
import pool from "@/lib/db";
import { NextResponse } from "next/server";
// API para desativar uma propriedade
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
    // recebe os ids que foram enviados na requisição
    const { propertyId } = await request.json();
    // verifica se o id da propriedade é válido
    if (!Number?.isInteger(propertyId) || propertyId <= 0) {
      return NextResponse.json(
        { error: "Erro ao obter o id da propriedade" },
        { status: 400 },
      );
    }
    // desativa a propriedade, sem excluir do banco de dados, permitindo com que os usuários que reservaram ou comentaram nesta propriedade ainda consigam visualizar suas reservas e comentarios
    const deactivatedProperty = await pool.query(
      `UPDATE airbnb.properties SET status = 'inactive' WHERE id = $1 AND host_id = $2 AND status = 'active' RETURNING id`,
      [propertyId, user.user_id],
    );
    // verifica se a query retornou algo
    if (deactivatedProperty.rowCount === 0) {
      return NextResponse.json(
        { error: "Propriedade não encontrada" },
        { status: 404 },
      );
    }
    //retorna sucesso
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao desativar propriedade" },
      { status: 500 },
    );
  }
}
