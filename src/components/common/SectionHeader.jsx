import React from 'react';
import Badge from './Badge';

/**
 * Reusable Section Header component ensuring consistent hierarchy across screens.
 */
export function SectionHeader({
  badgeText,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignment = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  };

  return (
    <div className={`flex flex-col max-w-2xl mb-12 md:mb-16 ${alignment[align] || alignment.center} ${className}`}>
      {badgeText && (
        <Badge variant="brand" className="mb-3">
          {badgeText}
        </Badge>
      )}
      {title && (
        <h2 className="text-2xl sm:text-3xl md:text-heading-lg font-bold text-slate-900 dark:text-white tracking-tight">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base md:text-body-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;
