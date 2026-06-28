'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulated login delay and redirection
    setTimeout(() => {
      if (!email.trim() || !password.trim()) {
        setError('Please enter both email and password.');
        setIsLoading(false);
      } else {
        router.push('/dashboard');
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-charcoal-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none opacity-40 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10 space-y-6">
        {/* Back to Home */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-stone-500 hover:text-gold-500 text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Website
          </Link>
        </div>

        {/* Logo */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg border border-gold-500/30 flex items-center justify-center bg-charcoal-900">
              <svg className="w-4.5 h-4.5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="font-serif text-xl font-bold text-stone-100 flex items-center">
              S <span className="text-gold-500 mx-1">&amp;</span> Co.
            </span>
          </Link>
          <h2 className="mt-4 text-center text-2xl font-serif font-extrabold text-stone-100">
            Sign in to Client Portal
          </h2>
          <p className="mt-1 text-center text-xs text-stone-400">
            Access secure file cabinets, invoices, and filing reports.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10 px-4">
        <Card className="py-8 px-4 sm:px-10 shadow-xl border-charcoal-800/80 bg-charcoal-900/60 backdrop-blur-sm">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 text-xs mb-5 flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-stone-300 text-xs font-semibold uppercase tracking-wider">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. client@company.com"
                className="w-full h-11 px-4 rounded-lg bg-charcoal-950 border border-charcoal-800 text-stone-100 placeholder-stone-700 focus:outline-none focus:border-gold-500 transition-colors text-sm"
                required
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label htmlFor="password" className="text-stone-300 text-xs font-semibold uppercase tracking-wider">Password</label>
                <button
                  disabled
                  type="button"
                  className="text-[10px] text-stone-500 hover:text-gold-500 cursor-not-allowed"
                >
                  Forgot Password?
                </button>
              </div>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-4 rounded-lg bg-charcoal-950 border border-charcoal-800 text-stone-100 placeholder-stone-700 focus:outline-none focus:border-gold-500 transition-colors text-sm"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remember-me"
                  className="rounded border-charcoal-800 bg-charcoal-950 text-gold-500 focus:ring-gold-500 h-4 w-4 cursor-pointer"
                />
                <label htmlFor="remember-me" className="text-xs text-stone-400 cursor-pointer select-none">
                  Remember me
                </label>
              </div>
              <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4" />
                </svg>
                SSL Secured
              </span>
            </div>

            <Button
              type="submit"
              loading={isLoading}
              className="w-full h-11"
            >
              Sign In
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
