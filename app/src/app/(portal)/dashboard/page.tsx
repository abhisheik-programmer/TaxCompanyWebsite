'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-stone-900 to-charcoal-900 border border-charcoal-800 rounded-xl p-6 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-gold-500/5 rounded-full blur-[100px]" />
        
        <div className="space-y-2 relative z-10">
          <h2 className="font-serif text-2xl font-bold text-stone-100">Welcome back, John Doe</h2>
          <p className="text-stone-400 text-xs max-w-lg leading-relaxed">
            Your business compliance status is currently <span className="text-emerald-400 font-semibold">Active &amp; Healthy</span>. You have 2 pending documents required for the Q1 income tax reconciliation audit.
          </p>
        </div>
      </div>

      {/* Grid of stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500 shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">Pending Tasks</div>
            <div className="text-xl font-bold text-stone-100 mt-0.5">2 Uploads</div>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500 shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">Next GST Filing</div>
            <div className="text-xl font-bold text-stone-100 mt-0.5">20 Days Left</div>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">KYC Compliance</div>
            <div className="text-xl font-bold text-stone-100 mt-0.5">100% Verified</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Zone */}
        <Card className="lg:col-span-2 space-y-6 flex flex-col justify-between">
          <div className="space-y-1.5">
            <h3 className="font-serif text-lg font-bold text-stone-200">Secure Document Upload Vault</h3>
            <p className="text-stone-400 text-xs">Upload your PAN cards, bank statements, or ledger reports in encrypted format.</p>
          </div>

          <div className="border border-dashed border-charcoal-700 hover:border-gold-500/40 rounded-xl p-8 bg-charcoal-950 flex flex-col items-center justify-center text-center cursor-pointer transition-all">
            <svg className="w-10 h-10 text-stone-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <span className="text-xs font-semibold text-stone-300">Drag files here or click to browse</span>
            <span className="text-[10px] text-stone-600 mt-1">Supports PDF, PNG, JPG, XLS (Max 15MB)</span>
          </div>

          <div className="flex items-center justify-between text-xs text-stone-500 border-t border-charcoal-800/80 pt-4">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4" />
              </svg>
              <span>Encrypted via AES-256</span>
            </div>
            <span>Vault storage used: 12.4 MB / 5 GB</span>
          </div>
        </Card>

        {/* Activity logs & documents list */}
        <Card className="lg:col-span-1 space-y-6 flex flex-col justify-between">
          <div className="space-y-1.5">
            <h3 className="font-serif text-lg font-bold text-stone-200">Recent Filings &amp; Logs</h3>
            <p className="text-stone-400 text-xs">Realtime updates on your returns and audit checklists.</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0 animate-ping" />
              <div>
                <div className="text-xs font-semibold text-stone-200">GSTR-1 Filed</div>
                <div className="text-[10px] text-stone-500">Filed for June 2026 Return Cycle</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-stone-700 mt-2 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-stone-300">Bookkeeping Reconciliation</div>
                <div className="text-[10px] text-stone-500">Monthly journal entries processed by S &amp; Co.</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-2 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-stone-300">TDS Q4 Audit Certificate</div>
                <div className="text-[10px] text-stone-500">Document generated and signed digitally</div>
              </div>
            </div>
          </div>

          <Button variant="outline" size="sm" className="w-full text-xs">
            View All Logs
          </Button>
        </Card>
      </div>
    </div>
  );
}
