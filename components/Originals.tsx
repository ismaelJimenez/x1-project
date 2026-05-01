import Image from "next/image";
import { originals } from "@/lib/data/originals";

export default function Originals() {
  return (
    <section className="pt-0 pb-16 px-6 md:px-10 bg-[#f0ece4]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-[clamp(28px,4vw,48px)] font-bold tracking-[-0.03em] text-[#1a1a1a] mb-3">
            Made with Magnific
          </h2>
          <p className="text-[15px] text-[#1a1a1a]/60">
            Original productions made by talented creatives around the world.
          </p>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
          {originals.map((item) => (
            <div key={item.title} className="shrink-0 w-[280px] md:w-[340px] snap-start">
              {/* Thumbnail */}
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                {item.imageUrl ? (
                  <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
                ) : (
                  <div className="w-full h-full" style={{ background: item.gradient! }} />
                )}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-full py-1 px-3 text-[11px] font-medium text-white/90">
                  <span className="w-1.5 h-1.5 bg-gradient-to-br from-[#f38334] to-[#da2e7d] rounded-full" />
                  Magnific Originals
                </div>
              </div>

              {/* Info */}
              <h3 className="text-[17px] font-bold text-[#1a1a1a] mb-1.5">{item.title}</h3>
              <p className="text-[13px] text-[#1a1a1a]/60 mb-3 line-clamp-2">{item.description}</p>
              <a href="#" className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#1a1a1a] no-underline hover:opacity-70 transition-opacity">
                <span className="w-7 h-7 rounded-full border border-[#1a1a1a]/20 flex items-center justify-center">
                  <svg viewBox="0 0 8 8" width="8" height="8"><path d="M2 1l5 3-5 3V1z" fill="currentColor" /></svg>
                </span>
                Watch the video
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
