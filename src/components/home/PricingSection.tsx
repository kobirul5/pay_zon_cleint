"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { reveal } from "./animation";
import Eyebrow from "./Eyebrow";

type BillingCycle = "monthly" | "yearly";

const plans = [
  {
    name: "Personal",
    subtitle: "Everything you need for everyday spending and instant splits.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    popular: false,
    cta: "Start for free",
    href: "#get-started",
    features: [
      "Free peer-to-peer wallet transfers",
      "Bill reminders & scheduled payments",
      "Virtual Payzon debit card",
      "Real-time spending activity feed",
    ],
  },
  {
    name: "Payzon Plus",
    subtitle: "Extra control, smart budgets, and priority transfers for power users.",
    monthlyPrice: 9,
    yearlyPrice: 7,
    popular: true,
    cta: "Choose Payzon Plus",
    href: "/coming-soon",
    features: [
      "Everything in Personal",
      "Unlimited automated bill rules",
      "Custom spending pots & savings goals",
      "Priority same-day bank withdrawals",
      "24/7 priority human support",
    ],
  },
  {
    name: "Business",
    subtitle: "Clean invoicing, client payouts, and team tracking in one place.",
    monthlyPrice: 24,
    yearlyPrice: 19,
    popular: false,
    cta: "Get Business",
    href: "/coming-soon",
    features: [
      "Everything in Payzon Plus",
      "Branded client payment links & invoices",
      "Up to 5 team member permissions",
      "One-click CSV & PDF tax exports",
    ],
  },
];

export default function PricingSection() {
  const [billing, setBilling] = useState<BillingCycle>("yearly");

  return (
    <section
      className="bg-white py-[100px] max-[620px]:py-[72px]"
      id="pricing"
    >
      <div className="mx-auto w-[min(1240px,calc(100%-64px))] max-[850px]:w-[calc(100%-44px)] max-[620px]:w-[calc(100%-40px)]">
        <motion.div
          className="mb-12 flex items-end justify-between gap-8 max-[850px]:mb-9 max-[850px]:flex-col max-[850px]:items-start max-[850px]:gap-6"
          {...reveal}
        >
          <div>
            <Eyebrow>TRANSPARENT PRICING</Eyebrow>
            <h2 className="my-[18px] mb-0 text-[clamp(36px,4vw,53px)] leading-[1.13] tracking-[-2.3px] font-[630] max-[620px]:text-[37px] max-[620px]:tracking-[-1.8px]">
              Simple plans with
              <br />
              zero <em className="not-italic text-[#087ef5]">surprises.</em>
            </h2>
          </div>

          <div className="flex items-center gap-3 rounded-full border border-[#e2e8f0] bg-[#f7f8fa] p-1.5">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                billing === "monthly"
                  ? "bg-white text-[#111c2d] shadow-[0_4px_12px_rgba(17,28,45,0.06)]"
                  : "text-[#667487] hover:text-[#111c2d]"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                billing === "yearly"
                  ? "bg-white text-[#111c2d] shadow-[0_4px_12px_rgba(17,28,45,0.06)]"
                  : "text-[#667487] hover:text-[#111c2d]"
              }`}
            >
              Yearly
              <span className="rounded-full bg-[#edf6ff] px-2 py-0.5 text-[10px] font-bold text-[#087ef5]">
                Save 20%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-3 items-stretch gap-6 max-[850px]:grid-cols-1 max-[850px]:gap-5">
          {plans.map((plan, index) => {
            const price =
              billing === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;

            return (
              <motion.article
                key={plan.name}
                {...reveal}
                transition={{ ...reveal.transition, delay: index * 0.08 }}
                className={`relative flex flex-col justify-between rounded-[24px] border p-8 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 max-[620px]:rounded-[20px] max-[620px]:p-6 ${
                  plan.popular
                    ? "border-[#087ef5] bg-[#f7fbff] shadow-[0_18px_42px_rgba(8,126,245,0.12)]"
                    : "border-[#e9edf1] bg-[#f8f8f8] hover:shadow-[0_12px_30px_rgba(17,28,45,0.05)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="m-0 text-[20px] font-semibold tracking-[-0.4px] text-[#111c2d]">
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <span className="rounded-full bg-[#087ef5] px-3 py-1 text-[10px] font-semibold tracking-[0.3px] text-white">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 mb-0 min-h-[42px] text-[12.5px] leading-[1.6] text-[#667487]">
                    {plan.subtitle}
                  </p>

                  <div className="my-6 flex items-baseline gap-1.5 border-y border-[#e6ebf1] py-5">
                    <span className="text-[42px] leading-none font-semibold tracking-[-1.8px] text-[#111c2d]">
                      ${price}
                    </span>
                    <span className="text-xs font-medium text-[#667487]">
                      {price === 0
                        ? "/ forever"
                        : billing === "yearly"
                          ? "/ month, billed yearly"
                          : "/ month"}
                    </span>
                  </div>

                  <ul className="m-0 grid list-none gap-3 p-0">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13px] leading-[1.45] text-[#39495d]"
                      >
                        <span
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                            plan.popular
                              ? "bg-[#087ef5] text-white"
                              : "bg-[#edf6ff] text-[#087ef5]"
                          }`}
                        >
                          <Check className="size-3 stroke-[2.5]" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={plan.href}
                  className={`mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 text-[13px] font-semibold transition-[transform,box-shadow,background] duration-200 hover:-translate-y-0.5 ${
                    plan.popular
                      ? "bg-[#087ef5] text-white shadow-[0_9px_24px_rgba(8,126,245,0.25)] hover:bg-[#0567ca]"
                      : "border border-[#d8eaff] bg-white text-[#087ef5] hover:border-[#087ef5]"
                  }`}
                >
                  {plan.cta}
                  <ArrowUpRight className="size-4" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
