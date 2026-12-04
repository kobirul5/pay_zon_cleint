"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ButtonLink from "./ButtonLink";

function PaymentCards() {
  return (
    <div className="cards-stage" aria-label="Three colorful Payzon payment cards">
      <div className="grid-glow" />
      {["amber", "violet", "slate"].map((tone) => (
        <div key={tone} className={`bank-card card-${tone}`}>
          <span>Alex Morgan</span><i className="card-chip" aria-hidden="true" /><b>••••</b><strong>PAYZON</strong>
        </div>
      ))}
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="hero" id="hero">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, ease: "easeOut" }}>
        <h1>Manage Your Money. Send<br />Payments. Stay In Control.</h1>
        <p>Payzon is a secure digital wallet that helps individuals and small businesses send money, pay bills, and track transactions—all in one place.</p>
        <div className="hero-actions">
          <ButtonLink href="#get-started">Create Free Account <ArrowUpRight size={18} /></ButtonLink>
          <ButtonLink href="#how-it-works" variant="light">See How It Works <ArrowDown size={17} /></ButtonLink>
        </div>
      </motion.div>
      <motion.div className="hero-art" initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .18 }}>
        <PaymentCards />
      </motion.div>
      <a className="scroll-badge hero-scroll" href="#security" aria-label="Explore more">
        <span>Explore more · Explore more ·</span><i><ArrowDown size={26} /></i>
      </a>
      <svg className="hero-bottom-wave" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <clipPath id="hero-cards-clip" clipPathUnits="objectBoundingBox">
            <path d="M0 0 H1 V.872 C.72 .872 .64 .872 .575 .924 C.545 .985 .525 1 .5 1 C.475 1 .455 .985 .425 .924 C.36 .872 .28 .872 0 .872 Z" />
          </clipPath>
        </defs>
        <path d="M0 872 C280 872 360 872 425 924 C455 985 475 1000 500 1000 C525 1000 545 985 575 924 C640 872 720 872 1000 872 V1000 H0 Z" fill="#fff" />
      </svg>
    </section>
  );
}
