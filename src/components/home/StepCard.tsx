import { ArrowUpRight, CreditCard, Wallet } from "lucide-react";
import { motion } from "motion/react";
import { reveal } from "./animation";

export type StepData = { number: string; title: string; description: string };
const icons = [Wallet, CreditCard, ArrowUpRight];

export default function StepCard({ step, index }: { step: StepData; index: number }) {
  const Icon = icons[index];
  return <motion.article {...reveal} transition={{ ...reveal.transition, delay: index * .1 }} className="step-card"><span className="step-kicker">STEP {step.number}</span><div className="step-icon"><Icon /></div><h3>{step.title}</h3><p>{step.description}</p><span className="outline-number">{step.number}</span><span className="step-arrow"><ArrowUpRight size={19} /></span></motion.article>;
}
