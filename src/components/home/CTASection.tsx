"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { reveal } from "./animation";
import ButtonLink from "./ButtonLink";
import Eyebrow from "./Eyebrow";
import WalletMockup from "./WalletMockup";

export default function CTASection() {
  return <section className="cta" id="get-started"><div className="cta-orb cta-orb-one"/><div className="cta-orb cta-orb-two"/><div className="cta-inner section-wrap"><motion.div className="cta-copy" {...reveal}><Eyebrow light>A BETTER WAY TO PAY</Eyebrow><h2>Make your money<br />move <em>with you.</em></h2><p>Get started with Payzon today. The simple, secure way to handle your everyday payments.</p><ButtonLink href="/coming-soon" variant="white">Create free account <ArrowUpRight size={18} /></ButtonLink><small>No monthly fee. No fuss. Just more control.</small></motion.div><motion.div className="cta-phone" initial={{ opacity: 0, y: 30, rotate: 4 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}><WalletMockup /></motion.div></div></section>;
}
