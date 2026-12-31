import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "soluva_admin";

const token = (password: string) => createHash("sha256").update(`soluva-admin:${password}`).digest("hex");

export function passwordOk(input: string) {
  const real = process.env.ADMIN_PASSWORD;
  if (!real || !input) return false;
  const a = Buffer.from(token(input));
  const b = Buffer.from(token(real));
  return a.length === b.length && timingSafeEqual(a, b);
}

export function sessionToken() {
  return token(process.env.ADMIN_PASSWORD ?? "");
}

export async function isAdmin() {
  if (!process.env.ADMIN_PASSWORD) return false;
  const c = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!c) return false;
  const a = Buffer.from(c);
  const b = Buffer.from(sessionToken());
  return a.length === b.length && timingSafeEqual(a, b);
}
