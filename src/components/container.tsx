import type { ReactNode } from "react";

/** Centers page content and applies the shared horizontal gutter + max width. */
export function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-5xl px-6">{children}</div>;
}
