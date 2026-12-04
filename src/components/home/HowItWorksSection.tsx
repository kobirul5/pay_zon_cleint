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
  return (
    <section className="mx-auto w-[min(1240px,calc(100%-64px))] pt-[107px] pb-[108px] max-[850px]:w-[calc(100%-44px)] max-[620px]:w-[calc(100%-40px)] max-[620px]:pt-[77px] max-[620px]:pb-[77px]" id="how-it-works">
      <motion.div className="text-center" {...reveal}>
        <Eyebrow>SIMPLE FROM THE START</Eyebrow>
        <h2 className="my-[18px] mb-3 text-[clamp(36px,4vw,53px)] leading-[1.13] tracking-[-2.3px] font-[630] max-[620px]:text-[38px] max-[620px]:tracking-[-1.8px]">Get started in<br />three simple <em className="not-italic text-[#087ef5]">steps.</em></h2>
        <p className="mx-auto mb-0 max-w-[460px] text-sm leading-[1.75] text-[#667487] max-[620px]:max-w-[340px] max-[620px]:text-xs">Your next step toward easier everyday money is just a few minutes away.</p>
      </motion.div>
      <div className="mt-[47px] grid grid-cols-3 gap-5 max-[620px]:mt-[30px] max-[620px]:grid-cols-1 max-[620px]:gap-3">
        {steps.map((step, index) => <StepCard key={step.number} step={step} index={index} />)}
      </div>
    </section>
  );
}
