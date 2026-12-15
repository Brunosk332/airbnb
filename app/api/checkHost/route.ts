import pool from "@/lib/db";
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
// API
export async function GET() {
  try {
    // pega a sessão do usuário
    const user = await getSessionUser();
    // verifica se o usuáario está logado
    if (!user) {
      return NextResponse.json({ isHost: false }, { status: 401 });
    }
    // verifica se o usuário é host
    const verifyHost = await pool.query(
      "SELECT is_host FROM airbnb.users WHERE id = $1",
      [user.user_id],
    );
    // retorna false se o usuário não for host
    if (!verifyHost.rows[0].is_host === true) {
      return NextResponse.json({ isHost: false }, { status: 401 });
    }
   // retorna true se o usuário for host
    return NextResponse.json({ isHost: true }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { isHost: false },
      {
        status: 500,
      },
    );
  }
}
