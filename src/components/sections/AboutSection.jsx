import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const ZODIAC_LIST = [
  'Aries (Mesha)',
  'Taurus (Vrishabha)',
  'Gemini (Mithuna)',
  'Cancer (Karka)',
  'Leo (Simha)',
  'Virgo (Kanya)',
  'Libra (Tula)',
  'Scorpio (Vrishchika)',
  'Sagittarius (Dhanu)',
  'Capricorn (Makara)',
  'Aquarius (Kumbha)',
  'Pisces (Meena)',
];

export function AboutSection({
  selectedZodiac = '',
  onSelectZodiac,
  onOpenConsultation,
}) {
  const [isZodiacOpen, setIsZodiacOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsZodiacOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsZodiacOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleChooseZodiac = (zodiac) => {
    onSelectZodiac?.(zodiac);
    setIsZodiacOpen(false);
  };

  return (
    <section id="astrology" className="w-full bg-[#4a4a4a] text-white overflow-x-clip">
      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[300px] lg:min-h-[360px]">
        {/* Left Column: Gemstone Bracelet with 4 Benefit Callouts */}
        <div className="md:col-span-6 relative w-full h-full min-h-[260px] sm:min-h-[320px] bg-black overflow-hidden">
          <img
            src="/assets/bracelet_callouts_cropped.webp"
            alt="Gemstone Bracelet with Astrological Benefits"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Right Column: Astrology Woven in Stone Panel */}
        <div className="md:col-span-6 bg-[#4c4c4c] p-8 sm:p-10 lg:p-14 flex flex-col justify-center relative">
          {/* Subtle Zodiac Compass background texture */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-[420px] h-[420px] opacity-15">
              <svg viewBox="0 0 400 400" className="w-full h-full text-white" stroke="currentColor" fill="none" aria-hidden="true">
                <circle cx="200" cy="200" r="185" strokeWidth="0.8" strokeDasharray="3 3" />
                <circle cx="200" cy="200" r="160" strokeWidth="0.8" />
                <circle cx="200" cy="200" r="120" strokeWidth="0.75" />
                <circle cx="200" cy="200" r="70" strokeWidth="0.75" />
                {[0, 30, 45, 60, 90, 120, 135, 150].map((deg) => (
                  <line
                    key={deg}
                    x1="200"
                    y1="15"
                    x2="200"
                    y2="385"
                    strokeWidth="0.6"
                    transform={`rotate(${deg} 200 200)`}
                  />
                ))}
                <polygon
                  points="200,45 206,186 355,200 206,214 200,355 194,214 45,200 194,186"
                  fill="currentColor"
                  fillOpacity="0.2"
                  stroke="none"
                />
                <polygon
                  points="200,85 204,188 315,200 204,212 200,315 196,212 85,200 196,188"
                  fill="currentColor"
                  fillOpacity="0.15"
                  stroke="none"
                  transform="rotate(45 200 200)"
                />
              </svg>
            </div>
          </div>

          <div className="max-w-md space-y-4 z-10">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-white leading-tight">
              Astrology Woven in <br />
              Stone
            </h2>

            <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed font-light">
              Rooted in Vedic wisdom, these bracelets combine authentic gemstones with astrological alignment to complement your natural strengths and restore harmony.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#products"
                className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-transparent border border-white rounded-[2px] hover:bg-white hover:text-black transition-colors"
              >
                View All Products
              </a>

              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={isZodiacOpen}
                  onClick={() => setIsZodiacOpen((prev) => !prev)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-transparent border border-white rounded-[2px] flex items-center gap-2 hover:bg-white/10 transition-colors"
                >
                  <span>{selectedZodiac || 'Select Your Zodiac'}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isZodiacOpen ? 'rotate-180' : ''}`} />
                </button>

                {isZodiacOpen && (
                  <div
                    role="listbox"
                    aria-label="Select your zodiac sign"
                    className="absolute left-0 bottom-full mb-1 w-52 bg-white text-black rounded-[2px] shadow-xl py-1 z-30 max-h-48 overflow-y-auto text-xs"
                  >
                    {ZODIAC_LIST.map((zodiac) => (
                      <button
                        key={zodiac}
                        type="button"
                        role="option"
                        aria-selected={selectedZodiac === zodiac}
                        onClick={() => handleChooseZodiac(zodiac)}
                        className={`w-full px-3 py-1.5 text-left transition-colors ${
                          selectedZodiac === zodiac
                            ? 'bg-slate-100 font-semibold text-black'
                            : 'hover:bg-slate-100'
                        }`}
                      >
                        {zodiac}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {selectedZodiac && (
              <div className="pt-1 text-[11px] text-slate-200 flex flex-wrap items-center gap-2 animate-fade-in">
                <span>Aligned for {selectedZodiac}.</span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation?.('Zodiac & Birth Chart Recommendation')
                  }
                  className="underline text-white hover:text-amber-300 font-medium"
                >
                  Request personal guidance
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
