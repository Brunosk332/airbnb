import { NextResponse } from "next/server";
import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { getSessionUser } from "@/lib/auth";
export async function POST(request: Request) {
  try {
    // verifica se o usuário já está logado em uma conta
    const user = await getSessionUser();
    if (user) {
      return NextResponse.json(
        { error: "Você deve desconectar-se da sua conta antes de criar outra" },
        { status: 400 },
      );
    }
    // recebe os dados enviados do usuário
    const body = await request.json().catch(() => null);
    
    // verifica se o email, senha e nome não estão vazios
    const name = typeof body?.name === "string" ? body.name.trim() : "";

    const email = 
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

    const password = typeof body?.password === "string" ? body.password : "";

    if (!password || !name || !email) {
      return NextResponse.json(
        { error: "Preencha todos os campos" },
        { status: 400 },
      );
    }
    // função para validar o e-mail
    const validateEmail = (emailFormat: string) => {
      const emailRegex =
        /^(?!.*\.\.)[a-z0-9](?:[a-z0-9._%+-]*[a-z0-9])?@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/i;
      return emailRegex.test(emailFormat);
    };
    // chama a função de validar email
    if (!validateEmail(email)) {
      return NextResponse.json({ error: "E-mail invalido" }, { status: 400 });
    }
    // verifica se o email tem no máximo  148 caracteres
    if (email.length > 148) {
      return NextResponse.json(
        { error: "E-mail muito longo" },
        { status: 400 },
      );
    }
    // verifica se o nome tem entre 4 e 50 caracteres
    if (name.length < 4 || name.length > 50) {
      return NextResponse.json(
        { error: "o nome deve conter entre 4 e 50 caracteres" },
        { status: 400 },
      );
    }
    // verifica se a senha é maior de 10caracteres
    if (password.length <= 10) {
      return NextResponse.json(
        { error: "a senha deve conter mais de 10 caracteres" },
        { status: 400 },
      );
    }
    if (Buffer.byteLength(password, "utf-8") > 72) {
      return NextResponse.json({ error: "senha muito longa" }, { status: 400 });
    }
    // verifica se o email já existe no banco de dados
    const verifyEmail = await pool.query(
      "SELECT id FROM airbnb.users WHERE email = $1",
      [email],
    );
    if (verifyEmail.rows.length > 0) {
      return NextResponse.json(
        { error: "email ja cadastrado" },
        { status: 409 },
      );
    }
    // cria um hash da senha
    const password_hash = await bcrypt.hash(password, 10);
    // insere os dados no baanco de dados
    const insert = await pool.query(
      "INSERT INTO airbnb.users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email, is_host",
      [name, email, password_hash],
    );
    return NextResponse.json(insert.rows[0], { status: 201 });
  } catch (error) {
    // violação de UNIQUE no postgre, impede 2 pessoas com os mesmos dados
    if ((error as { code?: string }).code === "23505") {
      return NextResponse.json(
        { error: "E-mail já cadastrado" },
        { status: 409 },
      );
    }
    console.error(error);
    return NextResponse.json({ error: "Erro ao cadastrar" }, { status: 500 });
  }
}
