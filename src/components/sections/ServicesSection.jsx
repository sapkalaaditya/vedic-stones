import React from 'react';
import { Link } from 'react-router-dom';

export function ServicesSection() {
  return (
    <section id="insights" className="pb-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 3 Showcase Banners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* Left Column (2 Cards Stacked) */}
          <div className="md:col-span-7 flex flex-col gap-4 sm:gap-5">
            {/* 1. Astrological Insights Card */}
            <div className="relative rounded-[6px] overflow-hidden bg-[#e9e7f4] border border-slate-200 min-h-[170px] sm:min-h-[190px] flex items-center justify-between p-6 sm:p-8">
              <div className="z-10 max-w-[200px] sm:max-w-xs space-y-3.5">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-black leading-snug">
                  Astrological Insights
                </h3>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-4 py-1.5 text-xs font-semibold text-black bg-transparent border border-black rounded-[2px] hover:bg-black hover:text-white transition-colors"
                >
                  Read More
                </Link>
              </div>

              {/* Clean Original Raw Amethyst Background Visual */}
              <div className="absolute right-0 top-0 bottom-0 w-1/2 sm:w-3/5 overflow-hidden pointer-events-none flex items-center justify-end">
                <img
                  src="/assets/raw_amethyst_insights.webp"
                  alt="Astrological Insights Amethyst"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#e9e7f4] to-transparent" />
              </div>
            </div>

            {/* 2. Benefits of Gemstones Card */}
            <div className="relative rounded-[6px] overflow-hidden bg-[#ebe8f8] border border-slate-200 min-h-[170px] sm:min-h-[190px] flex items-center justify-between p-6 sm:p-8">
              <div className="z-10 max-w-[210px] sm:max-w-xs space-y-2.5">
                <h3 className="font-serif text-base sm:text-lg font-bold text-black leading-snug">
                  Benefits of Gemstones
                </h3>

                <ul className="space-y-1 text-xs text-slate-700">
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 flex-shrink-0" />
                    <span>Confidence &amp; energy</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 flex-shrink-0" />
                    <span>Wealth &amp; prosperity</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 flex-shrink-0" />
                    <span>Calmness &amp; peace</span>
                  </li>
                </ul>

                <div className="pt-1">
                  <a
                    href="#astrology"
                    className="inline-flex items-center justify-center px-4 py-1.5 text-xs font-semibold text-black bg-transparent border border-black rounded-[2px] hover:bg-black hover:text-white transition-colors"
                  >
                    Read More
                  </a>
                </div>
              </div>

              {/* Clean Original Raw Gemstones Background Visual */}
              <div className="absolute right-0 top-0 bottom-0 w-1/2 sm:w-3/5 overflow-hidden pointer-events-none flex items-center justify-end">
                <img
                  src="/assets/raw_gemstones_benefits.webp"
                  alt="Benefits of Gemstones"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#ebe8f8] to-transparent" />
              </div>
            </div>
          </div>

          {/* Right Column: Steps to Choose Gemstone Tall Card */}
          <div className="md:col-span-5 relative rounded-[6px] overflow-hidden border border-slate-200 flex flex-col justify-between p-6 sm:p-8 min-h-[355px] sm:min-h-[395px]">
            {/* Clean Original Raw Lapis Lazuli Hand Background */}
            <div className="absolute inset-0 z-0">
              <img
                src="/assets/raw_lapis_hand_steps.webp"
                alt="Hand holding Lapis Lazuli Gemstone"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle top-left gradient to make white text crisp and legible */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30 pointer-events-none" />
            </div>

            {/* Top Text Content */}
            <div className="relative z-10 space-y-2.5">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white drop-shadow-sm">
                Steps to Choose Gemstone
              </h3>

              <ul className="space-y-1.5 text-xs text-white font-normal drop-shadow-sm">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
                  <span>Select your Zodiac</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
                  <span>Choose your Gemstone</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
                  <span>Get Fast Delivery</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
                  <span>Wear &amp; enjoy benefits</span>
                </li>
              </ul>
            </div>

            {/* Bottom Button */}
            <div className="relative z-10 pt-6">
              <a
                href="#products"
                className="inline-flex items-center justify-center px-5 py-2 text-xs font-semibold text-white bg-transparent border border-white rounded-[2px] hover:bg-white hover:text-black transition-colors"
              >
                View All Products
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
