import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { reveal } from "./animation";
import WalletMockup, { type WalletScreen } from "./WalletMockup";

export type FeatureItemData = { number: string; title: string; description: string; screen: WalletScreen; reverse?: boolean; note?: string };

export default function FeatureItem({ number, title, description, screen, reverse = false, note }: FeatureItemData) {
  return <motion.article className={`feature-row ${reverse ? "feature-reverse" : ""}`} {...reveal}><div className="feature-visual"><WalletMockup screen={screen} />{note && <div className={`float-note ${screen === "activity" ? "spend-note" : "bill-note"}`}><span>{screen === "activity" ? "↗" : "✓"}</span><div><strong>{note}</strong><small>{screen === "activity" ? "You’re on track this week" : "Electric Co. · just now"}</small></div></div>}</div><div className="feature-copy"><span className="feature-number">/{number}</span><h3>{title}</h3><p>{description}</p><a href="#get-started" className="learn-link">Learn more <ArrowUpRight size={16} /></a></div></motion.article>;
}
