import type { ReactNode } from "react";

const buttonVariants = {
  primary: "bg-[#087ef5] text-white shadow-[0_9px_24px_#087ef526] hover:shadow-[0_12px_25px_#087ef52d]",
  light: "border border-[#d8eaff] bg-[#ffffffa8] text-[#087ef5]",
  white: "bg-white text-[#087ef5] shadow-[0_9px_24px_#004b9a24]",
};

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
    <a className={className ?? `inline-flex min-h-[51px] items-center justify-center gap-3 rounded-full px-[23px] text-[13px] font-semibold transition-[transform,box-shadow,background] duration-200 hover:-translate-y-0.5 ${buttonVariants[variant]}`} href={href}>
      {children}
    </a>
  );
}
