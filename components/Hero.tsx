import Image from "next/image";
import { featureItems, brandLogos } from "@/lib/data/hero";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] bg-[#080808] overflow-hidden flex flex-col">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-[center_20%] opacity-55"
        style={{ backgroundImage: "url('/images/hero/magnific-hero-01-2x.webp')" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,transparent_40%,rgba(0,0,0,0.5)_100%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-b from-transparent to-[#080808]" />

      {/* Content */}
      <div className="relative z-[2] flex-1 flex flex-col px-6 md:px-16 pt-14">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/[0.18] rounded-[20px] py-1.5 px-3.5 pl-2.5 text-white/90 text-[12.5px] font-medium mb-7 w-fit">
          <span className="w-1.5 h-1.5 bg-gradient-to-br from-[#f38334] to-[#da2e7d] rounded-full" />
          Ranked #1 AI creative platform &nbsp;·&nbsp; Read a16z report →
        </div>

        <div className="flex-1 flex flex-col lg:flex-row gap-0 items-start">
          <div className="max-w-[600px]">
            <h1 className="text-[clamp(32px,5vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white mb-6">
              The creative platform to direct your best work
            </h1>
            <p className="text-[17px] text-white/60 leading-relaxed mb-8 max-w-[460px]">
              Every AI model for video, image, and audio. Intelligent workflows for professional control and collaboration. On-brand production at any scale.
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <a href="#" className="bg-white text-[#111] text-[15px] font-semibold py-3 px-7 rounded-[24px] no-underline tracking-[-0.2px] hover:bg-white/90 transition-colors">
                Start creating
              </a>
              <a href="#" className="flex items-center gap-2 text-white/80 text-[14px] font-medium py-3 px-5 rounded-[24px] border border-white/20 no-underline hover:text-white hover:border-white/40 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                Why Magnific?
              </a>
            </div>
          </div>

          {/* Feature list */}
          <div className="hidden lg:block ml-auto mt-8">
            <div className="flex flex-col gap-0">
              {featureItems.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-3 py-2.5 px-4 rounded-lg text-[14px] transition-colors ${
                    item.active
                      ? "text-white bg-white/10"
                      : "text-white/50 hover:text-white/80"
                  }`}
                >
                  <svg className="w-3 h-3 opacity-60" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Brand logos bar */}
      <div className="relative z-[2] flex flex-wrap items-center justify-center gap-6 md:gap-10 px-6 py-8 border-t border-white/10">
        <span className="text-[12px] text-white/40 font-medium tracking-wide text-center w-full md:w-auto">
          Trusted by 1M+ subscribers – creatives, enterprises, agencies and studios
        </span>
        {brandLogos.map((logo) => (
          <Image
            key={logo.name}
            src={logo.src}
            alt={logo.name}
            width={80}
            height={24}
            className="opacity-50 hover:opacity-80 transition-opacity h-5 w-auto"
          />
        ))}
      </div>
    </section>
  );
}
