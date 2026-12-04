import type { ReactNode } from "react";

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "light" | "white";
  className?: string;
}) {
  return (
    <a className={className ?? `button button-${variant}`} href={href}>
      {children}
    </a>
  );
}
