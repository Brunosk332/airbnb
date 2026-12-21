import { getSessionUser } from "@/lib/auth";
import { NextResponse } from "next/server";
import pool from "@/lib/db";
export async function POST(request: Request) {
  try {
    // pega a sessão do usuário
    const user = await getSessionUser();
    // verifica se o usuário está logado
    if (!user) {
      return NextResponse.json(
        { error: "Você precisa estar logado em uma conta" },
        { status: 401 },
      );
    }
    // recebe a descrição que o usuário enviou e guarda numa const description
    const body = await request.json().catch(() => null);
    const description = body?.description;

    // verifica se a descrição é válida
    if (typeof description !== "string" || description?.trim() === "") {
      return NextResponse.json(
        { error: "Por favor preencha o campo" },
        { status: 400 },
      );
    }
    // remove os espaços antes e depois da descrição
    const descriptionFormatted = description.trim();
    // verifica se a descrição tem menos de 1000 caracteres
    if (descriptionFormatted.length > 1000) {
      return NextResponse.json(
        { error: "a descrição deve ter um máximo de 1000 caracteres" },
        { status: 400 },
      );
    }
    // atualiza o banco de dados com a descrição nova, somente se ela for diferente da descrição já existente
    const result = await pool.query(
      `UPDATE airbnb.users SET description = $1, updated_at = NOW(), description_updated_at = NOW() WHERE id = $2 AND description IS DISTINCT FROM $1 AND (description_updated_at IS NULL OR description_updated_at <= NOW() - INTERVAL '3 days')`,
      [descriptionFormatted, user.user_id],
    );
    // verifica se a descrição foi atualizada
    if (result.rowCount === 0) {
      const verify = await pool.query(
        `SELECT description = $1 AS same FROM airbnb.users WHERE id = $2`,
        [descriptionFormatted, user.user_id],
      );
      // verifica se algo foi retornado
      if (verify.rows[0]?.same) {
        return NextResponse.json(
          { message: "Nenhuma alteração na descrição" },
          { status: 200 },
        );
      }
      // retorna quando a descrição poderia ser atualizada, porém o usuário não pode alterar mais de 1 vez entre 3 dias
      return NextResponse.json(
        { error: "Você só pode alterar a descrição a cada 3 dias" },
        { status: 429 },
      );
    }
    // retorna sucesso
    return NextResponse.json(
      { message: "Descrição atualizada com sucesso" },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
