import type { ReactNode } from "react";

export default function ButtonLink({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "light" | "white" }) {
  return <a className={`button button-${variant}`} href={href}>{children}</a>;
}
