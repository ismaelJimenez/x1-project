import Image from "next/image";
import { enterpriseFeatures } from "@/lib/data/enterprise";

export default function EnterpriseFeatures() {
  return (
    <section className="pt-0 pb-16 px-6 md:px-10 bg-[#111]">
      <div className="max-w-[1200px] mx-auto">
        {/* Large panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">
            <h3 className="text-[20px] font-bold text-white mb-2">All the AI tools in a single place</h3>
            <p className="text-[14px] text-white/50 mb-6">
              Access multiple top-performing generative models from a single platform. Choose models via the admin panel.
            </p>
            <div className="relative aspect-video rounded-xl overflow-hidden">
              <Image src="/images/showcase/ai-tools.webp" alt="AI tools panel" fill className="object-cover" />
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">
            <h3 className="text-[20px] font-bold text-white mb-2">Unlimited users, flexible credits</h3>
            <p className="text-[14px] text-white/50 mb-6">
              Scale freely with no seat limits. Pay based on how many credits you use — not how many people use them.
            </p>
            <div className="relative aspect-video rounded-xl overflow-hidden">
              <Image src="/images/enterprise/unlimited-users.webp" alt="Unlimited users" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="text-center mb-10">
          <h2 className="text-[clamp(24px,3vw,36px)] font-bold tracking-[-0.03em] text-white mb-2">
            Enterprise features built for scale
          </h2>
          <p className="text-[15px] text-white/50">
            Security, compliance, and admin control for teams of any size.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {enterpriseFeatures.map((f) => (
            <div key={f.title} className="bg-white/5 border border-white/10 rounded-xl p-6">
              <span className="text-2xl mb-3 block">{f.icon}</span>
              <h4 className="text-[16px] font-semibold text-white mb-1.5">{f.title}</h4>
              <p className="text-[13px] text-white/50">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
