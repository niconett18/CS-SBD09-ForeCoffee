"use client";
import { useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, MapPin, Clock, ArrowRight } from "lucide-react";
import { STORE_LOCATIONS } from "../data";

export default function LocationsSection() {
  const locationsScrollRef = useRef<HTMLDivElement>(null);

  const scrollLocations = useCallback((direction: "left" | "right") => {
    if (!locationsScrollRef.current) return;
    const scrollAmount = 360;
    locationsScrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  }, []);

  return (
    <section id="locations" className="pb-20 md:pb-28">
      <div className="reveal px-6 lg:px-10 max-w-[1400px] mx-auto mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-fore-green text-[13px] tracking-[0.15em] uppercase font-medium mb-3">
            Our Stores
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-fore-dark tracking-tight">
            Always nearby.
          </h2>
        </div>
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <button
            onClick={() => scrollLocations("left")}
            className="w-11 h-11 rounded-full border border-fore-dark/10 flex items-center justify-center text-fore-dark/40 hover:border-fore-green hover:text-fore-green transition-all duration-300"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scrollLocations("right")}
            className="w-11 h-11 rounded-full border border-fore-dark/10 flex items-center justify-center text-fore-dark/40 hover:border-fore-green hover:text-fore-green transition-all duration-300"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div ref={locationsScrollRef} className="flex gap-6 overflow-x-auto pb-6 -mx-2 px-2 scroll-smooth snap-x" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          {STORE_LOCATIONS.map((loc, idx) => (
            <div
              key={idx}
              className="group shrink-0 w-[340px] md:w-[460px] snap-start flex flex-col md:flex-row bg-transparent rounded-none border border-fore-green/40 p-4 overflow-hidden hover:bg-fore-green/[0.02] transition-colors duration-300 cursor-pointer"
            >
              <div className="relative w-full md:w-[180px] h-[200px] md:h-auto shrink-0 overflow-hidden rounded-none border border-fore-dark/5">
                <img
                  src={loc.image}
                  alt={loc.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 p-4 md:p-5 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-fore-dark mb-3 leading-tight">
                    {loc.name}
                  </h3>
                  <div className="flex items-start gap-2 mb-3">
                    <MapPin size={16} className="text-fore-green shrink-0 mt-1" />
                    <p className="text-fore-warmGray text-[13px] leading-[1.6] line-clamp-3">
                      {loc.address}
                    </p>
                  </div>
                  <a href="#" className="text-fore-green text-[13px] hover:underline mb-5 inline-block">See on Google Maps</a>
                </div>
                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center gap-2 text-fore-warmGray font-medium text-[13px]">
                    <Clock size={16} className="text-fore-green" />
                    {loc.hours}
                  </div>
                  <ArrowRight size={20} className="text-fore-green opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
