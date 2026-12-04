import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { reveal } from "./animation";

export type FeatureItemData = {
  number: string;
  title: string;
  description: string;
  screen: "balance" | "bills" | "activity";
  reverse?: boolean;
};

const paymentImages = {
  balance: { src: "/payments/2.png", alt: "Payzon wallet balance with quick payment actions" },
  bills: { src: "/payments/3.png", alt: "Payzon bill payment categories and quick pay screen" },
  activity: { src: "/payments/1.png", alt: "Payzon transaction history with recent payments" },
};

export default function FeatureItem({ number, title, description, screen, reverse = false }: FeatureItemData) {
  const image = paymentImages[screen];

  return (
    <motion.article className="grid min-h-[405px] grid-cols-2 items-center gap-[clamp(55px,10vw,138px)] max-[850px]:min-h-[360px] max-[850px]:gap-[35px] max-[620px]:flex max-[620px]:min-h-0 max-[620px]:flex-col max-[620px]:items-stretch max-[620px]:gap-[23px]" {...reveal}>
      <div className={`relative aspect-square w-full max-w-[445px] overflow-hidden rounded-[37px] bg-[#78baff] max-[620px]:order-0 max-[620px]:max-w-none max-[620px]:rounded-[28px] ${reverse ? "order-2 max-[620px]:order-0" : ""}`}>
        <Image src={image.src} alt={image.alt} width={505} height={508} sizes="(max-width: 620px) 100vw, (max-width: 850px) 45vw, 445px" className="size-full object-cover" />
      </div>
      <div className={`max-w-[490px] max-[620px]:order-0 max-[620px]:px-[3px] ${reverse ? "order-1 pl-[45px] max-[850px]:pl-0" : ""}`}>
        <span className="text-sm font-semibold text-[#087ef5]">/{number}</span>
        <h3 className="my-5 mb-[11px] text-[25px] tracking-[-.7px] max-[620px]:mt-3 max-[620px]:mb-2 max-[620px]:text-[22px]">{title}</h3>
        <p className="m-0 max-w-[430px] text-[13px] leading-[1.8] text-[#667487] max-[620px]:text-xs">{description}</p>
        <a href="#get-started" className="mt-[22px] inline-flex items-center gap-4 rounded-full border border-[#c6d0dc] px-5 py-3 text-xs font-semibold text-[#39495d] transition-all hover:border-[#087ef5] hover:text-[#087ef5] max-[620px]:mt-[15px]">Learn more <ArrowUpRight size={16} /></a>
      </div>
    </motion.article>
  );
}
