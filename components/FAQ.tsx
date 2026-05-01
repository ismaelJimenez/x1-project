"use client";

import { useState } from "react";
import { faqs } from "@/lib/data/faq";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section aria-label="Frequently asked questions" className="pt-0 pb-16 px-6 md:px-10 bg-[#f0ece4]">
      <div className="max-w-[720px] mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-[clamp(28px,4vw,48px)] font-bold tracking-[-0.03em] text-[#1a1a1a]">
            Answers to your top questions
          </h2>
        </div>

        <div className="space-y-0">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#1a1a1a]/10">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-5 text-left bg-transparent border-none cursor-pointer font-[inherit] group"
                aria-expanded={openIndex === i}
              >
                <span className="text-[16px] font-semibold text-[#1a1a1a] pr-4">{faq.question}</span>
                <span className="text-[20px] text-[#1a1a1a]/40 shrink-0 transition-transform duration-200" style={{ transform: openIndex === i ? "rotate(45deg)" : "none" }}>
                  +
                </span>
              </button>
              {openIndex === i && (
                <div className="pb-5 pr-8">
                  <p className="text-[14px] text-[#1a1a1a]/60 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <a href="#" className="inline-block text-[14px] font-semibold text-[#1a1a1a] border border-[#1a1a1a]/20 rounded-full py-2.5 px-6 no-underline hover:bg-[#1a1a1a] hover:text-white transition-colors">
            Contact support
          </a>
        </div>
      </div>
    </section>
  );
}
