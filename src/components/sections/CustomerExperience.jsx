import React from 'react';
import { BadgeCheck, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
import { customerExperienceData } from '../../data/servicesData';

const icons = [BadgeCheck, Truck, ShieldCheck, RotateCcw];

export function CustomerExperience() {
  return (
    <section id="experience" className="py-10 sm:py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-black mb-8 text-left">
          Customer Experience
        </h2>

        {/* 4 Light Grey Feature Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {customerExperienceData.map((item, index) => {
            const Icon = icons[index] || BadgeCheck;

            return (
              <div
                key={item.id}
                className="bg-[#f5f5f5] rounded-[4px] p-5 flex flex-col justify-start text-left min-h-[140px]"
              >
                {/* Small outline badge icon */}
                <div className="text-slate-800 mb-3">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>

                {/* Title */}
                <h3 className="text-sm font-bold text-slate-900 mb-1.5 font-sans">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-500 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default CustomerExperience;
