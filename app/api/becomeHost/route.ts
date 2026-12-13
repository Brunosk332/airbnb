import pool from "../../../lib/db";
import { getSessionUser } from "@/lib/auth";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
// API
export async function POST(request: Request) {
  try {
    // user's session
    const userId = await getSessionUser();

    if (!userId) {
      return NextResponse.json(
        { error: "Precisa estar logado em uma conta" },
        { status: 401 },
      );
    }
    // request body
    const { email, password } = await request.json();

    // check if the email belongs to this user's account
    const verifyEmail = await pool.query(
      "SELECT password_hash FROM airbnb.users WHERE email = $1 AND id = $2",
      [email, userId.user_id],
    );

    if (verifyEmail.rows.length === 0) {
      return NextResponse.json(
        { error: "E-mail ou senha incorretos" },
        { status: 401 },
      );
    }
    const user = verifyEmail.rows[0];

    // password verification
    const passwordMatches = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatches) {
      return NextResponse.json(
        { error: "E-mail ou senha incorretos" },
        { status: 401 },
      );
    }
    // database update
    const update = await pool.query(
      "UPDATE airbnb.users SET is_host = true WHERE id = $1 AND email = $2",
      [userId.user_id, email],
    );
    if (update.rowCount === 0) {
      return NextResponse.json(
        { error: "Erro ao tornar-se anfitrião" },
        { status: 500 },
      );
    }

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao tornar-se anfitrião" },
      { status: 500 },
    );
  }
}
