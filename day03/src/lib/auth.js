import { cookies } from "next/headers";
import { pool } from "./db";

export async function getSessionUser() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("session_id").value;

  if (!sessionId) return null;

  const [rows] = await pool.query(
    "Select user_id,expires_at from sessions where id=?",
    [sessionId],
  );

  const session = rows[0];

  if (!session) return null;

  if (new Date() > new Date(session.expires_at)) return null;

  return { id: session.user_id };
}
