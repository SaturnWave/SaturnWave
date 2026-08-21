import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage(props: PageProps<"/admin/login">) {
  const params = await props.searchParams;
  const fromParam = params.from;
  const from = typeof fromParam === "string" ? fromParam : "/admin";

  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="text-xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to manage your site.
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <LoginForm from={from} />
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">
            ← Back to site
          </Link>
        </p>
      </div>
    </main>
  );
}
