import { ArrowUpRight, CreditCard, Wallet } from "lucide-react";
import { motion } from "motion/react";
import { reveal } from "./animation";

export type StepData = { number: string; title: string; description: string };
const icons = [Wallet, CreditCard, ArrowUpRight];

export default function StepCard({ step, index }: { step: StepData; index: number }) {
  const Icon = icons[index];
  return (
    <motion.article {...reveal} transition={{ ...reveal.transition, delay: index * .1 }} className="relative min-h-[228px] overflow-hidden rounded-[19px] border border-[#edf0f4] bg-[#f9fafb] px-[25px] py-6 max-[620px]:min-h-[180px] max-[620px]:p-5">
      <span className="text-[9px] font-bold tracking-[1.1px] text-[#738299]">STEP {step.number}</span>
      <div className="mt-[19px] grid size-10 place-items-center rounded-xl bg-[#e8f3ff] text-[#087ef5] max-[620px]:mt-[13px]"><Icon className="size-[19px]" /></div>
      <h3 className="relative z-[1] mt-4 mb-[7px] text-[15px] font-semibold max-[620px]:mt-3">{step.title}</h3>
      <p className="relative z-[1] m-0 max-w-[245px] text-[11px] leading-[1.6] text-[#667487]">{step.description}</p>
      <span className="absolute right-5 -bottom-[22px] text-[112px] leading-none font-bold tracking-[-8px] text-transparent opacity-[.92] [-webkit-text-stroke:1px_#1686ff] max-[620px]:right-[15px] max-[620px]:-bottom-7 max-[620px]:text-[100px]">{step.number}</span>
      <span className="absolute top-[23px] right-[21px] z-[2] text-[#a8b5c2]"><ArrowUpRight size={19} /></span>
    </motion.article>
  );
}
