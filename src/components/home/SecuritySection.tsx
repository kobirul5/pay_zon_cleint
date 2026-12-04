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

const sectionWidth = "mx-auto w-[min(1240px,calc(100%-64px))] max-[850px]:w-[calc(100%-44px)] max-[620px]:w-[calc(100%-40px)]";
const sectionHeading = "my-[18px] mb-[15px] text-[clamp(36px,4vw,53px)] leading-[1.13] tracking-[-2.3px] font-[630] max-[620px]:text-[39px] max-[620px]:tracking-[-1.8px]";

export default function SecuritySection() {
  return (
    <section className={`${sectionWidth} pt-[118px] pb-[104px] max-[850px]:pt-[100px] max-[620px]:pt-[75px] max-[620px]:pb-[72px]`} id="security">
      <motion.div className="grid min-h-[330px] grid-cols-[1.05fr_.95fr] items-center max-[620px]:flex max-[620px]:flex-col max-[620px]:items-stretch" {...reveal}>
        <div className="max-w-[520px]">
          <Eyebrow>YOUR MONEY, PROTECTED</Eyebrow>
          <h2 className={sectionHeading}>Built with security<br />you can <em className="not-italic text-[#087ef5]">trust.</em></h2>
          <p className="text-sm leading-[1.75] text-[#667487] max-[620px]:max-w-[440px]">We protect every payment with thoughtful safeguards and trusted partners, so you can focus on what matters.</p>
          <div className="mt-3 inline-flex"><ButtonLink href="#features">Explore our security standards <ArrowUpRight size={18} /></ButtonLink></div>
        </div>
        <div className="relative grid size-[330px] justify-self-center place-items-center max-[850px]:scale-[.83] max-[620px]:mt-0.5 max-[620px]:h-[245px] max-[620px]:scale-[.78] max-[620px]:self-center" aria-hidden="true">
          <div className="absolute size-[245px] rounded-full bg-[radial-gradient(circle,#dff1ff_0%,#f5fbff_68%,transparent_69%)]" />
          <div className="relative grid h-[200px] w-[174px] rotate-1 place-items-center rounded-[50%_50%_47%_47%/18%_18%_72%_72%] border-[5px] border-[#0873da] bg-[linear-gradient(140deg,#f7fdff,#8ed5ff_70%,#4da7f7)] text-[#0781ed] [filter:drop-shadow(13px_16px_9px_#1266bb38)] before:absolute before:inset-3 before:rounded-[inherit] before:border-2 before:border-white/75">
            <ShieldCheck className="size-[108px] [filter:drop-shadow(2px_4px_2px_#1d6bb764)]" strokeWidth={1.25} />
          </div>
          <div className="absolute top-[38px] right-[47px] text-[28px] text-[#48aefb]">✦</div>
        </div>
      </motion.div>

      <div className="mt-[74px] grid grid-cols-3 gap-12 max-[850px]:gap-[25px] max-[620px]:mt-[33px] max-[620px]:grid-cols-1 max-[620px]:gap-[25px]">
        {features.map((feature, index) => (
          <motion.div key={feature.title} {...reveal} transition={{ ...reveal.transition, delay: index * 0.1 }}>
            <SecurityFeatureCard {...feature} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
