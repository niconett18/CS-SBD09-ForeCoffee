"use client";
import { ArrowRight, ArrowUpRight, Leaf } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] lg:min-h-[calc(100svh-64px)] flex flex-col justify-end overflow-hidden pt-[100px] lg:pt-[140px]">
      <div className="absolute inset-0 bg-fore-cream">
        <div className="absolute top-[-20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-fore-mint/40 blur-[100px] animate-[heroFloat1_18s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-10%] left-[-15%] w-[600px] h-[600px] rounded-full bg-fore-sand/60 blur-[80px] animate-[heroFloat2_22s_ease-in-out_infinite]" />
        <div className="absolute top-[30%] left-[40%] w-[400px] h-[400px] rounded-full bg-fore-green/[0.06] blur-[90px] animate-[heroFloat3_15s_ease-in-out_infinite]" />
        <div className="absolute bottom-[20%] right-[20%] w-[300px] h-[300px] rounded-full bg-amber-100/30 blur-[70px] animate-[heroFloat1_20s_ease-in-out_infinite_reverse]" />

        <div className="absolute top-[15%] right-[25%] w-16 h-24 border border-fore-green/[0.06] rounded-full rotate-45 animate-[heroDrift_25s_linear_infinite]" />
        <div className="absolute bottom-[30%] left-[15%] w-10 h-16 border border-fore-dark/[0.04] rounded-full -rotate-12 animate-[heroDrift_30s_linear_infinite_reverse]" />
        <div className="absolute top-[50%] right-[10%] w-8 h-12 border border-fore-green/[0.05] rounded-full rotate-[70deg] animate-[heroDrift_20s_linear_infinite]" />

        <div className="absolute inset-0 noise-bg" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-end flex-1">
        <div className="lg:col-span-7 flex flex-col gap-5 lg:gap-6 pb-0 lg:pb-32 pt-10 lg:pt-0 justify-center h-full z-20">
          <div className="reveal inline-flex items-center gap-2 border border-fore-green/15 text-fore-green px-4 py-2 rounded-full w-fit text-[13px] font-medium tracking-wide">
            <Leaf size={14} />
            <span>100% Indonesian Arabica</span>
          </div>

          <h1 className="reveal font-display text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[0.92] tracking-tight text-fore-dark">
            Grind
            <br />
            <span className="text-fore-green">the</span>{" "}
            <span className="relative inline-block">
              Essentials
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                <path d="M2 6C50 2 150 2 198 6" stroke="#1A7C43" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
              </svg>
            </span>
            <span className="text-fore-green">.</span>
          </h1>

          <p className="reveal text-fore-warmGray text-lg md:text-xl max-w-[480px] leading-relaxed" style={{ transitionDelay: "150ms" }}>
            Meticulously crafted to fuel your daily grind. Local beans, global standards, delivered to your hands.
          </p>

          <div className="reveal flex flex-wrap items-center gap-4 mt-2" style={{ transitionDelay: "250ms" }}>
            <a href="#menu" className="group bg-fore-dark text-white px-7 py-3.5 rounded-full text-[14px] font-semibold hover:bg-fore-espresso transition-all duration-300 flex items-center gap-2">
              Explore Menu
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#locations" className="group text-fore-dark text-[14px] font-semibold flex items-center gap-2 hover:text-fore-green transition-colors duration-300">
              Find a Store
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        <div className="reveal-right lg:col-span-5 relative flex items-end justify-center lg:justify-end w-full">
          <img
            src="/hero section bg/Group-1321314173-3.png"
            alt="Fore Coffee Signature Cup"
            className="w-[110%] max-w-[450px] lg:w-[130%] lg:max-w-none object-contain object-bottom -mb-2 lg:-mb-0 animate-slow-pan"
          />
        </div>
      </div>
    </section>
  );
}
