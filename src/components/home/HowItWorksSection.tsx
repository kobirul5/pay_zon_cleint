"use client";

import { motion } from "motion/react";
import { reveal } from "./animation";
import Eyebrow from "./Eyebrow";
import StepCard, { type StepData } from "./StepCard";

const steps: StepData[] = [
  { number: "01", title: "Create your account", description: "Sign up using your email or phone number in minutes." },
  { number: "02", title: "Fund your account", description: "Securely connect a payment method and add funds." },
  { number: "03", title: "Start paying and managing", description: "Send money, pay bills and keep everything in view." },
];

export default function HowItWorksSection() {
  return <section className="steps section-wrap" id="how-it-works"><motion.div className="steps-title" {...reveal}><Eyebrow>SIMPLE FROM THE START</Eyebrow><h2>Get started in<br />three simple <em>steps.</em></h2><p>Your next step toward easier everyday money is just a few minutes away.</p></motion.div><div className="step-grid">{steps.map((step, index) => <StepCard key={step.number} step={step} index={index} />)}</div></section>;
}
