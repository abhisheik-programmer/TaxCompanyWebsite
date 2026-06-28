'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

// Types for form state
interface FormData {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  businessType: string;
  annualTurnover: string;
  servicesRequired: string[];
  message: string;
}

const initialFormData: FormData = {
  fullName: '',
  email: '',
  phone: '',
  companyName: '',
  businessType: '',
  annualTurnover: '',
  servicesRequired: [],
  message: '',
};

const businessTypes = [
  { id: 'proprietorship', name: 'Sole Proprietorship', desc: 'Single owner business' },
  { id: 'partnership', name: 'Partnership Firm', desc: 'Two or more partners' },
  { id: 'llp', name: 'Limited Liability Partnership (LLP)', desc: 'Separate legal entity' },
  { id: 'pvt_ltd', name: 'Private Limited Company', desc: 'Most scalable corporate structure' },
  { id: 'other', name: 'Others / Unregistered', desc: 'Trust, society, or individual' },
];

const turnoverBrackets = [
  { id: 'under_20l', name: 'Below ₹20 Lakhs' },
  { id: '20l_50l', name: '₹20 Lakhs - ₹50 Lakhs' },
  { id: '50l_1cr', name: '₹50 Lakhs - ₹1 Crore' },
  { id: '1cr_5cr', name: '₹1 Crore - ₹5 Crore' },
  { id: 'above_5cr', name: 'Above ₹5 Crore' },
];

const availableServices = [
  { id: 'tax_compliance', name: 'Taxation & Compliance', desc: 'Income tax, TDS filings, planning' },
  { id: 'audit_assurance', name: 'Audit & Assurance', desc: 'Statutory, tax, and internal audits' },
  { id: 'biz_registration', name: 'Business Registration', desc: 'Company incorporation, licenses, ROC' },
  { id: 'virtual_cfo', name: 'Virtual CFO Services', desc: 'On-demand financial planning & MIS' },
  { id: 'gst_services', name: 'GST Services', desc: 'Registration, monthly returns, refunds' },
  { id: 'gift_city', name: 'GIFT City Consulting', desc: 'Entity setup and tax incentives advisory' },
];

export const WizardForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [validationError, setValidationError] = useState('');

  // Handle inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setValidationError('');
  };

  const selectBusinessType = (type: string) => {
    setFormData((prev) => ({ ...prev, businessType: type }));
    setValidationError('');
  };

  const selectTurnover = (turnover: string) => {
    setFormData((prev) => ({ ...prev, annualTurnover: turnover }));
    setValidationError('');
  };

  const toggleService = (serviceName: string) => {
    setFormData((prev) => {
      const exists = prev.servicesRequired.includes(serviceName);
      if (exists) {
        return {
          ...prev,
          servicesRequired: prev.servicesRequired.filter((s) => s !== serviceName),
        };
      } else {
        return {
          ...prev,
          servicesRequired: [...prev.servicesRequired, serviceName],
        };
      }
    });
    setValidationError('');
  };

  // Step validation
  const validateStep = () => {
    if (step === 1) {
      if (!formData.fullName.trim()) return 'Please enter your full name.';
      if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) return 'Please enter a valid email address.';
      if (!formData.phone.trim()) return 'Please enter your contact phone number.';
      return '';
    }
    if (step === 2) {
      if (!formData.businessType) return 'Please select a business entity type.';
      if (!formData.annualTurnover) return 'Please select your annual turnover bracket.';
      return '';
    }
    if (step === 3) {
      if (formData.servicesRequired.length === 0) return 'Please select at least one service.';
      return '';
    }
    return '';
  };

  const handleNext = () => {
    const error = validateStep();
    if (error) {
      setValidationError(error);
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
    setValidationError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setValidationError('');

    try {
      const response = await fetch('/api/quotation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData(initialFormData);
      } else {
        setSubmitStatus('error');
        const errData = await response.json();
        setValidationError(errData.error || 'Submission failed. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus('error');
      setValidationError('Network error. Please check your internet connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Render Wizard Progress Bar
  const renderProgress = () => {
    const percentage = ((step - 1) / 3) * 100;
    return (
      <div className="mb-8">
        <div className="flex justify-between items-center text-xs text-stone-400 mb-2">
          <span>Step {step} of 4</span>
          <span className="font-semibold text-gold-500">
            {step === 1 && 'Contact Information'}
            {step === 2 && 'Business Details'}
            {step === 3 && 'Required Services'}
            {step === 4 && 'Custom Requirements'}
          </span>
        </div>
        <div className="w-full bg-charcoal-900 rounded-full h-1.5 overflow-hidden border border-charcoal-800">
          <div
            className="bg-gradient-to-r from-gold-500 to-gold-400 h-1.5 transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  if (submitStatus === 'success') {
    return (
      <Card className="max-w-2xl mx-auto text-center py-12 px-6 border-gold-500/20 shadow-xl shadow-gold-500/5">
        <div className="w-16 h-16 bg-gold-500/10 border border-gold-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl font-bold text-stone-100 mb-3">Quotation Request Received</h3>
        <p className="text-stone-400 text-sm max-w-md mx-auto mb-8 leading-relaxed">
          Thank you for reaching out to S & Co. Your request has been securely filed, and our taxation and advisory team will review your business requirements. We will get in touch with you within 24 business hours.
        </p>
        <Button variant="outline" onClick={() => setSubmitStatus('idle')} className="mx-auto">
          Request Another Quote
        </Button>
      </Card>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {renderProgress()}

      <form onSubmit={handleSubmit} className="space-y-6">
        {validationError && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-400 text-sm flex items-start gap-2.5">
            <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{validationError}</span>
          </div>
        )}

        {/* STEP 1: CONTACT DETAILS */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center md:text-left mb-6">
              <h3 className="text-xl font-serif font-semibold text-stone-100">Tell us about yourself</h3>
              <p className="text-xs text-stone-400">Please provide your contact details to begin your custom quotation.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label htmlFor="fullName" className="text-stone-300 text-xs font-semibold uppercase tracking-wider">Full Name *</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g., John Doe"
                  className="w-full h-12 px-4 rounded-lg bg-charcoal-900 border border-charcoal-700 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-gold-500 transition-colors text-sm"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="companyName" className="text-stone-300 text-xs font-semibold uppercase tracking-wider">Company Name</label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g., Doe Consulting LLP"
                  className="w-full h-12 px-4 rounded-lg bg-charcoal-900 border border-charcoal-700 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-gold-500 transition-colors text-sm"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-stone-300 text-xs font-semibold uppercase tracking-wider">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g., john@company.com"
                  className="w-full h-12 px-4 rounded-lg bg-charcoal-900 border border-charcoal-700 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-gold-500 transition-colors text-sm"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-stone-300 text-xs font-semibold uppercase tracking-wider">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g., +91 98765 43210"
                  className="w-full h-12 px-4 rounded-lg bg-charcoal-900 border border-charcoal-700 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-gold-500 transition-colors text-sm"
                  required
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: BUSINESS DETAILS */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center md:text-left mb-4">
              <h3 className="text-xl font-serif font-semibold text-stone-100">Select Business Profile</h3>
              <p className="text-xs text-stone-400">Choose your entity structure and approximate annual turnover range.</p>
            </div>
            
            <div className="space-y-3">
              <span className="text-stone-300 text-xs font-semibold uppercase tracking-wider block">Entity Type *</span>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {businessTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => selectBusinessType(type.name)}
                    className={`p-4 rounded-lg border text-left transition-all duration-300 select-none ${
                      formData.businessType === type.name
                        ? 'bg-gold-500/10 border-gold-500 text-gold-400 shadow-md shadow-gold-500/2'
                        : 'bg-charcoal-900 border-charcoal-800 text-stone-300 hover:border-charcoal-700'
                    }`}
                  >
                    <div className="font-semibold text-sm">{type.name}</div>
                    <div className="text-[11px] text-stone-500 mt-1">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <span className="text-stone-300 text-xs font-semibold uppercase tracking-wider block">Annual Turnover *</span>
              <div className="flex flex-wrap gap-2.5">
                {turnoverBrackets.map((bracket) => (
                  <button
                    key={bracket.id}
                    type="button"
                    onClick={() => selectTurnover(bracket.name)}
                    className={`py-2 px-4 rounded-full border text-xs font-medium transition-all duration-300 select-none ${
                      formData.annualTurnover === bracket.name
                        ? 'bg-gold-500 text-charcoal-950 border-gold-500'
                        : 'bg-charcoal-900 border-charcoal-800 text-stone-400 hover:border-charcoal-700 hover:text-stone-300'
                    }`}
                  >
                    {bracket.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: CORE SERVICES */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center md:text-left mb-6">
              <h3 className="text-xl font-serif font-semibold text-stone-100">Select Required Services</h3>
              <p className="text-xs text-stone-400">Choose all compliance or advisory services you require (select all that apply).</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableServices.map((service) => {
                const isSelected = formData.servicesRequired.includes(service.name);
                return (
                  <div
                    key={service.id}
                    onClick={() => toggleService(service.name)}
                    className={`p-5 rounded-xl border text-left transition-all duration-300 cursor-pointer select-none flex items-start gap-4 ${
                      isSelected
                        ? 'bg-gold-500/10 border-gold-500 text-gold-400 shadow-md shadow-gold-500/2'
                        : 'bg-charcoal-900 border-charcoal-800 text-stone-300 hover:border-charcoal-700'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded border mt-0.5 flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-gold-500 border-gold-500 text-charcoal-950' : 'border-charcoal-700 bg-charcoal-950'
                    }`}>
                      {isSelected && (
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{service.name}</div>
                      <div className="text-xs text-stone-500 mt-1">{service.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: MESSAGE & SUBMIT */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="text-center md:text-left mb-6">
              <h3 className="text-xl font-serif font-semibold text-stone-100">Additional Instructions</h3>
              <p className="text-xs text-stone-400">Please describe any custom requests or specific deadlines below.</p>
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-stone-300 text-xs font-semibold uppercase tracking-wider">Custom Message / Requirements Notes</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="e.g., We need help transitioning from a sole proprietorship to a private limited company and setting up our monthly GST bookkeeping workflow."
                className="w-full p-4 rounded-lg bg-charcoal-900 border border-charcoal-700 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-gold-500 transition-colors text-sm resize-none"
              />
            </div>
            <div className="flex items-start gap-3 text-stone-400 text-xs">
              <input
                type="checkbox"
                id="consent"
                className="rounded border-charcoal-700 bg-charcoal-900 text-gold-500 focus:ring-gold-500 mt-0.5 cursor-pointer"
                required
              />
              <label htmlFor="consent" className="cursor-pointer select-none leading-relaxed">
                By submitting this form, I consent to S & Co. storing my business details in their secure vault to generate my quotation and contact me via phone or email.
              </label>
            </div>
          </div>
        )}

        {/* NAV BUTTONS */}
        <div className="flex justify-between items-center border-t border-charcoal-800 pt-6">
          {step > 1 ? (
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              disabled={isSubmitting}
            >
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <Button
              type="button"
              onClick={handleNext}
            >
              Continue
            </Button>
          ) : (
            <Button
              type="submit"
              loading={isSubmitting}
            >
              Submit Quote Request
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};
export default WizardForm;
