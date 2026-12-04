"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowDownLeft, ArrowUpRight, CreditCard, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/shared/navbar";
import ButtonLink from "./ButtonLink";
import Eyebrow from "./Eyebrow";

function PaymentCards() {
  return <div className="cards-stage" aria-label="Three colorful Derméa payment cards"><div className="grid-glow" />{["amber", "violet", "slate"].map((tone) => <div key={tone} className={`bank-card card-${tone}`}><span>Alex Morgan</span><CreditCard /><b>••••</b><strong>DERMÉA</strong></div>)}<a className="scroll-badge" href="#security" aria-label="Explore security"><span>Explore more · Explore more ·</span><i><ArrowDown size={26} /></i></a></div>;
}

export default function HeroSection() {
  return <section className="hero" id="hero"><Navbar /><motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, ease: "easeOut" }}><Eyebrow>MONEY, MADE MORE HUMAN</Eyebrow><h1>Manage your money.<br />Send payments. <em>Stay in control.</em></h1><p>Meet the secure digital wallet that makes everyday money feel effortless. Pay, send and keep track of it all in one place.</p><div className="hero-actions"><ButtonLink href="#get-started">Create free account <ArrowUpRight size={18} /></ButtonLink><ButtonLink href="#how-it-works" variant="light">See how it works <ArrowDown size={17} /></ButtonLink></div><div className="hero-proof"><span className="avatar-stack"><i>A</i><i>M</i><i>J</i></span><span><strong>Payments with peace of mind</strong><small>Built for your everyday</small></span><ShieldCheck size={20} /></div></motion.div><motion.div className="hero-art" initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .18 }}><PaymentCards /></motion.div><div className="hero-bottom-wave" /></section>;
}
