'use client';

import React from 'react';
import Link from 'next/link';

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-charcoal-950 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-charcoal-900 border-r border-charcoal-800 flex flex-col justify-between p-6 shrink-0 hidden md:flex">
        <div className="space-y-8">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg border border-gold-500/30 flex items-center justify-center bg-charcoal-950">
              <svg className="w-4 h-4 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="font-serif text-lg font-bold text-stone-100 flex items-center">
              S <span className="text-gold-500 mx-1">&amp;</span> Co.
            </span>
          </Link>

          {/* Menu */}
          <nav className="space-y-1.5">
            <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider mb-3 px-3">Client Portal</div>
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-gold-500/10 text-gold-400 text-sm font-medium border border-gold-500/20"
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              Dashboard
            </Link>
            <button
              disabled
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-stone-500 cursor-not-allowed text-sm font-medium hover:bg-charcoal-800/40 text-left"
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Upload Files
            </button>
            <button
              disabled
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-stone-500 cursor-not-allowed text-sm font-medium hover:bg-charcoal-800/40 text-left"
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 00-2 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
              Tax Tracker
            </button>
            <button
              disabled
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-stone-500 cursor-not-allowed text-sm font-medium hover:bg-charcoal-800/40 text-left"
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              Invoices &amp; Payments
            </button>
          </nav>
        </div>

        {/* Footer in sidebar */}
        <div className="border-t border-charcoal-800 pt-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-xs font-bold text-gold-500 uppercase">
              JD
            </div>
            <div>
              <div className="text-xs font-semibold text-stone-200">John Doe</div>
              <div className="text-[10px] text-stone-500">Doe Consulting</div>
            </div>
          </div>
          <Link
            href="/login"
            className="flex items-center gap-2 px-3 py-2 text-stone-400 hover:text-red-400 text-xs font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Main Panel Content */}
      <div className="flex-grow flex flex-col min-w-0">
        {/* Mobile Header Nav */}
        <header className="h-16 border-b border-charcoal-800 bg-charcoal-900 px-6 flex items-center justify-between md:hidden shrink-0">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg font-bold text-stone-100 flex items-center">
              S <span className="text-gold-500 mx-1">&amp;</span> Co.
            </span>
          </div>
          <Link href="/login" className="text-xs text-stone-400 hover:text-red-400 font-medium">
            Sign Out
          </Link>
        </header>

        {/* Content */}
        <main className="flex-grow overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
