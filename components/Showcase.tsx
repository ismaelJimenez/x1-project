import Image from "next/image";
import { showcaseCards } from "@/lib/data/showcase";

export default function Showcase() {
  return (
    <section className="pt-0 pb-16 px-6 md:px-10 bg-[#f0ece4]">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-10">
          <h2 className="text-[clamp(28px,4vw,48px)] font-bold tracking-[-0.03em] text-[#1a1a1a] max-w-[500px]">
            From product shot to viral phenomenon
          </h2>
          <div className="max-w-[400px]">
            <p className="text-[15px] text-[#1a1a1a]/60 mb-4">
              Global on-brand campaigns, product shots, and top-tier filmmaking. Everything a brand needs to show up at the highest level, in every format, every time.
            </p>
            <a href="#" className="inline-block text-[14px] font-semibold text-[#1a1a1a] border border-[#1a1a1a]/20 rounded-full py-2.5 px-5 no-underline hover:bg-[#1a1a1a] hover:text-white transition-colors">
              Start creating →
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {showcaseCards.filter(c => !c.wide).map((card) => (
            <div key={card.title} className="relative rounded-2xl overflow-hidden aspect-[3/4] group cursor-pointer">
              <Image src={card.imageUrl} alt={card.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-[20px] font-bold text-white mb-1">{card.title}</h3>
                <p className="text-[13px] text-white/70">{card.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Wide card */}
        {showcaseCards.filter(c => c.wide).map((card) => (
          <div key={card.title} className="relative rounded-2xl overflow-hidden aspect-[3/1] mt-4 group cursor-pointer">
            <Image src={card.imageUrl} alt={card.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-[20px] font-bold text-white mb-1">{card.title}</h3>
              <p className="text-[13px] text-white/70">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
