import { cookies } from "next/headers";
import crypto from "crypto";
import pool from "./db";
// função principal
export async function getSessionUser() {
  // pega o cookie da sessão do usuário
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("sessionToken")?.value;
  // verifica se o cookie  existe
  if (!sessionToken) {
    return null;
  }
  // cria um tokenHash com sha256 usando o token da sessão
  const tokenHash = crypto
    .createHash("sha256")
    .update(sessionToken)
    .digest("hex");
  // verifica se o token existe no banco de dados e retorna os dados da sessão
  const result = await pool.query(
    "SELECT * FROM airbnb.sessions WHERE session_token = $1 AND expires_at > NOW()",
    [tokenHash],
  );
  return result.rows[0] ?? null;
}
export async function getSessionUserData() {
  // pega o cookie da sessão do usuário
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("sessionToken")?.value;
  // verifica se o cookie  existe
  if (!sessionToken) {
    return null;
  }
  // cria um tokenHash com sha256 usando o token da sessão
  const tokenHash = crypto
    .createHash("sha256")
    .update(sessionToken)
    .digest("hex");
  // verifica se o token existe no banco de dados e retorna os dados do usuário e da sessào
  const result = await pool.query(
    "SELECT s.id, s.user_id, s.session_token, s.expires_at, u.id, u.name, u.email, u.is_host, u.description, u.avatar_url FROM airbnb.sessions s JOIN airbnb.users u ON u.id = s.user_id WHERE session_token = $1 AND expires_at > NOW()",
    [tokenHash],
  );
  return result.rows[0] ?? null;
}
