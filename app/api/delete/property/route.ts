import { getSessionUser } from "@/lib/auth";
import pool from "@/lib/db";
import { NextResponse } from "next/server";
// API para deletar uma propriedade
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
    const { propertyId } = await request.json();
    // verifica se o id da propriedade é válido
    if (!Number?.isInteger(propertyId) || propertyId <= 0) {
      return NextResponse.json(
        { error: "Erro ao obter o id da propriedade" },
        { status: 400 },
      );
    }
    // verifica se a propriedade existe e deleta ela com as imagens
    const deletedProperty = await pool.query(
      `WITH del_property AS (SELECT id FROM airbnb.properties WHERE id = $1 and host_id = $2),
        del_images AS (
        DELETE FROM airbnb.images WHERE property_id IN (SELECT id from del_property))
        DELETE FROM airbnb.properties WHERE id in (SELECT id from del_property) RETURNING id`,
      [propertyId, user.user_id],
    );
    // verifica se a query retornou algo
    if (deletedProperty.rowCount === 0) {
      await pool.query("ROLLBACK");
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
      { error: "Erro ao deletar propriedade" },
      { status: 500 },
    );
  }
}
