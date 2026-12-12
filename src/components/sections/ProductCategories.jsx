import React from 'react';
import { categoriesData } from '../../data/categoriesData';

export function ProductCategories({ onSelectCategory }) {
  return (
    <section id="categories" className="py-10 sm:py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-black mb-8 text-left">
          Products Categories
        </h2>

        {/* 6 Category Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {categoriesData.map((cat) => (
            <a
              key={cat.id}
              href="#products"
              onClick={() => onSelectCategory?.(cat.name)}
              className="bg-[#f5f5f5] hover:bg-[#ececec] rounded-[4px] p-4 flex flex-col items-center justify-between text-center transition-colors min-h-[145px] sm:min-h-[160px]"
            >
              {/* Circular Product Image */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-white shadow-sm flex items-center justify-center mb-3">
                <img
                  src={cat.image}
                  alt={cat.name}
                  width={80}
                  height={80}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Category Label */}
              <span className="text-xs sm:text-[13px] font-medium text-slate-800">
                {cat.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductCategories;
