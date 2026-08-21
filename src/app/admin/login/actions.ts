"use server";

import type { Route } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  SESSION_TTL_SECONDS,
  createSessionToken,
  isAdminConfigured,
  verifyPassword,
} from "@/lib/auth";

export type LoginState = { error: string | null };

/**
 * Verifies the submitted password and, on success, sets a signed session
 * cookie and redirects into the dashboard. Returns an error message otherwise
 * so the form can render it.
 */
export async function login(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");
  const destination = safeDestination(String(formData.get("from") ?? ""));

  if (!isAdminConfigured()) {
    return {
      error:
        "Sign-in isn't configured yet. Set ADMIN_PASSWORD and AUTH_SECRET in .env.local.",
    };
  }

  if (!verifyPassword(password)) {
    return { error: "Incorrect password." };
  }

  const token = await createSessionToken();
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });

  redirect(destination);
}

/** Restricts post-login redirects to the dashboard — never off-site or back to login. */
function safeDestination(from: string): Route {
  if (from.startsWith("/admin") && !from.startsWith("/admin/login")) {
    return from as Route;
  }
  return "/admin";
}
