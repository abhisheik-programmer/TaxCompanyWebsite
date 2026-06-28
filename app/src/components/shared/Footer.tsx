import React from 'react';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-charcoal-900 border-t border-charcoal-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Info & Logo */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg border border-gold-500/30 flex items-center justify-center bg-charcoal-950">
                <svg className="w-4 h-4 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-stone-100 flex items-center">
                  S <span className="text-gold-500 mx-1">&amp;</span> Co.
                </span>
              </div>
            </Link>
            <p className="text-stone-400 text-sm leading-relaxed">
              Premium Chartered Accountancy and financial consulting services tailored for corporations, LLPs, and startups. Driven by excellence since 2005.
            </p>
            <div className="text-xs text-stone-500">
              Registration No: ICAI / SRN / 43900223
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-gold-500 text-sm font-semibold tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="#home" className="text-stone-400 hover:text-gold-500 text-sm transition-colors">Home</Link>
              </li>
              <li>
                <Link href="#about" className="text-stone-400 hover:text-gold-500 text-sm transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="#services" className="text-stone-400 hover:text-gold-500 text-sm transition-colors">Our Services</Link>
              </li>
              <li>
                <Link href="#quote-wizard" className="text-stone-400 hover:text-gold-500 text-sm transition-colors">Request a Quotation</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-gold-500 text-sm font-semibold tracking-wider uppercase mb-4">Core Services</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="#services" className="text-stone-400 hover:text-gold-500 text-sm transition-colors">Taxation &amp; Compliance</Link>
              </li>
              <li>
                <Link href="#services" className="text-stone-400 hover:text-gold-500 text-sm transition-colors">Audit &amp; Assurance</Link>
              </li>
              <li>
                <Link href="#services" className="text-stone-400 hover:text-gold-500 text-sm transition-colors">GST &amp; Return Filings</Link>
              </li>
              <li>
                <Link href="#services" className="text-stone-400 hover:text-gold-500 text-sm transition-colors">GIFT City Consulting</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-gold-500 text-sm font-semibold tracking-wider uppercase mb-4">Contact Details</h3>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li className="flex items-start gap-2.5">
                <svg className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>402, Elite Business Hub, GIFT City, Gandhinagar, Gujarat - 382355</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-5 h-5 text-gold-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+91 79 4009 8877</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-5 h-5 text-gold-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>contact@sandco.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-charcoal-800/60 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} S &amp; Co. Chartered Accountants. All rights reserved.
          </p>
          <div className="flex space-x-6 text-stone-500 text-xs">
            <Link href="#privacy" className="hover:text-stone-400">Privacy Policy</Link>
            <Link href="#terms" className="hover:text-stone-400">Terms of Service</Link>
            <Link href="#disclaimer" className="hover:text-stone-400">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
