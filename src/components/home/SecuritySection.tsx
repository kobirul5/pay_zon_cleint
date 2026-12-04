"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Fingerprint, KeyRound, LockKeyhole, ShieldCheck } from "lucide-react";
import { reveal } from "./animation";
import ButtonLink from "./ButtonLink";
import Eyebrow from "./Eyebrow";
import SecurityFeatureCard from "./SecurityFeatureCard";

const features = [
  { title: "Bank-grade encryption", description: "Your personal and payment data stays encrypted at every step.", Icon: LockKeyhole },
  { title: "Two-factor authentication", description: "An extra layer of identity checks keeps your account yours.", Icon: Fingerprint },
  { title: "Regulated payment partners", description: "We work with licensed partners to handle payments securely.", Icon: KeyRound },
];

export default function SecuritySection() {
  return <section className="security section-wrap" id="security"><motion.div className="security-intro" {...reveal}><div className="security-copy"><Eyebrow>YOUR MONEY, PROTECTED</Eyebrow><h2>Built with security<br />you can <em>trust.</em></h2><p>We protect every payment with thoughtful safeguards and trusted partners, so you can focus on what matters.</p><ButtonLink href="#features">Explore our security standards <ArrowUpRight size={18} /></ButtonLink></div><div className="shield-art" aria-hidden="true"><div className="shield-halo"/><div className="shield-shape"><ShieldCheck size={142} strokeWidth={1.25} /></div><div className="shield-sparkle">✦</div></div></motion.div><div className="security-points">{features.map((feature, index) => <motion.div key={feature.title} {...reveal} transition={{ ...reveal.transition, delay: index * .1 }}><SecurityFeatureCard {...feature} /></motion.div>)}</div></section>;
}
