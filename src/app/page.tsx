import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#2b1810]">
      <Navbar />
      <main id="hero" className="flex-1" aria-label="PayZen home" />
      <Footer />
    </div>
  );
}
