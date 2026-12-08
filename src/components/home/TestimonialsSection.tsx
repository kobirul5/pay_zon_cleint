"use client";

import { motion } from "motion/react";
import { ShieldCheck, Star, Users, Zap, Activity } from "lucide-react";
import { reveal } from "./animation";
import Eyebrow from "./Eyebrow";

const stats = [
  { label: "Active wallets", value: "250K+", Icon: Users },
  { label: "Avg. transfer time", value: "< 3 sec", Icon: Zap },
  { label: "Platform uptime", value: "99.98%", Icon: Activity },
  { label: "User satisfaction", value: "4.9 / 5", Icon: Star },
];

const testimonials = [
  {
    quote:
      "Splitting dinner, paying rent, and checking my weekly spending used to take three different apps. With Payzon, everything happens in seconds and actually makes sense.",
    name: "Nadia Rahman",
    role: "Product Designer",
    tag: "Personal Wallet",
    initials: "NR",
  },
  {
    quote:
      "I invoice five to eight clients every week for my studio. Receiving payments and tracking what has cleared without hidden transfer fees has saved us hours every month.",
    name: "Tariq Hasan",
    role: "Founder, Studio North",
    tag: "Small Business",
    initials: "TH",
  },
  {
    quote:
      "The bill reminders alone are worth it. I schedule my utilities once, get instant receipts, and never worry about missing a due date while traveling.",
    name: "Elena Morales",
    role: "Operations Lead",
    tag: "Everyday Bills",
    initials: "EM",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      className="bg-[#f7f8fa] py-[100px] max-[620px]:py-[72px]"
      id="testimonials"
    >
      <div className="mx-auto w-[min(1240px,calc(100%-64px))] max-[850px]:w-[calc(100%-44px)] max-[620px]:w-[calc(100%-40px)]">
        <motion.div
          className="mb-12 flex items-end justify-between gap-[50px] max-[850px]:mb-9 max-[620px]:mb-8 max-[620px]:block"
          {...reveal}
        >
          <div>
            <Eyebrow>TRUSTED EVERY DAY</Eyebrow>
            <h2 className="my-[18px] mb-0 text-[clamp(36px,4vw,53px)] leading-[1.13] tracking-[-2.3px] font-[630] max-[620px]:text-[37px] max-[620px]:tracking-[-1.8px]">
              Loved by people who
              <br />
              move money <em className="not-italic text-[#087ef5]">smarter.</em>
            </h2>
          </div>
          <p className="mb-2 max-w-[410px] text-sm leading-[1.75] text-[#667487] max-[620px]:mt-[15px] max-[620px]:text-xs">
            From daily coffee runs to client invoices, thousands rely on Payzon
            for calm, predictable payments.
          </p>
        </motion.div>

        <div className="mb-8 grid grid-cols-4 gap-4 max-[850px]:grid-cols-2 max-[620px]:mb-6 max-[620px]:gap-3">
          {stats.map(({ label, value, Icon }, index) => (
            <motion.div
              key={label}
              {...reveal}
              transition={{ ...reveal.transition, delay: index * 0.06 }}
              className="flex items-center gap-3.5 rounded-[18px] border border-[#e9edf1] bg-white px-5 py-4 max-[620px]:px-4 max-[620px]:py-3.5"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#edf6ff] text-[#087ef5] max-[620px]:size-9">
                <Icon className="size-[18px] max-[620px]:size-4" />
              </span>
              <div>
                <div className="text-[20px] leading-tight font-semibold tracking-[-0.5px] text-[#111c2d] max-[620px]:text-[17px]">
                  {value}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-[#667487]">
                  {label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6 max-[850px]:grid-cols-1 max-[850px]:gap-4">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              {...reveal}
              transition={{ ...reveal.transition, delay: index * 0.1 }}
              className="flex flex-col justify-between rounded-[22px] border border-[#e9edf1] bg-white p-7 shadow-[0_8px_28px_rgba(17,28,45,0.03)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(8,126,245,0.08)] max-[620px]:rounded-[18px] max-[620px]:p-6"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1 text-[#087ef5]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="size-3.5 fill-[#087ef5] text-[#087ef5]"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-semibold tracking-[0.2px] text-[#087ef5]">
                    <ShieldCheck className="size-3" />
                    {item.tag}
                  </span>
                </div>

                <p className="m-0 text-[13.5px] leading-[1.75] text-[#39495d] max-[620px]:text-[13px]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3.5 border-t border-[#f0f3f7] pt-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e8f3ff] text-xs font-bold text-[#087ef5]">
                  {item.initials}
                </span>
                <div>
                  <div className="text-[13px] font-semibold text-[#111c2d]">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-[#667487]">{item.role}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
