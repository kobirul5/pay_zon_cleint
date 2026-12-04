import type { LucideIcon } from "lucide-react";

export default function SecurityFeatureCard({ title, description, Icon }: { title: string; description: string; Icon: LucideIcon }) {
  return <article className="max-w-[310px] max-[620px]:grid max-[620px]:max-w-none max-[620px]:grid-cols-[46px_1fr] max-[620px]:gap-x-[14px]"><span className="mb-[22px] grid size-[54px] place-items-center rounded-full bg-[#e8f3ff] text-[#087ef5] max-[620px]:row-span-2 max-[620px]:mb-0 max-[620px]:size-11"><Icon className="size-[22px] max-[620px]:size-[19px]" /></span><h3 className="mb-[9px] text-base tracking-[-.3px] max-[620px]:mt-px max-[620px]:mb-[5px] max-[620px]:self-end max-[620px]:text-sm">{title}</h3><p className="m-0 text-xs leading-[1.65] text-[#667487] max-[620px]:text-[11px]">{description}</p></article>;
}
