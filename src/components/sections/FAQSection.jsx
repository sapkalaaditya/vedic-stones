import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqData } from '../../data/faqData';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default matching preview

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-12 sm:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 3-Column Composition */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* 1. Left Description & Contact Button */}
          <div className="md:col-span-3 space-y-3 pt-2">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-black tracking-tight">
              FAQ&apos;s
            </h2>

            <p className="text-xs text-slate-500 leading-relaxed md:max-w-[210px]">
              Embark on unforgettable journeys with top-quality Gemstones. Whether you&apos;re exploring new energies or seeking timeless clarity.
            </p>

            <div className="pt-2">
              <a
                href="#footer"
                className="inline-flex items-center justify-center px-4 py-1.5 text-xs font-semibold text-black bg-transparent border border-black rounded-[2px] hover:bg-black hover:text-white transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* 2. Center Cosmic Crystal Hand Image */}
          <div className="md:col-span-4 rounded-[4px] overflow-hidden aspect-square bg-slate-900 shadow-sm">
            <img
              src="/assets/faq_cosmic_hand.webp"
              alt="Cosmic Crystal Gemstone Energy"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* 3. Right Accordion List */}
          <div className="md:col-span-5 space-y-2.5">
            {faqData.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={item.id}
                  className="border-b border-slate-200 pb-2.5"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(idx)}
                    className="w-full text-left py-1 flex items-center justify-between gap-3 text-xs sm:text-[13px] font-semibold text-slate-900 hover:text-black"
                  >
                    <span>{item.question}</span>
                    <span className="text-slate-500 flex-shrink-0">
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pt-1.5 pb-2 text-[11px] sm:text-xs text-slate-500 leading-relaxed pr-4">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
