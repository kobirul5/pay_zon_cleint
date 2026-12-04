export default function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`inline-flex items-center gap-[9px] text-[10px] font-bold tracking-[1.6px] ${light ? "text-[#d9edff]" : "text-[#6a7c91]"}`}><span className={`size-[7px] rounded-full ${light ? "bg-[#b7e0ff] shadow-[0_0_0_4px_#ffffff1c]" : "bg-[#087ef5] shadow-[0_0_0_4px_#087ef515]"}`} />{children}</span>;
}
