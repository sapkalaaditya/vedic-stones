import React from 'react';
import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { FacebookIcon, InstagramIcon, YouTubeIcon } from '../common/SocialIcons';
import { footerQuickLinks, footerProductLinks } from '../../data/navigationData';

export function Footer({ onSelectCategory }) {
  return (
    <footer id="footer" className="w-full bg-[#f6f6f6] text-slate-700 pt-12 pb-8 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4 Columns Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10">
          {/* Column 1: Logo & Support */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <img
                src="/assets/vedic-stones-logo-clean.png"
                alt="VEDIC Stones"
                width={88}
                height={90}
                loading="lazy"
                decoding="async"
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              We offer 100% natural, certified gemstones crafted according to Vedic astrology.
            </p>

            <a href="tel:+447869627344" className="flex items-center gap-3 pt-2 group w-fit">
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-900 shadow-sm group-hover:border-slate-400 transition-colors">
                <Phone className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <div className="text-slate-500 text-[11px]">Call Customer Support</div>
                <div className="font-bold text-slate-900">+ 44 7869 627344</div>
              </div>
            </a>
          </div>

          {/* Column 2: QUICK LINKS */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-900">
              QUICK LINKS
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              {footerQuickLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-black transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: PRODUCTS */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-900">
              PRODUCTS
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              {footerProductLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    onClick={() => onSelectCategory?.(item.category)}
                    className="hover:text-black transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: SOCIAL MEDIA */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-900">
              SOCIAL MEDIA
            </h3>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-black shadow-sm transition-colors"
              >
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-black shadow-sm transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-black shadow-sm transition-colors"
              >
                <YouTubeIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 border-t border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <div>
            Copyright © 2025 Vedic Stones |{' '}
            <a href="/sitemap.xml" className="hover:text-black transition-colors">
              Sitemap
            </a>
          </div>
          <div>Design by D&amp;C</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
