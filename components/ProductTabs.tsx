"use client";

import { useState } from "react";
import Image from "next/image";

const tabs = [
  { id: "creative-suite", label: "Creative Suite" },
  { id: "developer-api", label: "Developer API" },
  { id: "stock", label: "Stock" },
];

const sidebarItems = [
  { label: "Image", active: true },
  { label: "Video", active: false },
  { label: "Audio", active: false },
  { label: "3D", active: false },
  { label: "Spaces", active: false },
];

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("creative-suite");

  return (
    <section className="py-16 md:py-24 px-6 md:px-10 bg-[#f0ece4]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-[clamp(28px,4vw,48px)] font-bold tracking-[-0.03em] text-[#1a1a1a] mb-3">
            One place to create anything
          </h2>
          <p className="text-[17px] text-[#1a1a1a]/60">
            Pick your starting point. Every tool, every model, every format.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-1 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-[14px] font-medium transition-all border-none cursor-pointer font-[inherit] ${
                activeTab === tab.id
                  ? "bg-[#1a1a1a] text-white"
                  : "bg-transparent text-[#1a1a1a]/60 hover:text-[#1a1a1a]"
              }`}
              role="tab"
              aria-selected={activeTab === tab.id}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product card */}
        <div className="bg-[#1a1a1a] rounded-2xl overflow-hidden flex flex-col md:flex-row min-h-[420px]">
          {/* Sidebar */}
          <div className="p-5 md:p-6 md:w-[200px] shrink-0 border-b md:border-b-0 md:border-r border-white/10">
            <div className="text-[11px] font-semibold text-white/40 uppercase tracking-wider mb-4">
              Creative Suite
            </div>
            <div className="flex md:flex-col gap-1">
              {sidebarItems.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-2.5 py-2 px-3 rounded-lg text-[14px] cursor-pointer transition-colors ${
                    item.active
                      ? "text-white bg-white/10"
                      : "text-white/50 hover:text-white/80"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${item.active ? "bg-white" : "bg-white/30"}`} />
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1 flex flex-col">
            <div className="p-6 md:p-8">
              <h3 className="text-[22px] font-bold text-white mb-2">
                Pro-level production, end to end
              </h3>
              <p className="text-[14px] text-white/50 mb-3 max-w-[500px]">
                Start with an idea. Direct the shots. Add sound. Explore variations. Explore workflows. Connect in Spaces. Your team, creating together.
              </p>
              <a href="#" className="text-[14px] text-white/70 hover:text-white no-underline transition-colors">
                Start creating →
              </a>
            </div>
            <div className="flex-1 relative min-h-[250px]">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                className="w-full h-full object-cover"
                src="https://media.magnific.com/home/relaunch/media/tabs/videos/creative-suite-image.webm"
                poster="/images/products/card-alltools-3-2x.webp"
              >
                <Image
                  src="/images/products/card-alltools-3-2x.webp"
                  alt="Creative Suite preview"
                  fill
                  className="object-cover"
                />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
