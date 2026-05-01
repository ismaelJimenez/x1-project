import Image from "next/image";
import { testimonials } from "@/lib/data/testimonials";

export default function Testimonials() {
  return (
    <section className="pt-0 pb-16 md:pb-24 px-6 md:px-10 bg-[#111]">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div key={t.authorName} className="flex flex-col">
            <Image src={t.logo} alt={t.company} width={80} height={24} className="opacity-60 mb-6 h-5 w-auto" />
            <p className="text-[15px] text-white/70 leading-relaxed mb-6 flex-1">{t.quote}</p>
            <div>
              <div className="text-[14px] font-semibold text-white">{t.authorName}</div>
              <div className="text-[13px] text-white/40">{t.authorRole}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
