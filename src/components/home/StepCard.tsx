import { motion } from "motion/react";
import { reveal } from "./animation";

export type StepData = { number: string; title: string; description: string };

export default function StepCard({ step, index }: { step: StepData; index: number }) {
  return (
    <motion.article {...reveal} transition={{ ...reveal.transition, delay: index * .1 }} className="relative min-h-[332px] overflow-hidden rounded-[18px] bg-[#f8f8f8] px-8 py-8 max-[620px]:min-h-[250px] max-[620px]:rounded-2xl max-[620px]:px-6 max-[620px]:py-6">
      <h3 className="relative z-[1] m-0 text-[23px] leading-[1.3] font-semibold tracking-[-.3px] max-[620px]:text-[20px]">{step.title}</h3>
      <p className="relative z-[1] mt-4 mb-0 max-w-[310px] text-base leading-[1.3] text-[#667487] max-[620px]:max-w-[270px] max-[620px]:text-sm">{step.description}</p>
      <span aria-hidden="true" className="absolute bottom-6 left-6 grid h-[132px] w-[184px] place-items-center rounded-[28px] bg-[#edf6ff] max-[620px]:bottom-5 max-[620px]:left-5 max-[620px]:h-[108px] max-[620px]:w-[156px] max-[620px]:rounded-[24px]">
        <span className="text-[104px] leading-[.9] font-semibold tracking-[-5px] text-transparent [-webkit-text-stroke:1.5px_#087ef5] max-[620px]:text-[82px]">{step.number}</span>
      </span>
    </motion.article>
  );
}
