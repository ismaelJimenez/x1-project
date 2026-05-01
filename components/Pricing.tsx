"use client";

import { useState } from "react";
import { plans } from "@/lib/data/pricing";

export default function Pricing() {
  const [segment, setSegment] = useState<"individual" | "teams">("individual");
  const [annual, setAnnual] = useState(true);

  return (
    <section className="py-16 md:py-24 px-6 md:px-10 bg-[#f0ece4]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-[clamp(28px,4vw,48px)] font-bold tracking-[-0.03em] text-[#1a1a1a]">
            Plans that cover your needs
          </h2>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
          <div className="flex bg-[#1a1a1a]/5 rounded-full p-1">
            <button
              onClick={() => setSegment("individual")}
              className={`px-5 py-2 rounded-full text-[13px] font-semibold border-none cursor-pointer transition-all font-[inherit] ${
                segment === "individual" ? "bg-[#1a1a1a] text-white" : "bg-transparent text-[#1a1a1a]/60"
              }`}
            >
              Individual
            </button>
            <button
              onClick={() => setSegment("teams")}
              className={`px-5 py-2 rounded-full text-[13px] font-semibold border-none cursor-pointer transition-all font-[inherit] flex items-center gap-1.5 ${
                segment === "teams" ? "bg-[#1a1a1a] text-white" : "bg-transparent text-[#1a1a1a]/60"
              }`}
            >
              Teams <span className="text-[10px] bg-[#6b54c6] text-white px-1.5 py-0.5 rounded-full font-bold">NEW</span>
            </button>
          </div>

          <div className="flex items-center gap-3 text-[13px]">
            <span className={annual ? "text-[#1a1a1a]/40" : "text-[#1a1a1a] font-medium"}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`w-10 h-5 rounded-full border-none cursor-pointer relative transition-colors ${
                annual ? "bg-[#1a1a1a]" : "bg-[#1a1a1a]/20"
              }`}
              role="switch"
              aria-checked={annual}
            >
              <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${annual ? "left-[22px]" : "left-0.5"}`} />
            </button>
            <span className={annual ? "text-[#1a1a1a] font-medium" : "text-[#1a1a1a]/40"}>Annual</span>
            <span className="text-[11px] font-semibold text-[#6b54c6] bg-[#6b54c6]/10 px-2.5 py-1 rounded-full">
              Save 25% with annual
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 md:p-8 relative ${
                plan.variant === "best"
                  ? "bg-gradient-to-b from-[#6b54c6]/20 to-transparent border-2 border-[#6b54c6]/40"
                  : plan.variant === "expert"
                  ? "bg-white border border-[#1a1a1a]/10"
                  : "bg-white border border-[#1a1a1a]/10"
              }`}
            >
              {plan.badge && (
                <div className={`absolute -top-3 left-6 px-3 py-1 rounded-full text-[11px] font-bold ${
                  plan.variant === "best" ? "bg-[#6b54c6] text-white" : "bg-[#1a1a1a] text-white"
                }`}>
                  {plan.badge}
                </div>
              )}

              <div className="text-[13px] font-semibold text-[#1a1a1a]/60 mb-1">{plan.name}</div>
              <p className="text-[13px] text-[#1a1a1a]/40 mb-4">{plan.description}</p>

              <div className="text-[14px] text-[#1a1a1a]/30 line-through mb-1">{plan.currency}{plan.priceOld}</div>
              <div className="flex items-baseline gap-0.5 mb-1">
                <span className="text-[14px] text-[#1a1a1a]/60">{plan.currency}</span>
                <span className="text-[40px] font-bold text-[#1a1a1a] tracking-[-0.03em]">{plan.price}</span>
                <span className="text-[14px] text-[#1a1a1a]/40">{plan.period}</span>
              </div>
              <div className="text-[12px] text-[#1a1a1a]/40 mb-5">{plan.billedNote}</div>

              <a
                href="#"
                className={`block text-center py-3 rounded-full text-[14px] font-semibold no-underline mb-4 transition-colors ${
                  plan.variant === "best"
                    ? "bg-[#6b54c6] text-white hover:bg-[#5a45b0]"
                    : "bg-[#1a1a1a] text-white hover:bg-[#333]"
                }`}
              >
                {plan.ctaLabel}
              </a>

              <div className="text-[13px] font-semibold text-[#1a1a1a] mb-0.5">{plan.credits}</div>
              <div className="text-[12px] text-[#1a1a1a]/40 mb-4">
                {plan.creditsNote.includes("UNLIMITED") ? (
                  <><span className="text-[#6b54c6] font-bold">UNLIMITED</span> {plan.creditsNote.replace("UNLIMITED ", "")}</>
                ) : plan.creditsNote}
              </div>

              <hr className="border-[#1a1a1a]/10 mb-4" />

              <div className="space-y-2.5">
                {plan.features.map((feat) => (
                  <div key={feat} className="flex items-start gap-2 text-[13px] text-[#1a1a1a]/70">
                    <span className="text-green-600 shrink-0 mt-0.5">✓</span>
                    <span>
                      {feat}
                      {feat.startsWith("Seedance") && (
                        <small className="text-[#6b54c6] font-bold ml-1">NOW AVAILABLE</small>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[13px] text-[#1a1a1a]/40 mt-6">
          Prices exclude VAT and local taxes
        </p>
      </div>
    </section>
  );
}
