"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { reveal } from "./animation";
import ButtonLink from "./ButtonLink";
import Eyebrow from "./Eyebrow";
import WalletMockup from "./WalletMockup";

const ctaHeading = "my-[18px] mb-[15px] text-[clamp(38px,4.5vw,58px)] leading-[1.13] tracking-[-2.3px] font-[630] max-[620px]:text-[42px] max-[620px]:tracking-[-1.8px]";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(125deg,#0879ee,#0786ff)] text-white" id="get-started">
      <div className="pointer-events-none absolute top-[95px] right-[5%] size-[500px] rounded-full border border-white/15 bg-white/[.05] max-[620px]:top-auto max-[620px]:right-[-35px] max-[620px]:bottom-[-190px] max-[620px]:size-[390px]" />
      <div className="pointer-events-none absolute -top-[155px] -left-[95px] size-[270px] rounded-full border border-white/15" />
      <div className="relative z-[1] mx-auto grid min-h-[425px] w-[min(1240px,calc(100%-64px))] grid-cols-2 items-center max-[850px]:min-h-[400px] max-[620px]:block max-[620px]:min-h-[730px] max-[620px]:w-[calc(100%-40px)]">
        <motion.div className="py-[60px] max-[620px]:pt-[65px]" {...reveal}>
          <Eyebrow light>A BETTER WAY TO PAY</Eyebrow>
          <h2 className={ctaHeading}>Make your money<br />move <em className="not-italic text-[#c7e6ff]">with you.</em></h2>
          <p className="mb-[23px] max-w-[435px] text-sm leading-[1.75] text-[#e0f0ff] max-[620px]:max-w-[390px] max-[620px]:text-xs">Get started with Payzon today. The simple, secure way to handle your everyday payments.</p>
          <ButtonLink href="/coming-soon" variant="white">Create free account <ArrowUpRight size={18} /></ButtonLink>
          <small className="mt-[14px] block text-[9px] text-[#d1eaff]">No monthly fee. No fuss. Just more control.</small>
        </motion.div>
        <motion.div className="relative min-h-[425px] self-stretch max-[850px]:min-h-[400px] max-[620px]:min-h-[360px]" initial={{ opacity: 0, y: 30, rotate: 4 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <div className="absolute top-[46px] left-1/2 h-[500px] w-[275px] -translate-x-1/2 max-[620px]:top-6">
            <WalletMockup large />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
