import React from 'react';

export function HeroSection() {
  return (
    <section className="w-full bg-[#f4f4f4] overflow-hidden border-b border-slate-200">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between min-h-[420px] lg:min-h-[460px]">
        {/* Left Content Column */}
        <div className="w-full md:w-1/2 py-10 sm:py-14 px-4 sm:px-6 lg:px-8 flex flex-col items-start justify-center">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-black leading-[1.15] tracking-tight">
            Wear the Power of <br />
            Your Gemstones
          </h1>

          <p className="mt-4 text-xs sm:text-[13px] text-slate-600 max-w-md leading-relaxed">
            Discover authentic Vedic gemstone bracelets and lockets, carefully selected according to your Rashi to attract prosperity, protection, and positive energy.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <a
              href="#astrology"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-black hover:bg-slate-900 text-white text-xs font-semibold rounded-[2px] tracking-wide transition-colors"
            >
              Shop by Zodiac
            </a>

            <a
              href="#products"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-transparent hover:bg-white text-black text-xs font-semibold rounded-[2px] border border-black tracking-wide transition-colors"
            >
              View Products
            </a>
          </div>
        </div>

        {/* Right Gemstones Photography Column */}
        <div className="w-full md:w-1/2 h-[300px] md:h-[460px] relative overflow-hidden flex items-center justify-end">
          <img
            src="/assets/hero-gemstones.jpg"
            alt="Wear the Power of Your Gemstones"
            width={1024}
            height={682}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-left md:object-center"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
