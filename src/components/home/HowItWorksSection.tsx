"use client";

import { motion } from "motion/react";
import { reveal } from "./animation";
import StepCard, { type StepData } from "./StepCard";

const steps: StepData[] = [
  { number: "01", title: "Create Your Account", description: "Sign up using your email or phone number in minutes." },
  { number: "02", title: "Fund Your Account", description: "Securely connect your bank account or add funds to your wallet." },
  { number: "03", title: "Start Paying And Managing", description: "Send money, pay bills, or track your transactions instantly." },
];

export default function HowItWorksSection() {
  return (
    <section className="mx-auto w-[min(1240px,calc(100%-64px))] pt-[100px] pb-[100px] max-[850px]:w-[calc(100%-44px)] max-[620px]:w-[calc(100%-40px)] max-[620px]:pt-[72px] max-[620px]:pb-[72px]" id="how-it-works">
      <motion.div className="text-center" {...reveal}>
        <h2 className="m-0 text-[clamp(38px,3.5vw,50px)] leading-[1.16] tracking-[-1.5px] font-semibold max-[620px]:text-[36px] max-[620px]:tracking-[-1px]">Get Started In<br />Three Simple Steps</h2>
      </motion.div>
      <div className="mt-[82px] grid grid-cols-3 gap-12 max-[850px]:gap-6 max-[620px]:mt-10 max-[620px]:grid-cols-1 max-[620px]:gap-4">
        {steps.map((step, index) => <StepCard key={step.number} step={step} index={index} />)}
      </div>
    </section>
  );
}
