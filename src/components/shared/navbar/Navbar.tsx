"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import NavbarActions from "./NavbarActions";

const NAV_LINKS = [
  { label: "Home", href: "/#hero" },
  { label: "Shop", href: "/#products" },
  { label: "About", href: "/#about" },
  { label: "Routine", href: "/#ritual" },
  { label: "FAQ", href: "/#faq" },
];

interface NavbarProps {
  variant?: "light" | "dark";
}

export default function Navbar({ variant = "light" }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDarkSurface = variant === "dark";

  const headerTone = isDarkSurface
    ? isScrolled
      ? "bg-[#111113]/85 border-b border-white/10 backdrop-blur-xl"
      : "bg-transparent"
    : isScrolled
      ? "bg-[#fdf1ea]/90 border-b border-[#672306]/10 backdrop-blur-xl shadow-[0_8px_30px_rgba(103,35,6,0.06)]"
      : "bg-transparent";

  const textTone = isDarkSurface ? "text-[#fdf2ea]" : "text-[#5b2108]";
  const linkHoverTone = isDarkSurface
    ? "text-[#fdf2ea]/80 hover:text-white"
    : "text-[#5b2108]/85 hover:text-[#2b1810]";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerTone}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8 lg:px-10">
        {/* Left Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-xs font-medium tracking-wide transition-colors ${linkHoverTone}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Brand Left / Desktop Brand Center */}
        <Link
          href="/#hero"
          className={`font-serif text-xl font-semibold tracking-[0.14em] transition-opacity hover:opacity-80 sm:text-2xl md:absolute md:left-1/2 md:-translate-x-1/2 ${textTone}`}
        >
          PayZen
        </Link>

        {/* Right Actions */}
        <NavbarActions
          isDarkSurface={isDarkSurface}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
        />
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={`mx-4 mb-4 overflow-hidden rounded-2xl border p-4 shadow-xl backdrop-blur-xl md:hidden ${
              isDarkSurface
                ? "border-white/15 bg-[#19191d]/95 text-[#fdf2ea]"
                : "border-[#672306]/15 bg-[#fdf1ea]/98 text-[#2b1810]"
            }`}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isDarkSurface
                      ? "hover:bg-white/10"
                      : "hover:bg-[#672306]/10"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/coming-soon"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#672306] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#fdf2ea] transition-colors hover:bg-[#4e1a04]"
              >
                My Account
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
