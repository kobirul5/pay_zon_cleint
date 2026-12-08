"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  FileText,
  Split,
  TrendingUp,
  User,
  Wallet,
} from "lucide-react";
import { reveal } from "./animation";
import ButtonLink from "./ButtonLink";
import Eyebrow from "./Eyebrow";

type UseCaseKey = "personal" | "business";

const useCases: Record<
  UseCaseKey,
  {
    badge: string;
    title: string;
    description: string;
    ctaLabel: string;
    highlights: string[];
    previewTitle: string;
    previewSubtitle: string;
    previewAmount: string;
    previewTag: string;
    rows: { label: string; meta: string; value: string; positive?: boolean }[];
  }
> = {
  personal: {
    badge: "Personal Wallet",
    title: "Built for everyday spending, saving, and shared moments.",
    description:
      "Send money to friends in seconds, split group bills without awkward follow-ups, and keep recurring utilities organized in one calm space.",
    ctaLabel: "Open a personal wallet",
    highlights: [
      "Zero-fee instant transfers between Payzon users",
      "One-tap bill splitting for rent, dinners, and trips",
      "Smart due-date reminders for recurring subscriptions",
      "Real-time spending categories with instant alerts",
    ],
    previewTitle: "Weekend Trip Split",
    previewSubtitle: "4 friends · Auto-settled",
    previewAmount: "$420.00",
    previewTag: "All paid",
    rows: [
      { label: "Maya Chen", meta: "Settled · 2m ago", value: "+$105.00", positive: true },
      { label: "Alex Rivera", meta: "Settled · 14m ago", value: "+$105.00", positive: true },
      { label: "Electric & Fiber", meta: "Auto-pay scheduled", value: "−$84.20" },
    ],
  },
  business: {
    badge: "Small Business",
    title: "Get paid faster and stay on top of every vendor payout.",
    description:
      "Accept client payments with clean payment links, track cleared balances in real time, and export tidy monthly summaries without accounting headaches.",
    ctaLabel: "Start with Payzon Business",
    highlights: [
      "Shareable payment links for client invoices",
      "Same-day bank settlements with clear fee breakdowns",
      "Dedicated vendor & contractor payout tracking",
      "Downloadable CSV & PDF statements anytime",
    ],
    previewTitle: "Studio North Payouts",
    previewSubtitle: "Cleared this week · 6 invoices",
    previewAmount: "$12,480.00",
    previewTag: "+18% vs last wk",
    rows: [
      { label: "Acme Brand Retainer", meta: "Invoice #1042 · Cleared", value: "+$4,200.00", positive: true },
      { label: "Lumen Design Sprint", meta: "Invoice #1041 · Cleared", value: "+$2,850.00", positive: true },
      { label: "Cloud Hosting Bill", meta: "Recurring vendor", value: "−$189.00" },
    ],
  },
};

export default function UseCasesSection() {
  const [activeTab, setActiveTab] = useState<UseCaseKey>("personal");
  const current = useCases[activeTab];

  return (
    <section
      className="bg-[#f7f8fa] py-[100px] max-[620px]:py-[72px]"
      id="solutions"
    >
      <div className="mx-auto w-[min(1240px,calc(100%-64px))] max-[850px]:w-[calc(100%-44px)] max-[620px]:w-[calc(100%-40px)]">
        <motion.div
          className="mb-10 flex items-end justify-between gap-8 max-[850px]:flex-col max-[850px]:items-start max-[850px]:gap-6"
          {...reveal}
        >
          <div>
            <Eyebrow>BUILT FOR EVERYONE</Eyebrow>
            <h2 className="my-[18px] mb-0 text-[clamp(36px,4vw,53px)] leading-[1.13] tracking-[-2.3px] font-[630] max-[620px]:text-[37px] max-[620px]:tracking-[-1.8px]">
              One wallet for life
              <br />
              and <em className="not-italic text-[#087ef5]">business.</em>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Payzon solutions"
            className="inline-flex rounded-full border border-[#e2e8f0] bg-white p-1.5 shadow-[0_6px_20px_rgba(17,28,45,0.04)]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "personal"}
              onClick={() => setActiveTab("personal")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-200 max-[620px]:px-4 ${
                activeTab === "personal"
                  ? "bg-[#087ef5] text-white shadow-[0_6px_16px_rgba(8,126,245,0.28)]"
                  : "text-[#586575] hover:text-[#111c2d]"
              }`}
            >
              <User className="size-3.5" />
              Personal
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "business"}
              onClick={() => setActiveTab("business")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-200 max-[620px]:px-4 ${
                activeTab === "business"
                  ? "bg-[#087ef5] text-white shadow-[0_6px_16px_rgba(8,126,245,0.28)]"
                  : "text-[#586575] hover:text-[#111c2d]"
              }`}
            >
              <Briefcase className="size-3.5" />
              Small Business
            </button>
          </div>
        </motion.div>

        <div className="overflow-hidden rounded-[28px] border border-[#e9edf1] bg-white p-10 shadow-[0_10px_36px_rgba(17,28,45,0.03)] max-[850px]:p-7 max-[620px]:rounded-[22px] max-[620px]:p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="grid grid-cols-[1.05fr_0.95fr] items-center gap-12 max-[850px]:grid-cols-1 max-[850px]:gap-8"
            >
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#edf6ff] px-3.5 py-1.5 text-[11px] font-semibold text-[#087ef5]">
                  {activeTab === "personal" ? (
                    <Split className="size-3.5" />
                  ) : (
                    <FileText className="size-3.5" />
                  )}
                  {current.badge}
                </span>

                <h3 className="mt-5 mb-3 text-[clamp(24px,2.4vw,32px)] leading-[1.2] font-semibold tracking-[-0.8px] text-[#111c2d]">
                  {current.title}
                </h3>

                <p className="m-0 max-w-[490px] text-sm leading-[1.75] text-[#667487] max-[620px]:text-xs">
                  {current.description}
                </p>

                <ul className="mt-6 mb-0 grid list-none gap-3 p-0">
                  {current.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-[13px] font-medium text-[#293748] max-[620px]:text-xs"
                    >
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#edf6ff] text-[#087ef5]">
                        <Check className="size-3.5 stroke-[2.5]" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 inline-flex">
                  <ButtonLink href="#get-started">
                    {current.ctaLabel} <ArrowUpRight size={18} />
                  </ButtonLink>
                </div>
              </div>

              <div className="rounded-[22px] border border-[#d8eaff] bg-[linear-gradient(155deg,#edf6ff_0%,#f7fbff_100%)] p-6 max-[620px]:p-4">
                <div className="flex items-start justify-between gap-4 border-b border-[#d8eaff] pb-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#087ef5]">
                      {activeTab === "personal" ? (
                        <Wallet className="size-3.5" />
                      ) : (
                        <TrendingUp className="size-3.5" />
                      )}
                      {current.previewTitle}
                    </div>
                    <p className="mt-1 mb-0 text-[11px] text-[#667487]">
                      {current.previewSubtitle}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-[#1c9d63] shadow-[0_2px_8px_rgba(17,28,45,0.05)]">
                    {current.previewTag}
                  </span>
                </div>

                <div className="my-5">
                  <span className="text-[11px] font-medium text-[#667487]">
                    {activeTab === "personal" ? "Group total" : "Settled volume"}
                  </span>
                  <div className="mt-1 text-[34px] leading-none font-semibold tracking-[-1.2px] text-[#111c2d] max-[620px]:text-[28px]">
                    {current.previewAmount}
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  {current.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#e6effa] bg-white px-4 py-3 shadow-[0_4px_14px_rgba(17,28,45,0.03)]"
                    >
                      <div>
                        <div className="text-[12.5px] font-semibold text-[#111c2d]">
                          {row.label}
                        </div>
                        <div className="mt-0.5 text-[10.5px] text-[#788594]">
                          {row.meta}
                        </div>
                      </div>
                      <span
                        className={`text-[12.5px] font-semibold ${
                          row.positive ? "text-[#1c9d63]" : "text-[#111c2d]"
                        }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
