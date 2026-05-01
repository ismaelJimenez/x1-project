import Image from "next/image";

const tools = [
  "Image Generator", "Video Generator", "Image Upscaler", "Voice Cloning",
  "Background Remover", "Image to 3D", "Sound Effects", "Sketch to Image",
];

export default function BentoGrid() {
  return (
    <section className="pt-0 pb-16 px-6 md:px-10 bg-[#f0ece4]">
      <div className="max-w-[1200px] mx-auto">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row gap-5 mb-5">
          {/* Title + Tools card */}
          <div className="flex-1">
            <h2 className="text-[clamp(28px,4vw,48px)] font-bold tracking-[-0.03em] text-[#1a1a1a] mb-2">
              Start simple.<br />Scale when you&apos;re ready
            </h2>
            <p className="text-[15px] text-[#1a1a1a]/60 mb-6">
              From a single tool to a complete workflow, at your own pace.
            </p>

            <div className="bg-white rounded-2xl p-6 md:p-8">
              <h3 className="text-[20px] font-bold text-[#1a1a1a] mb-2">Every tool, ready to go</h3>
              <p className="text-[14px] text-[#1a1a1a]/60 mb-5">
                Image, video, audio, 3D — thirty tools, no setup. Open what you need, make what you want.
              </p>
              <div className="flex gap-2 mb-4">
                {["ALL", "IMAGE", "VIDEO"].map((filter, i) => (
                  <button
                    key={filter}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold border-none cursor-pointer transition-colors ${
                      i === 0 ? "bg-[#1a1a1a] text-white" : "bg-[#1a1a1a]/5 text-[#1a1a1a]/60 hover:bg-[#1a1a1a]/10"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span key={tool} className="bg-[#f5f3ef] text-[#1a1a1a]/70 text-[13px] font-medium py-2 px-3.5 rounded-full">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Dark card - Canvas */}
          <div className="flex-1 bg-[#1a1a1a] rounded-2xl p-6 md:p-8 flex flex-col">
            <h3 className="text-[20px] font-bold text-white mb-2">
              Your entire creative process on one node-based canvas
            </h3>
            <p className="text-[14px] text-white/50 mb-4">
              All your tools. All your workflows. One infinite, node-based canvas. Branch ideas, compare versions, work with your team, all in Spaces.
            </p>
            <div className="flex-1 relative min-h-[200px] rounded-xl overflow-hidden mt-auto">
              <Image src="/images/products/card-yourentire-2x.webp" alt="Node-based canvas" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#1a1a1a] rounded-2xl p-6 flex flex-col">
            <h3 className="text-[18px] font-bold text-white mb-2">One place, whole team</h3>
            <p className="text-[13px] text-white/50 mb-4">
              Organize brand assets, generated content, and workflows with Projects. Your team works together, your work stays together.
            </p>
            <div className="relative aspect-video rounded-xl overflow-hidden mt-auto">
              <Image src="/images/products/card-oneplace-2x.webp" alt="Team collaboration" fill className="object-cover" />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 flex flex-col">
            <h3 className="text-[18px] font-bold text-[#1a1a1a] mb-2">Workflow in one click</h3>
            <p className="text-[13px] text-[#1a1a1a]/60 mb-4">
              Save any complex on-brand workflow as an App. The next person runs it in one click.
            </p>
            <div className="relative aspect-video rounded-xl overflow-hidden mt-auto">
              <Image src="/images/products/card-workflow-2x.webp" alt="Workflow app" fill className="object-cover" />
            </div>
          </div>

          <div className="bg-[#1a1a1a] rounded-2xl p-6 flex flex-col">
            <h3 className="text-[18px] font-bold text-white mb-2">Build with the models, assets, and workflows that power Magnific</h3>
            <p className="text-[13px] text-white/50 mb-4">
              Everything is available via one API. Pay-as-you-go. No commitments, no lock-in.
            </p>
            <div className="relative aspect-video rounded-xl overflow-hidden mt-auto">
              <Image src="/images/products/start-2x.webp" alt="API" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
