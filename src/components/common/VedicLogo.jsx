import React from 'react';
import { Link } from 'react-router-dom';

export function VedicLogo({ className = '' }) {
  return (
    <Link to="/" className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/assets/vedic-stones-logo-clean.png"
        alt="VEDIC Stones"
        width={88}
        height={90}
        decoding="async"
        className="h-10 sm:h-12 w-auto object-contain"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = '/assets/vedic-stones-logo.png';
        }}
      />
    </Link>
  );
}

export default VedicLogo;
