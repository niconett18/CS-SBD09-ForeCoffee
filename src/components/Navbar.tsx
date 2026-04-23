"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data";

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-fore-cream/70 backdrop-blur-xl border-b border-fore-dark/5">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">
        <a href="#" className="flex items-center gap-1 z-50">
          <img src="/logo/Logo-2.png" alt="Fore Coffee" className="h-7 md:h-8 object-contain" />
        </a>

        <div className="hidden md:flex items-center gap-10 text-[13px] font-medium tracking-[0.08em] text-fore-dark/60">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="hover:text-fore-green transition-colors duration-300 uppercase"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden md:inline-flex bg-fore-green text-white text-[13px] font-semibold tracking-wide px-5 py-2.5 rounded-full hover:bg-fore-lightGreen transition-all duration-300 shadow-sm shadow-fore-green/20">
            Order Now
          </button>
          <button
            className="md:hidden z-50 w-10 h-10 flex items-center justify-center"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenu && (
        <div className="fixed inset-0 bg-fore-cream z-40 flex flex-col items-center justify-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-display text-3xl font-bold text-fore-dark hover:text-fore-green transition-colors"
              onClick={() => setMobileMenu(false)}
            >
              {l.label}
            </a>
          ))}
          <button
            className="mt-4 bg-fore-green text-white px-8 py-3 rounded-full font-semibold"
            onClick={() => setMobileMenu(false)}
          >
            Order Now
          </button>
        </div>
      )}
    </nav>
  );
}
