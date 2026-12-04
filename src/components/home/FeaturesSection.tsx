"use client";

import { motion } from "motion/react";
import { reveal } from "./animation";
import Eyebrow from "./Eyebrow";
import FeatureItem, { type FeatureItemData } from "./FeatureItem";

const features: FeatureItemData[] = [
  { number: "01", title: "Send & receive money", description: "Move money in moments. Send to friends or get paid with a few taps, with clear updates along the way.", screen: "balance" },
  { number: "02", title: "Bill payments", description: "Pay utilities and subscriptions from one place. Schedule payments and stay ahead of every due date.", screen: "bills", reverse: true, note: "Bill paid" },
  { number: "03", title: "Transaction tracking", description: "See every payment as it happens. Search your activity and get a clearer picture of your spending.", screen: "activity", note: "Looking good" },
];

export default function FeaturesSection() {
  return (
    <section className="bg-[#f7f8fa] py-[100px] pb-[94px] max-[620px]:py-[75px] max-[620px]:pb-[68px]" id="features">
      <div className="mx-auto w-[min(1240px,calc(100%-64px))] max-[850px]:w-[calc(100%-44px)] max-[620px]:w-[calc(100%-40px)]">
        <motion.div className="mb-10 flex items-end justify-between gap-[50px] max-[620px]:mb-6 max-[620px]:block" {...reveal}>
          <div>
            <Eyebrow>THE EVERYDAY, SIMPLIFIED</Eyebrow>
            <h2 className="my-[18px] mb-0 text-[clamp(36px,4vw,53px)] leading-[1.13] tracking-[-2.3px] font-[630] max-[620px]:text-[37px] max-[620px]:tracking-[-1.8px]">Everything you need<br />to manage <em className="not-italic text-[#087ef5]">payments.</em></h2>
          </div>
          <p className="mb-2 max-w-[410px] text-sm leading-[1.75] text-[#667487] max-[620px]:mt-[15px] max-[620px]:text-xs">From the first tap to the final receipt, Payzon keeps your money moving simply and clearly.</p>
        </motion.div>
        <div className="flex flex-col gap-7 max-[620px]:gap-[42px]">
          {features.map((feature) => <FeatureItem key={feature.number} {...feature} />)}
        </div>
      </div>
    </section>
  );
}
