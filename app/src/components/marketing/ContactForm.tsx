'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        const err = await response.json();
        setStatus('error');
        setErrorMessage(err.error || 'Submission failed. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-xl p-6 md:p-8">
      <h3 className="font-serif text-xl font-bold text-stone-100 mb-2">Send an Advisory Query</h3>
      <p className="text-xs text-stone-400 mb-6">Have a general question regarding taxation, audits, or business setup? Write to us.</p>

      {status === 'success' && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg p-4 text-sm mb-6 flex items-center gap-3">
          <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Query sent successfully! We will get back to you shortly.</span>
        </div>
      )}

      {status === 'error' && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-4 text-sm mb-6 flex items-center gap-3">
          <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="contact-name" className="text-stone-300 text-xs font-semibold uppercase tracking-wider">Your Name</label>
            <input
              type="text"
              id="contact-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              className="w-full h-11 px-4 rounded-lg bg-charcoal-950 border border-charcoal-800 text-stone-100 placeholder-stone-700 focus:outline-none focus:border-gold-500 transition-colors text-sm"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="contact-email" className="text-stone-300 text-xs font-semibold uppercase tracking-wider">Email Address</label>
            <input
              type="email"
              id="contact-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. john@company.com"
              className="w-full h-11 px-4 rounded-lg bg-charcoal-950 border border-charcoal-800 text-stone-100 placeholder-stone-700 focus:outline-none focus:border-gold-500 transition-colors text-sm"
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-subject" className="text-stone-300 text-xs font-semibold uppercase tracking-wider">Subject</label>
          <input
            type="text"
            id="contact-subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="e.g., GST Registration Query"
            className="w-full h-11 px-4 rounded-lg bg-charcoal-950 border border-charcoal-800 text-stone-100 placeholder-stone-700 focus:outline-none focus:border-gold-500 transition-colors text-sm"
            required
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-message" className="text-stone-300 text-xs font-semibold uppercase tracking-wider">Your Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe your query in detail..."
            className="w-full p-4 rounded-lg bg-charcoal-950 border border-charcoal-800 text-stone-100 placeholder-stone-700 focus:outline-none focus:border-gold-500 transition-colors text-sm resize-none"
            required
          />
        </div>

        <Button
          type="submit"
          loading={isSubmitting}
          className="w-full h-11 mt-2"
        >
          Send Message
        </Button>
      </form>
    </div>
  );
};
export default ContactForm;
