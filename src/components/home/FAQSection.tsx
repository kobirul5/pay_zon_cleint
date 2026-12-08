"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { reveal } from "./animation";
import ButtonLink from "./ButtonLink";
import Eyebrow from "./Eyebrow";

const faqs = [
  {
    question: "Is there a monthly fee to use Payzon?",
    answer:
      "No. Creating and keeping a personal Payzon wallet is completely free with zero monthly maintenance fees. Sending money to other Payzon users and paying supported bills carries no hidden charges.",
  },
  {
    question: "How fast do money transfers arrive?",
    answer:
      "Transfers between Payzon wallets settle in under a few seconds, day or night. Bank withdrawals typically clear the same business day depending on your connected financial institution.",
  },
  {
    question: "How does Payzon keep my money and data safe?",
    answer:
      "Every transaction is protected by bank-grade TLS and AES encryption, hardware-backed two-factor authentication, and real-time anomaly checks with licensed payment partners.",
  },
  {
    question: "Can small businesses use Payzon for client payments?",
    answer:
      "Yes. Freelancers and small teams can accept client payments, schedule recurring vendor bills, and export clear transaction histories right from one unified dashboard.",
  },
  {
    question: "What banks and cards can I connect?",
    answer:
      "You can link major checking accounts, debit cards, and supported credit cards during setup. Switch or add funding methods anytime from your wallet settings.",
  },
  {
    question: "Are there limits on sending or paying bills?",
    answer:
      "Standard verified accounts include generous daily and monthly transfer limits tailored for everyday spending, with higher custom thresholds available after quick identity verification.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="bg-white py-[100px] max-[620px]:py-[72px]"
      id="faq"
    >
      <div className="mx-auto grid w-[min(1240px,calc(100%-64px))] grid-cols-[0.88fr_1.12fr] items-start gap-16 max-[850px]:w-[calc(100%-44px)] max-[850px]:grid-cols-1 max-[850px]:gap-10 max-[620px]:w-[calc(100%-40px)]">
        <motion.div className="max-w-[440px]" {...reveal}>
          <Eyebrow>GOT QUESTIONS?</Eyebrow>
          <h2 className="my-[18px] mb-[15px] text-[clamp(36px,4vw,53px)] leading-[1.13] tracking-[-2.3px] font-[630] max-[620px]:text-[37px] max-[620px]:tracking-[-1.8px]">
            Answers made
            <br />
            <em className="not-italic text-[#087ef5]">simple.</em>
          </h2>
          <p className="text-sm leading-[1.75] text-[#667487] max-[620px]:text-xs">
            Everything you need to know about fees, transfer speed, and how
            Payzon protects every payment.
          </p>
          <div className="mt-6 inline-flex">
            <ButtonLink href="#get-started">
              Create free account <ArrowUpRight size={18} />
            </ButtonLink>
          </div>
        </motion.div>

        <motion.div className="flex flex-col gap-3.5" {...reveal}>
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-[18px] border transition-colors duration-200 ${
                  isOpen
                    ? "border-[#b7dcff] bg-[#f5faff]"
                    : "border-[#e9edf1] bg-[#f8f8f8] hover:border-[#d8eaff]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left max-[620px]:px-5 max-[620px]:py-4"
                >
                  <span className="text-[15px] leading-[1.4] font-semibold tracking-[-0.2px] text-[#111c2d] max-[620px]:text-[14px]">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-200 ${
                      isOpen
                        ? "bg-[#087ef5] text-white"
                        : "bg-[#edf6ff] text-[#087ef5]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="size-4" />
                    ) : (
                      <Plus className="size-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="m-0 px-6 pb-5 text-[13.5px] leading-[1.75] text-[#667487] max-[620px]:px-5 max-[620px]:pb-4 max-[620px]:text-[12.5px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
