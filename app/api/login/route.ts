// app/api/login/route.ts
import pool from "../../../lib/db";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { cookies } from "next/headers";

//
const DUMMY_HASH = bcrypt.hashSync("dummy-password", 10);
// API
export async function POST(request: Request) {
  try {
    // recebe o corpo da requesição
    const body = await request.json().catch(() => null);
    // declara o email e password de dentro do body
    const email =
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    // verifica se email ou password não são null
    if (!email || !password) {
      return NextResponse.json(
        { error: "E-mail e senha são obrigatórios" },
        { status: 400 },
      );
    }
    // pega do banco de dados os dados do usuário
    const result = await pool.query(
      "SELECT id, name, email, is_host, description, description_updated_at, avatar_url, avatar_updated_at, NOW() - INTERVAL '3 days' AS reset_time, password_hash FROM airbnb.users WHERE email = $1",
      [email],
    );
    // declara const user contendo os dados do usuário
    const user = result.rows[0];
    // verifica se a senha do usuário está correta, se o usuário tiver enviado um email que não existe, roda DUMMY_HASH para mascarar o tempo de resposta do servidor evitando ataques
    const passwordMatches = await bcrypt.compare(
      password,
      user?.password_hash ?? DUMMY_HASH,
    );
    // verifica se o usuário existe e se a senha está correta
    if (!user || !passwordMatches) {
      return NextResponse.json(
        { error: "E-mail ou senha incorretos" },
        { status: 401 },
      );
    }
    // const com tempo de 7dias
    const expireTime = 7 * 24 * 60 * 60 * 1000;
    // cria o token de sessão
    const sessionToken = crypto.randomBytes(64).toString("hex");
    // cria um hash para o token
    const tokenHash = crypto
      .createHash("sha256")
      .update(sessionToken)
      .digest("hex");
    // define quando o token irá expirar
    const expiresAt = new Date(Date.now() + expireTime);
    // insere o token no banco de dados
    await pool.query(
      "INSERT INTO airbnb.sessions (user_id, session_token, expires_at) VALUES ($1, $2, $3)",
      [user.id, tokenHash, expiresAt],
    );
    // insere o token no navegador
    const cookieStore = await cookies();
    cookieStore.set("sessionToken", sessionToken, {
      httpOnly: true,
      expires: expiresAt,
      path: "/",
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
    // retorna os dados completos do usuário (sem o password_hash)
    return NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
      is_host: user.is_host,
      description: user.description,
      description_updated_at: user.description_updated_at,
      avatar_url: user.avatar_url,
      avatar_updated_at: user.avatar_updated_at,
      reset_time: user.reset_time,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro ao fazer login" }, { status: 500 });
  }
}
