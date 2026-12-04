"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ButtonLink from "./ButtonLink";

const cards = [
  {
    tone: "amber",
    position:
      "top-[75px] transform-[translateX(-123%)_rotate(-10deg)] bg-[linear-gradient(145deg,#ffbd61,#ef874a)] max-[850px]:transform-[translateX(-125%)_rotate(-10deg)] max-[620px]:top-[76px] max-[620px]:transform-[translateX(-100%)_rotate(-10deg)] min-[1500px]:top-[85px]",
  },
  {
    tone: "violet",
    position:
      "top-[47px] z-[2] transform-[translateX(-50%)] bg-[linear-gradient(145deg,#9450bd,#5d45a7_58%,#ba705d)] max-[850px]:top-[30px] max-[620px]:top-[30px]",
  },
  {
    tone: "slate",
    position:
      "top-[69px] transform-[translateX(23%)_rotate(11deg)] bg-[linear-gradient(145deg,#777b81,#434b57)] max-[850px]:transform-[translateX(25%)_rotate(10deg)] max-[620px]:top-[69px] max-[620px]:transform-[translateX(20%)_rotate(11deg)] min-[1500px]:top-[78px]",
  },
];

const primaryButton =
  "inline-flex min-h-16 items-center justify-center gap-3 rounded-full bg-[#087ef5] px-[33px] text-[19px] font-medium text-white! shadow-[0_9px_24px_#087ef526] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_25px_#087ef52d] max-[850px]:min-h-[54px] max-[850px]:px-[23px] max-[850px]:text-[15px] max-[620px]:min-h-[46px] max-[620px]:w-[min(280px,100%)] max-[620px]:px-[18px] max-[620px]:text-[12px]";

const secondaryButton =
  "inline-flex min-h-16 items-center justify-center gap-3 rounded-full border border-[#d8eaff] bg-[#ffffffa8] px-[33px] text-[19px] font-medium text-[#087ef5]! transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 max-[850px]:min-h-[54px] max-[850px]:px-[23px] max-[850px]:text-[15px] max-[620px]:min-h-[46px] max-[620px]:w-[min(280px,100%)] max-[620px]:px-[18px] max-[620px]:text-[12px]";

function PaymentCards() {
  return (
    <div className="absolute inset-x-0 bottom-0 h-[507px] overflow-visible max-[850px]:h-[280px] max-[620px]:h-[220px]" aria-label="Three colorful Payzon payment cards">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(#fff8_1px,transparent_1px),linear-gradient(90deg,#fff8_1px,transparent_1px)] bg-[size:76px_76px] opacity-50 [mask-image:linear-gradient(transparent,#000_18%,#000)]"
      />
      {cards.map(({ tone, position }) => (
        <div
          key={tone}
          className={`absolute left-1/2 top-[30px] flex h-[min(32vw,460px)] w-[min(26.2vw,376px)] rounded-[29px] border border-white/30 px-[34px] py-[29px] text-white shadow-[0_25px_45px_#233b5a36] max-[850px]:h-[35vw] max-[850px]:w-[29vw] max-[620px]:top-[59px] max-[620px]:h-[min(39vw,190px)] max-[620px]:w-[min(32vw,160px)] max-[620px]:rounded-2xl max-[620px]:px-[13px] max-[620px]:py-[14px] ${position}`}
        >
          <span className="[writing-mode:vertical-rl] text-[clamp(15px,1.65vw,23px)] tracking-[1px] max-[620px]:text-xs">Alex Morgan</span>
          <i className="relative mt-[10px] ml-[34px] block h-10 w-11 shrink-0 rounded-[7px] border border-[#8d5c31] bg-[linear-gradient(135deg,#edc77e,#b9854c)] shadow-[0_5px_8px_#2b1f2d44] before:absolute before:inset-y-0 before:left-1/3 before:w-px before:bg-[#8d5c31] after:absolute after:inset-y-0 after:right-1/3 after:w-px after:bg-[#8d5c31] max-[620px]:mt-[5px] max-[620px]:ml-3 max-[620px]:h-[21px] max-[620px]:w-[23px] max-[620px]:rounded">
            <span className="absolute inset-x-0 top-1/2 h-px bg-[#8d5c31]" />
          </i>
          <b className="mt-[7px] ml-10 [writing-mode:vertical-rl] text-[22px] tracking-[4px] max-[620px]:mt-1 max-[620px]:ml-[14px] max-[620px]:text-xs">••••</b>
          <strong className="absolute top-6 right-[29px] text-[19px] font-semibold italic tracking-[1px] max-[620px]:top-[11px] max-[620px]:right-3 max-[620px]:text-[9px]">PAYZON</strong>
        </div>
      ))}
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      className="relative isolate flow-root h-[clamp(1050px,80.55vw,1160px)] min-h-0 overflow-visible bg-[radial-gradient(ellipse_at_50%_75%,#c5e2ff_0%,#e4f2ff_42%,#f8fbff_82%)] max-[850px]:h-[82vw] max-[850px]:min-h-[690px] max-[850px]:max-h-[900px] max-[620px]:h-[640px] max-[620px]:min-h-[640px] max-[620px]:max-h-none"
      id="hero"
    >
      <motion.div
        className="relative z-[2] mx-auto mt-[202px] w-[min(940px,calc(100%-48px))] text-center max-[850px]:mt-[145px] max-[620px]:mt-[116px] max-[620px]:w-[calc(100%-40px)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
      >
        <h1 className="mx-auto my-0 w-full text-[clamp(48px,4.85vw,70px)] font-[650] leading-[1.18] tracking-[-2.6px] max-[850px]:text-[clamp(38px,5.4vw,48px)] max-[620px]:text-[clamp(34px,9vw,43px)] max-[620px]:leading-[1.12] max-[620px]:tracking-[-1.7px]">
          Manage Your Money. Send<br />Payments. Stay In Control.
        </h1>
        <p className="mx-auto mt-8 w-[min(920px,100%)] text-[clamp(14px,1.12vw,16px)] leading-[1.55] text-[#667487] max-[850px]:mt-6 max-[620px]:mt-[19px] max-[620px]:max-w-[420px] max-[620px]:text-[13px] max-[620px]:leading-[1.6]">
          Payzon is a secure digital wallet that helps individuals and small businesses send money, pay bills, and track transactions—all in one place.
        </p>
        <div className="mt-11 flex justify-center gap-[26px] max-[850px]:mt-[30px] max-[620px]:mt-[21px] max-[620px]:flex-col max-[620px]:items-center max-[620px]:gap-[10px]">
          <ButtonLink href="#get-started" className={primaryButton}>
            Create Free Account <ArrowUpRight size={18} className="max-[620px]:size-[15px]" />
          </ButtonLink>
          <ButtonLink href="#how-it-works" variant="light" className={secondaryButton}>
            See How It Works <ArrowDown size={17} className="max-[620px]:size-[15px]" />
          </ButtonLink>
        </div>
      </motion.div>

      <motion.div
        className="absolute inset-0 z-[1] h-full w-full overflow-visible [clip-path:url('#hero-cards-clip')]"
        initial={{ opacity: 0, y: 38 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.18 }}
      >
        <PaymentCards />
      </motion.div>

      <a
        className="absolute bottom-[66px] left-1/2 z-[3] grid size-28 -translate-x-1/2 place-items-center rounded-full border-[7px] border-white bg-white shadow-[0_8px_28px_#28466c24] max-[850px]:bottom-[39px] max-[620px]:bottom-[18px] max-[620px]:size-[68px] max-[620px]:border-[5px]"
        href="#security"
        aria-label="Explore more"
      >
        <span className="absolute inset-[5px] grid place-items-center text-[8px] tracking-[1px] text-[#293748] [word-spacing:3px] max-[620px]:text-[6px]">
          Explore more · Explore more ·
        </span>
        <i className="relative grid size-[51px] place-items-center rounded-full bg-[#087ef5] text-white not-italic max-[620px]:size-9">
          <ArrowDown size={26} className="max-[620px]:size-5" />
        </i>
      </a>

      <svg
        className="pointer-events-none absolute inset-0 z-[2] block h-full w-full overflow-visible"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="hero-cards-clip" clipPathUnits="objectBoundingBox">
            <path d="M0 0 H1 V.872 C.72 .872 .64 .872 .575 .924 C.545 .985 .525 1 .5 1 C.475 1 .455 .985 .425 .924 C.36 .872 .28 .872 0 .872 Z" />
          </clipPath>
        </defs>
        <path d="M0 872 C280 872 360 872 425 924 C455 985 475 1000 500 1000 C525 1000 545 985 575 924 C640 872 720 872 1000 872 V1000 H0 Z" fill="#fff" />
      </svg>
    </section>
  );
}
