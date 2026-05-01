"use client";

import { useState } from "react";

import { navLinks } from "@/lib/data/navigation";

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav aria-label="Main navigation" className="sticky top-0 z-[200] bg-[rgba(10,10,10,0.92)] backdrop-blur-[16px] border-b border-white/[0.07] px-4 md:px-10 flex items-center h-[58px]">
      <a href="#" className="flex items-center gap-2 text-white no-underline text-[15px] font-bold tracking-[-0.3px] shrink-0 mr-8">
        <div className="w-[26px] h-[26px] bg-white rounded-md flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
            <path d="M4 20L12 4L20 20H4Z" fill="#111" stroke="none" />
            <path d="M8 20L12 12L16 20H8Z" fill="white" stroke="none" />
          </svg>
        </div>
        Magnific
      </a>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center flex-1 gap-0.5">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-white/70 no-underline text-[14px] font-normal py-1.5 px-3.5 rounded-lg hover:text-white transition-colors whitespace-nowrap"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-1 shrink-0 ml-auto">
        <button className="hidden md:flex bg-transparent border-none text-white/60 cursor-pointer p-2 rounded-lg items-center" aria-label="Search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </button>
        <button className="hidden md:block text-white/75 bg-transparent border-none text-[14px] font-normal cursor-pointer py-2 px-3.5 rounded-lg font-[inherit]">
          Log in
        </button>
        <button className="bg-white text-[#111] border-none text-[14px] font-semibold cursor-pointer py-2 px-[18px] rounded-[20px] font-[inherit] tracking-[-0.2px]">
          Sign up
        </button>

        {/* Mobile hamburger */}
        <button
          className="md:hidden bg-transparent border-none text-white p-2 cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute top-[58px] left-0 right-0 bg-[#111] border-t border-white/10 p-4 flex flex-col gap-1 md:hidden z-[199]">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-white/70 no-underline text-[15px] py-3 px-4 rounded-lg hover:text-white hover:bg-white/5 transition-colors">
              {link.label}
            </a>
          ))}
          <button className="text-white/75 bg-transparent border-none text-[15px] py-3 px-4 text-left rounded-lg font-[inherit] cursor-pointer">
            Log in
          </button>
        </div>
      )}
    </nav>
  );
}
