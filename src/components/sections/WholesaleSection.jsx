import React from 'react';

export function WholesaleSection({ onOpenLogin }) {
  return (
    <section id="wholesale" className="w-full bg-[#525252] text-white py-10 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          {/* Left Text */}
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-white tracking-tight">
              Wholesale & Bulk Supply
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed font-light">
              Carefully crafted Vedic gemstone bracelets available for bulk orders. Ideal for resellers, gifting programs, and wellness brands seeking quality, authenticity, and scalability.
            </p>
          </div>

          {/* Right Button */}
          <div className="flex-shrink-0 pt-1 md:pt-0">
            <button
              type="button"
              onClick={onOpenLogin}
              className="px-5 py-2 text-xs font-semibold text-white bg-transparent border border-white rounded-[4px] hover:bg-white hover:text-black transition-colors"
            >
              Login / SignUp
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default WholesaleSection;
