'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-charcoal-950/90 backdrop-blur-md border-b border-charcoal-800/80 shadow-lg shadow-charcoal-950/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg border border-gold-500/30 flex items-center justify-center bg-charcoal-900 group-hover:border-gold-500/60 transition-colors">
              <svg
                className="w-5 h-5 text-gold-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <div>
              <div className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-stone-100 flex items-center">
                S <span className="text-gold-500 mx-1">&amp;</span> Co.
              </div>
              <div className="text-[9px] uppercase tracking-[0.2em] font-medium text-gold-500/80">
                Chartered Accountants
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="#home"
              className="text-stone-300 hover:text-gold-500 text-sm font-medium tracking-wide transition-colors"
            >
              Home
            </Link>
            <Link
              href="#about"
              className="text-stone-300 hover:text-gold-500 text-sm font-medium tracking-wide transition-colors"
            >
              About Us
            </Link>
            <Link
              href="#services"
              className="text-stone-300 hover:text-gold-500 text-sm font-medium tracking-wide transition-colors"
            >
              Services
            </Link>
            <Link
              href="#quote-wizard"
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-charcoal-950 text-xs sm:text-sm font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition-all duration-300 shadow-md shadow-gold-500/10 active:scale-95"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Contact Us
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-300 hover:text-gold-500 focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-64 border-b border-charcoal-800 bg-charcoal-900/95 backdrop-blur-md' : 'max-h-0'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-3">
          <Link
            href="#home"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-stone-300 hover:text-gold-500 hover:bg-charcoal-800 text-base font-medium transition-colors"
          >
            Home
          </Link>
          <Link
            href="#about"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-stone-300 hover:text-gold-500 hover:bg-charcoal-800 text-base font-medium transition-colors"
          >
            About Us
          </Link>
          <Link
            href="#services"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-stone-300 hover:text-gold-500 hover:bg-charcoal-800 text-base font-medium transition-colors"
          >
            Services
          </Link>
          <div className="px-3 pt-2">
            <Link
              href="#quote-wizard"
              onClick={() => setIsOpen(false)}
              className="w-full text-center bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-charcoal-950 font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-md"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
