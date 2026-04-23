"use client";
import { useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MENU_ITEMS } from "../data";

export default function MenuSection() {
  const menuScrollRef = useRef<HTMLDivElement>(null);

  const scrollMenu = useCallback((direction: "left" | "right") => {
    if (!menuScrollRef.current) return;
    const scrollAmount = 340;
    menuScrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  }, []);

  return (
    <section id="menu" className="pb-20 md:pb-28">
      <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 px-6 lg:px-10 max-w-[1400px] mx-auto">
        <div>
          <p className="text-fore-green text-[13px] tracking-[0.15em] uppercase font-medium mb-3">
            Our Signatures
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-fore-dark tracking-tight">
            The drinks that <br className="hidden md:block" />
            <span className="text-fore-green">defined</span> our craft.
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollMenu("left")}
            className="w-11 h-11 rounded-full border border-fore-dark/10 flex items-center justify-center text-fore-dark/40 hover:border-fore-green hover:text-fore-green transition-all duration-300"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scrollMenu("right")}
            className="w-11 h-11 rounded-full border border-fore-dark/10 flex items-center justify-center text-fore-dark/40 hover:border-fore-green hover:text-fore-green transition-all duration-300"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div
          ref={menuScrollRef}
          className="flex gap-6 overflow-x-auto pb-6 -mx-2 px-2 scroll-smooth snap-x"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {MENU_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="group shrink-0 w-[380px] md:w-[420px] snap-start flex bg-white rounded-sm border border-fore-dark/10 overflow-hidden hover:shadow-lg transition-all duration-500 cursor-pointer"
            >
              <div className="relative w-[160px] md:w-[180px] shrink-0 bg-gradient-to-br from-fore-sand to-fore-cream">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" class="text-fore-green/20"><path d="m18 8 4 4H2"/><path d="M8 4a4 4 0 0 0-4 4"/><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/></svg></div>';
                  }}
                />
              </div>
              <div className="flex-1 p-5 md:p-6 flex flex-col justify-center">
                <h3 className="font-display text-lg md:text-xl font-bold text-fore-dark mb-1.5 leading-tight">
                  {item.name}
                </h3>
                <p className="text-fore-warmGray text-sm mb-1">
                  <span className="text-fore-warmGray/60">Rp</span>{" "}
                  <span className="font-display font-bold text-fore-dark text-lg">{item.price}</span>
                </p>
                <p className="text-fore-warmGray/80 text-[13px] leading-relaxed mt-2 line-clamp-3">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
