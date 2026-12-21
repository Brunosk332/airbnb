import { getSessionUser } from "@/lib/auth";
import { uploadToCloudinary } from "@/lib/cloudinary";
import pool from "@/lib/db";
import { resizeSharpAvatar } from "@/lib/resizeImagesServer";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    // pega a sessão do usuário
    const user = await getSessionUser();
    // verifica se a sessão é válida
    if (!user) {
      return NextResponse.json(
        { error: "Você precisa estar logado em uma conta" },
        { status: 401 },
      );
    }
    // recebe o formData enviado pelo usuário
    const formData = await request.formData();
    // declara file como o arquivo que veio do formData
    const file = formData.get("file");
    // verifica se o arquivo recebido é um arquivo
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Nenhum arquivo encontrado" },
        { status: 400 },
      );
    }
    // verifica se o arquivo é uma imagem
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      return NextResponse.json(
        { error: "O arquivo deve ser uma imagem .jpeg, .png ou .webp" },
        { status: 400 },
      );
    }
    // redesenha a imagem em uma imagem quadrada 300x300
    const resizedImg = await resizeSharpAvatar(file);
    // envia para o cloudinary a imagem e retorna como uma string url
    const url = await uploadToCloudinary(resizedImg);
    // atualiza o avatar do usuário com a url que foi recebida do cloudinary
    await pool.query(
      `UPDATE airbnb.users SET avatar_url = $1, updated_at = CURRENT_TIMESTAMP  WHERE id = $2`,
      [url, user.user_id],
    );
    // retorna sucesso
    return NextResponse.json({ status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
