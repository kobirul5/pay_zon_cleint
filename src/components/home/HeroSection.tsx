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
      <div className="hero-bottom-wave" aria-hidden="true">
        <svg viewBox="0 0 1000 110" preserveAspectRatio="none"><path d="M0 0 C280 0 360 0 425 60 C455 98 475 110 500 110 C525 110 545 98 575 60 C640 0 720 0 1000 0 V110 H0 Z" /></svg>
      </div>
    </section>
  );
}
