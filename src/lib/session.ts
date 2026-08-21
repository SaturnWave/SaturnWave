import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifySessionToken } from "./auth";

/**
 * Server-side session read for the dashboard. Depends on `next/headers`, so it
 * belongs to the Node request path (Server Components / Actions) — never import
 * it into proxy.ts, which must stay Edge-safe and reads the cookie off the
 * request directly instead.
 */
export async function isAuthenticated(): Promise<boolean> {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token) {
    return false;
  }
  return verifySessionToken(token);
}
