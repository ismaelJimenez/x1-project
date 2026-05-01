export default function TeamPlans() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-10 bg-[#111]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-[clamp(28px,4vw,48px)] font-bold tracking-[-0.03em] text-white">
            Team plans built for creative work at scale
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">
            <h3 className="text-[clamp(20px,3vw,24px)] font-bold text-white mb-3">Business</h3>
            <p className="text-[15px] text-white/50 leading-relaxed mb-6">
              For creative teams and agencies ready to move faster and produce more. Shared credits, collaborative workflows, and access to every AI model — without the complexity of enterprise procurement.
            </p>
            <a href="#" className="inline-block text-[14px] font-semibold text-white border border-white/20 rounded-full py-2.5 px-6 no-underline hover:bg-white hover:text-[#111] transition-colors">
              Learn more
            </a>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">
            <h3 className="text-[clamp(20px,3vw,24px)] font-bold text-white mb-3">Enterprise</h3>
            <p className="text-[15px] text-white/50 leading-relaxed mb-6">
              For organizations where creative output is mission-critical. Full legal indemnification, enterprise-grade security, unlimited users, custom SSO, and a dedicated team from day one.
            </p>
            <a href="#" className="inline-block text-[14px] font-semibold text-white border border-white/20 rounded-full py-2.5 px-6 no-underline hover:bg-white hover:text-[#111] transition-colors">
              Talk to the team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
