'use client';

import { useState } from 'react';
import Image from 'next/image';
import { siteData } from '../lib/siteData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E3E6EA]">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Name */}
          <a
            href="/#home"
            className="flex items-center gap-3 focus:outline-none"
            aria-label="InfoTak Solutions Home"
          >
            <div className="relative w-10 h-10 flex-shrink-0">
              <Image
                src={siteData.brand.logoSrc}
                alt="InfoTak Solutions"
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
                priority
              />
            </div>
            <span className="font-semibold text-lg sm:text-xl text-corp-900 tracking-tight">
              {siteData.brand.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {siteData.nav.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-corp-600 hover:text-corp-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#contact"
              className="inline-flex items-center justify-center bg-brand-navy hover:bg-corp-800 text-white text-sm font-medium px-5 py-2.5 rounded transition-colors shadow-sm"
            >
              {siteData.nav.ctaButton}
            </a>
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={toggleMenu}
              className="p-2 rounded text-corp-700 hover:text-corp-900 hover:bg-corp-100 focus:outline-none focus:ring-2 focus:ring-brand-navy"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E3E6EA] bg-white px-4 pt-3 pb-6 space-y-2">
          {siteData.nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className="block px-3 py-2 text-base font-medium text-corp-700 hover:text-corp-900 hover:bg-corp-50 rounded"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="/#contact"
              onClick={closeMenu}
              className="block w-full text-center bg-brand-navy hover:bg-corp-800 text-white font-medium px-4 py-2.5 rounded transition-colors"
            >
              {siteData.nav.ctaButton}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
