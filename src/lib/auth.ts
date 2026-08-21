/**
 * Session primitives for the private dashboard.
 *
 * This is a deliberately small, single-user password gate: a good enough
 * foundation you can later swap for a real auth provider (Auth.js, Clerk, ...).
 * It uses only Web APIs (Web Crypto, TextEncoder, btoa) so the exact same code
 * runs both in Server Actions (Node) and in proxy.ts (Edge runtime).
 *
 * A session is a signed, expiring token: `"<expiryMs>.<hmac>"`. The HMAC is
 * keyed by AUTH_SECRET, so a token can't be forged without it.
 */

export const ADMIN_COOKIE = "admin_session";

/** How long a session stays valid. */
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const encoder = new TextEncoder();

/** True only when both required secrets are present in the environment. */
export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD) && Boolean(process.env.AUTH_SECRET);
}

/**
 * Compares a submitted password against ADMIN_PASSWORD in constant time.
 * Returns false (fail closed) when no password is configured.
 */
export function verifyPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return false;
  }
  return timingSafeEqual(input, expected);
}

/** Creates a fresh signed session token. Requires AUTH_SECRET. */
export async function createSessionToken(): Promise<string> {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET is not set; cannot create a session token.");
  }
  const payload = String(Date.now() + SESSION_TTL_SECONDS * 1000);
  const signature = await sign(secret, payload);
  return `${payload}.${signature}`;
}

/**
 * Verifies a session token's signature and expiry.
 * Returns false for any malformed, forged, expired, or unconfigured token.
 */
export async function verifySessionToken(token: string): Promise<boolean> {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    return false;
  }

  const separator = token.indexOf(".");
  if (separator <= 0) {
    return false;
  }

  const payload = token.slice(0, separator);
  const providedSignature = token.slice(separator + 1);
  const expectedSignature = await sign(secret, payload);
  if (!timingSafeEqual(providedSignature, expectedSignature)) {
    return false;
  }

  const expiryMs = Number(payload);
  return Number.isFinite(expiryMs) && expiryMs > Date.now();
}

/** HMAC-SHA256 of `data` under `secret`, returned base64url-encoded. */
async function sign(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return toBase64Url(signature);
}

function toBase64Url(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Length-then-content comparison that doesn't short-circuit on content. */
function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}
