import Image from "next/image";

const models = [
  { name: "GPT Image 2", videoUrl: "https://media.magnific.com/home/relaunch/media/ai-models/NanoBanana.webm", poster: "/images/products/GPT2.webp" },
];

export default function ModelsShowcase() {
  return (
    <section className="py-0 px-6 md:px-10 bg-[#f0ece4]">
      <div className="max-w-[1200px] mx-auto bg-[#1a1a1a] rounded-2xl overflow-hidden p-8 md:p-12">
        <div className="text-center mb-10">
          <h2 className="text-[clamp(28px,4vw,48px)] font-bold tracking-[-0.03em] text-white mb-3">
            With all the latest models
          </h2>
          <p className="text-[15px] text-white/50 max-w-[520px] mx-auto">
            Get access to the world&apos;s leading AI companies so you never have to choose between the best models and the easiest workflow.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Model cards scroll */}
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible w-full md:w-[200px] shrink-0 pb-2 md:pb-0">
            {["GPT Image 2", "Seedance 2.0", "Flux Pro", "Mystic V2", "Ideogram", "Recraft"].map((name, i) => (
              <div
                key={name}
                className={`shrink-0 rounded-xl p-3 min-w-[140px] md:min-w-0 cursor-pointer transition-all ${
                  i === 0 ? "bg-white/10 border border-white/20" : "bg-white/5 border border-transparent hover:border-white/10"
                }`}
              >
                <div className="w-full aspect-video rounded-lg bg-white/10 mb-2 overflow-hidden">
                  {i === 0 && (
                    <video autoPlay muted loop playsInline preload="none" className="w-full h-full object-cover" src={models[0].videoUrl}>
                      <Image src={models[0].poster} alt={name} fill className="object-cover" />
                    </video>
                  )}
                </div>
                <div className="text-[12px] font-medium text-white/80">{name}</div>
              </div>
            ))}
          </div>

          {/* Featured model image */}
          <div className="flex-1 rounded-xl overflow-hidden relative aspect-[16/10]">
            <Image
              src="/images/products/GPT2.webp"
              alt="AI model example"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
