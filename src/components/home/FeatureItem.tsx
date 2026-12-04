import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { reveal } from "./animation";
import WalletMockup, { type WalletScreen } from "./WalletMockup";

export type FeatureItemData = { number: string; title: string; description: string; screen: WalletScreen; reverse?: boolean; note?: string };

export default function FeatureItem({ number, title, description, screen, reverse = false, note }: FeatureItemData) {
  return (
    <motion.article className="grid min-h-[405px] grid-cols-2 items-center gap-[clamp(55px,10vw,138px)] max-[850px]:min-h-[360px] max-[850px]:gap-[35px] max-[620px]:flex max-[620px]:min-h-0 max-[620px]:flex-col max-[620px]:items-stretch max-[620px]:gap-[23px]" {...reveal}>
      <div className={`relative flex h-[363px] w-full max-w-[445px] items-center justify-center overflow-hidden rounded-[37px] bg-[radial-gradient(circle_at_76%_18%,#c5e5ff_0%,#96ceff_51%,#65b0ff_100%)] after:absolute after:-top-[135px] after:-right-[55px] after:size-[280px] after:rounded-full after:bg-[#dff1ff69] max-[850px]:h-[330px] max-[620px]:order-0 max-[620px]:h-[320px] max-[620px]:max-w-none max-[620px]:rounded-[28px] ${reverse ? "order-2 max-[620px]:order-0" : ""}`}>
        <WalletMockup screen={screen} />
        {note && (
          <div className={`absolute bottom-[61px] right-[-5px] z-[3] flex items-center gap-[9px] rounded-xl bg-white px-[14px] py-[11px] shadow-[0_12px_30px_#25446626] max-[620px]:right-0 max-[620px]:bottom-12 max-[620px]:px-[11px] max-[620px]:py-[9px] ${screen === "activity" ? "right-[-12px] bottom-[74px] max-[620px]:right-0" : ""}`}>
            <span className={`grid size-[29px] place-items-center rounded-[9px] bg-[#35b684] text-white ${screen === "activity" ? "bg-[#e8f3ff] text-[#087ef5]" : ""}`}>{screen === "activity" ? "↗" : "✓"}</span>
            <div className="flex flex-col gap-[3px]"><strong className="text-[10px]">{note}</strong><small className="text-[8px] text-[#788594]">{screen === "activity" ? "You’re on track this week" : "Electric Co. · just now"}</small></div>
          </div>
        )}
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
