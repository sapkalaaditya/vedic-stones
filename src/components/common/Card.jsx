import React from 'react';

/**
 * Reusable Card component supporting hover effects, dark mode, and bordered variants.
 */
export function Card({
  children,
  variant = 'default',
  hover = true,
  className = '',
  onClick,
  ...props
}) {
  const baseStyles = 'rounded-2xl transition-all duration-300 overflow-hidden';

  const variants = {
    default: 'bg-surface-card dark:bg-surface-card-dark border border-slate-200/80 dark:border-slate-800 shadow-card-soft dark:shadow-card-dark-soft',
    flat: 'bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800',
    glass: 'backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border border-white/20 dark:border-slate-700/30 shadow-lg',
    interactive: 'bg-surface-card dark:bg-surface-card-dark border border-slate-200/80 dark:border-slate-800 shadow-card-soft cursor-pointer',
  };

  const hoverStyles = hover
    ? 'hover:-translate-y-1.5 hover:shadow-xl hover:border-brand-300 dark:hover:border-brand-500/50'
    : '';

  return (
    <div
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.default} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
