"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ButtonLink from "./ButtonLink";

const cards = [
  {
    tone: "amber",
    src: "/hero/2.png",
    width: 475,
    height: 656,
    alt: "Orange Payzon payment card",
    position:
      "top-[75px] transform-[translateX(-123%)] max-[850px]:transform-[translateX(-125%)] max-[620px]:top-[76px] max-[620px]:transform-[translateX(-100%)] min-[1500px]:top-[85px]",
  },
  {
    tone: "violet",
    src: "/hero/1.png",
    width: 394,
    height: 666,
    alt: "Purple Payzon payment card",
    position:
      "top-[47px] z-[2] transform-[translateX(-50%)] max-[850px]:top-[30px] max-[620px]:top-[30px]",
  },
  {
    tone: "slate",
    src: "/hero/3.png",
    width: 504,
    height: 666,
    alt: "Dark gray Payzon payment card",
    position:
      "top-[69px] transform-[translateX(23%)] max-[850px]:transform-[translateX(25%)] max-[620px]:top-[69px] max-[620px]:transform-[translateX(20%)] min-[1500px]:top-[78px]",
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
      {cards.map(({ tone, src, width, height, alt, position }) => (
        <Image
          key={tone}
          src={src}
          width={width}
          height={height}
          alt={alt}
          sizes="(max-width: 620px) 32vw, (max-width: 850px) 29vw, 394px"
          className={`absolute left-1/2 top-[30px] h-auto w-[min(26.2vw,394px)] max-[850px]:w-[29vw] max-[620px]:w-[min(32vw,160px)] ${position}`}
          preload={tone === "violet"}
        />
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
        <svg className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path id="hero-scroll-text" d="M60 15 A45 45 0 1 1 60 105 A45 45 0 1 1 60 15" />
          </defs>
          <text fill="#293748" fontSize="10" fontWeight="500" letterSpacing="1.3">
            <textPath href="#hero-scroll-text" textLength="254" lengthAdjust="spacing">Explore more · Explore more · Explore more ·</textPath>
          </text>
        </svg>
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
