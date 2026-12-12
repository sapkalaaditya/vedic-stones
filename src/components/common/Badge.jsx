import React from 'react';

/**
 * Reusable Badge component for product tags, category counts, and statuses.
 */
export function Badge({
  children,
  variant = 'brand',
  size = 'sm',
  className = '',
}) {
  const base = 'inline-flex items-center font-semibold rounded-full uppercase tracking-wider select-none';

  const variants = {
    brand: 'bg-brand-50 text-brand-700 dark:bg-brand-950/70 dark:text-brand-300 border border-brand-200 dark:border-brand-800',
    accent: 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800',
    neutral: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700',
    success: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800',
  };

  const sizes = {
    xs: 'text-[10px] px-2 py-0.5',
    sm: 'text-caption-sm px-2.5 py-1',
    md: 'text-xs px-3 py-1.5',
  };

  return (
    <span className={`${base} ${variants[variant] || variants.brand} ${sizes[size] || sizes.sm} ${className}`}>
      {children}
    </span>
  );
}

export default Badge;
