"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import NavbarActions from "./NavbarActions";

const NAV_LINKS = [
  { label: "Home", href: "/#hero" },
  { label: "Security", href: "/#security" },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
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
        ? "bg-white/90 border-b border-[#087ef5]/10 backdrop-blur-xl shadow-[0_8px_30px_rgba(8,126,245,0.06)]"
      : "bg-transparent";

  const textTone = isDarkSurface ? "text-[#fdf2ea]" : "text-[#087ef5]";
  const linkHoverTone = isDarkSurface
    ? "text-[#fdf2ea]/80 hover:text-white"
    : "text-[#586575] hover:text-[#087ef5]";

  return (
    <header
      className={`${isDarkSurface ? "" : "fintech-navbar"} fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerTone}`}
    >
      <div className={`${isDarkSurface ? "" : "nav-inner"} mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8 lg:px-10`}>
        <Link
          href="/#hero"
          className={`fintech-brand font-serif text-xl font-semibold transition-opacity hover:opacity-80 sm:text-2xl ${textTone}`}
        >
          {isDarkSurface ? "Payzon" : <><span className="brand-mark" aria-hidden="true">P</span><span>Payzon</span></>}
        </Link>

        <nav aria-label="Primary" className={`${isDarkSurface ? "" : "fintech-nav-links desktop-links"} hidden items-center gap-6 md:flex lg:gap-7`}>
          {NAV_LINKS.map((item) => <Link key={item.label} href={item.href} className={`text-xs font-medium tracking-wide transition-colors ${linkHoverTone}`}>{item.label}</Link>)}
        </nav>

        {/* Right Actions */}
        <NavbarActions
          isDarkSurface={isDarkSurface}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
          fintech={!isDarkSurface}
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
            className={`${isDarkSurface ? "" : "mobile-links"} mx-4 mb-4 overflow-hidden rounded-2xl border p-4 shadow-xl backdrop-blur-xl md:hidden ${
              isDarkSurface
                ? "border-white/15 bg-[#19191d]/95 text-[#fdf2ea]"
                : "border-[#087ef5]/15 bg-white/98 text-[#23364b]"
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
                      : "hover:bg-[#087ef5]/8"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/coming-soon"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#087ef5] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#0567ca]"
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
