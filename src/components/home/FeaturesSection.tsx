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
  return <section className="features" id="features"><div className="section-wrap"><motion.div className="features-heading" {...reveal}><div><Eyebrow>THE EVERYDAY, SIMPLIFIED</Eyebrow><h2>Everything you need<br />to manage <em>payments.</em></h2></div><p>From the first tap to the final receipt, Payzon keeps your money moving simply and clearly.</p></motion.div><div className="feature-list">{features.map((feature) => <FeatureItem key={feature.number} {...feature} />)}</div></div></section>;
}
