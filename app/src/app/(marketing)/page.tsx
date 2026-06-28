'use client';

import React from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import WizardForm from '@/components/marketing/WizardForm';
import ContactForm from '@/components/marketing/ContactForm';

// Core Services data
const servicesList = [
  {
    title: 'Taxation & Compliance',
    desc: 'Income Tax Filing, GST Services, and TDS/TCS Compliance — ensuring you stay compliant with all tax regulations.',
    icon: (
      <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    imagePath: (
      <svg className="w-full h-full bg-charcoal-900 text-gold-500/20 p-8" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="15" y="20" width="70" height="50" rx="4" />
        <line x1="15" y1="60" x2="85" y2="60" />
        <rect x="25" y="30" width="20" height="20" rx="2" />
        <line x1="55" y1="35" x2="75" y2="35" strokeWidth="2" />
        <line x1="55" y1="45" x2="75" y2="45" strokeWidth="2" />
        <circle cx="50" cy="80" r="4" fill="currentColor" />
        <line x1="30" y1="80" x2="70" y2="80" strokeWidth="3" />
      </svg>
    )
  },
  {
    title: 'Audit & Assurance',
    desc: 'Statutory Audit, Tax Audit, and Internal Audit services to ensure financial transparency and compliance.',
    icon: (
      <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    imagePath: (
      <svg className="w-full h-full bg-charcoal-900 text-gold-500/20 p-8" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="20" y="15" width="60" height="70" rx="3" />
        <line x1="30" y1="30" x2="70" y2="30" />
        <line x1="30" y1="45" x2="70" y2="45" />
        <line x1="30" y1="60" x2="70" y2="60" />
        <circle cx="50" cy="50" r="18" stroke="currentColor" strokeWidth="1" fill="#0b0a09" />
        <path d="M45 50 l4 4 l8 -8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: 'Business Registration',
    desc: 'Company, LLP, and Partnership registration along with ROC Compliance — get your business legally set up.',
    icon: (
      <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    imagePath: (
      <svg className="w-full h-full bg-charcoal-900 text-gold-500/20 p-8" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="25" y="20" width="50" height="60" rx="2" />
        <line x1="35" y1="35" x2="65" y2="35" />
        <line x1="35" y1="45" x2="65" y2="45" />
        <line x1="35" y1="55" x2="55" y2="55" />
        <path d="M60 65 l15 15 m-5 -15 l5 5" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="72" cy="77" r="6" stroke="currentColor" strokeWidth="1.5" fill="#0b0a09" />
      </svg>
    )
  },
  {
    title: 'Virtual CFO',
    desc: 'On-demand CFO services including financial planning, cash flow management, MIS reporting, and budgeting.',
    icon: (
      <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 12l3-3 3 3 4-4M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    imagePath: (
      <svg className="w-full h-full bg-charcoal-900 text-gold-500/20 p-8" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="15" y="15" width="70" height="70" rx="4" />
        <line x1="15" y1="50" x2="85" y2="50" strokeDasharray="3 3" />
        <line x1="50" y1="15" x2="50" y2="85" strokeDasharray="3 3" />
        <path d="M25 75 l15 -25 l15 15 l20 -35" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="25" cy="75" r="3" fill="currentColor" />
        <circle cx="40" cy="50" r="3" fill="currentColor" />
        <circle cx="55" cy="65" r="3" fill="currentColor" />
        <circle cx="75" cy="30" r="3" fill="currentColor" />
      </svg>
    )
  },
  {
    title: 'GST Services',
    desc: 'Complete GST lifecycle management — registration, return filing, reconciliation, refund claims, and advisory.',
    icon: (
      <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    imagePath: (
      <svg className="w-full h-full bg-charcoal-900 text-gold-500/20 p-8" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="50" cy="50" r="35" strokeWidth="1.5" />
        <text x="50" y="58" fontFamily="serif" fontSize="24" fontWeight="bold" fill="currentColor" textAnchor="middle">%</text>
        <rect x="20" y="20" width="12" height="12" rx="2" />
        <rect x="68" y="68" width="12" height="12" rx="2" />
      </svg>
    )
  },
  {
    title: 'GIFT City Consulting',
    desc: 'Expert advisory on setting up operations in GIFT City — entity structuring, regulatory approvals, and tax benefits.',
    icon: (
      <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    imagePath: (
      <svg className="w-full h-full bg-charcoal-900 text-gold-500/20 p-8" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M15 85 l10 -60 l10 60" />
        <path d="M35 85 l12 -70 l12 70" />
        <path d="M59 85 l15 -50 l15 50" strokeWidth="1.5" />
        <line x1="10" y1="85" x2="90" y2="85" strokeWidth="2" />
        <circle cx="47" cy="15" r="2" fill="currentColor" />
        <line x1="20" y1="40" x2="25" y2="40" />
        <line x1="42" y1="35" x2="48" y2="35" />
        <line x1="68" y1="50" x2="72" y2="50" />
      </svg>
    )
  }
];

// Leadership / Partners data
const partnersList = [
  {
    name: 'CA Suresh Mehta',
    role: 'FOUNDING PARTNER',
    desc: 'Over 20 years of experience in taxation and financial advisory. Fellow member of ICAI with expertise in corporate taxation and GIFT City consulting.',
  },
  {
    name: 'CA Priya Sharma',
    role: 'PARTNER — AUDIT & ASSURANCE',
    desc: '15+ years of experience in statutory and internal audits. Specializes in audit planning, risk assessment, and compliance for SMEs.',
  },
  {
    name: 'CA Rajesh Patel',
    role: 'PARTNER — BUSINESS REGISTRATION',
    desc: 'Expert in company incorporations, LLP formations, and ROC compliance. Has assisted 500+ businesses with their registration needs.',
  }
];

// FAQ items
const faqList = [
  {
    q: 'What documents are required to register a Private Limited Company?',
    a: 'To incorporate a Pvt Ltd company in India, you generally need PAN cards, Aadhaar cards (or Passport/Voters ID for identity proof), utility bills (electricity or gas bill not older than 2 months) for registered office proof, and passport-size photographs of all directors. Our team handles the entire filing process from DIN generation to Certificate of Incorporation.'
  },
  {
    q: 'How does the step-by-step quotation wizard work?',
    a: 'Instead of sending a vague inquiry, our wizard collects your basic details, company entity type, annual turnover bracket, and specific service needs. Once submitted, these parameters are saved to our database and our Resend integration dispatches a detailed brief to our CA team. We then reach out to you with a structured, custom pricing proposal within 24 hours.'
  },
  {
    q: 'What compliance services are mandatory for LLPs?',
    a: 'Limited Liability Partnerships (LLPs) must file annual returns via Form 11 (within 60 days of the financial year close) and Statement of Accounts & Solvency via Form 8 (within 30 days of the end of 6 months of the financial year close). Income Tax returns must also be filed. S & Co. offers comprehensive monthly packages that handle all these filings seamlessly.'
  },
  {
    q: 'What tax benefits are available in GIFT City?',
    a: 'GIFT City (IFSC) offers attractive tax incentives including a 100% corporate tax holiday for any 10 consecutive years out of 15 years, zero Minimum Alternate Tax (MAT) under the new tax regime, exemptions from GST on services received, and zero stamp duty. We provide full consulting on entity structuring and licensing to maximize these benefits.'
  }
];

export default function Home() {
  return (
    <div id="home" className="space-y-24 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-12 overflow-hidden">
        {/* Ambient Gold Particle Effect Background */}
        <div className="absolute inset-0 bg-radial-gradient pointer-events-none opacity-40 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-gold-600/5 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center space-y-8 z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold-500/20 bg-gold-500/5 text-gold-400 text-xs font-semibold tracking-wide uppercase">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Trusted Since 2005
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-stone-100 leading-tight">
            Your Trusted Partner in<br />
            <span className="gold-gradient-text">Financial Excellence</span>
          </h1>

          {/* Subhead */}
          <p className="text-stone-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Expert Chartered Accountancy services including Taxation, Audit &amp; Assurance, Business Registration, and Financial Advisory — tailored for businesses that aspire to grow.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              onClick={() => {
                const el = document.getElementById('quote-wizard');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto h-12 flex items-center gap-2.5"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book a Consultation
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                const el = document.getElementById('services');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto h-12 flex items-center gap-2"
            >
              Our Services
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Button>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-6 pt-16 max-w-3xl mx-auto border-t border-charcoal-800/40">
            <div>
              <div className="font-serif text-2xl sm:text-4xl font-bold text-gold-500">500+</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-wider text-stone-500 mt-1">Clients Served</div>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-4xl font-bold text-gold-500">20+</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-wider text-stone-500 mt-1">Years Experience</div>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-4xl font-bold text-gold-500">12+</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-wider text-stone-500 mt-1">Expert Services</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center space-y-3 mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100">Core Services</h2>
          <p className="text-stone-400 text-xs sm:text-sm max-w-xl mx-auto">
            Comprehensive financial compliance, taxation audits, and corporate advisory solutions designed to fuel enterprise growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((service, index) => (
            <Card key={index} className="overflow-hidden p-0 flex flex-col group gold-outline-hover">
              {/* Service Visual */}
              <div className="relative h-48 border-b border-charcoal-800 overflow-hidden">
                {service.imagePath}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent opacity-60" />
                
                {/* Floating Badge overlapping image */}
                <div className="absolute -bottom-4 right-6 w-11 h-11 rounded-lg border border-gold-500/20 bg-charcoal-900 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                  {service.icon}
                </div>
              </div>

              {/* Service Content */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div className="space-y-2.5">
                  <h3 className="font-serif text-lg font-bold text-stone-200 group-hover:text-gold-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <div className="pt-6">
                  <Link
                    href="#quote-wizard"
                    className="inline-flex items-center text-xs font-semibold text-gold-500 hover:text-gold-400 transition-colors group/link"
                  >
                    LEARN MORE
                    <svg className="w-3.5 h-3.5 ml-1 transition-transform group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 3. ABOUT & TEAM SECTION */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* Text Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-500/20 bg-gold-500/5 text-gold-400 text-xs font-medium uppercase tracking-wider">
              Leadership Profile
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 leading-tight">
              Qualified Professionals Committed to Your Success
            </h2>
            <p className="text-stone-400 text-sm leading-relaxed">
              At S & Co., we combine corporate advisory precision with proactive taxation management. Our founding partners hold extensive compliance qualifications to represent clients before statutory boards, tax tribunals, and registries.
            </p>
            <div className="border-l-2 border-gold-500 pl-4 py-1 text-stone-300 italic text-xs leading-relaxed">
              "We measure our success by the compliance rating, tax savings, and operational audit clarity of the organizations we advise."
            </div>
          </div>

          {/* Leaders Grid */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
            {partnersList.map((partner, index) => (
              <Card key={index} className="text-center flex flex-col items-center justify-between p-6">
                <div className="flex flex-col items-center space-y-4">
                  {/* Gold circular avatar */}
                  <div className="w-16 h-16 rounded-full border border-gold-500/30 bg-gradient-to-br from-gold-500/10 to-transparent flex items-center justify-center">
                    <svg className="w-8 h-8 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-stone-200">{partner.name}</h3>
                    <div className="text-[9px] uppercase tracking-wider font-semibold text-gold-500 mt-1">
                      {partner.role}
                    </div>
                  </div>
                  <p className="text-stone-400 text-[11px] leading-relaxed">
                    {partner.desc}
                  </p>
                </div>
                {/* Social icons */}
                <div className="flex items-center gap-3 pt-6">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-full border border-charcoal-700 hover:border-gold-500 text-stone-400 hover:text-gold-500 flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                  <a
                    href="mailto:partner@sandco.com"
                    className="w-8 h-8 rounded-full border border-charcoal-700 hover:border-gold-500 text-stone-400 hover:text-gold-500 flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. QUOTATION WIZARD SECTION */}
      <section id="quote-wizard" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-500/20 bg-gold-500/5 text-gold-400 text-xs font-semibold uppercase tracking-wider">
            Lead Capture Engine
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100">
            Interactive Quotation Estimator
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm max-w-xl mx-auto">
            Provide your business structure, turnovers, and compliance requirements to receive a detailed cost audit proposal.
          </p>
        </div>

        <Card className="p-8 border-gold-500/10 shadow-xl bg-charcoal-900/60 backdrop-blur-sm">
          <WizardForm />
        </Card>
      </section>

      {/* 5. FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100">
            Frequently Asked Questions
          </h2>
          <p className="text-stone-400 text-xs">
            Quick compliance and audit query answers. Click to expand.
          </p>
        </div>

        <div className="space-y-4">
          {faqList.map((faq, index) => (
            <details
              key={index}
              className="group bg-charcoal-900 border border-charcoal-800 rounded-lg p-5 [&_summary::-webkit-details-marker]:hidden transition-all hover:border-charcoal-700"
            >
              <summary className="flex items-center justify-between cursor-pointer focus:outline-none">
                <span className="font-serif text-sm font-semibold text-stone-200 group-hover:text-gold-400 transition-colors">
                  {faq.q}
                </span>
                <span className="transition-transform group-open:rotate-180 text-stone-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-xs text-stone-400 leading-relaxed border-t border-charcoal-800/80 pt-3">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* 6. GENERAL CONTACT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Contact Details */}
          <div className="space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-bold text-stone-100">Get in Touch</h2>
              <p className="text-stone-400 text-sm leading-relaxed">
                If you have a customized audit or corporate structure request that requires direct liaison with a partner, please fill the advisory query or visit our GIFT City office.
              </p>
            </div>

            {/* Address Card */}
            <Card hoverEffect={false} className="border-charcoal-800 bg-charcoal-950 p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg border border-gold-500/20 bg-charcoal-900 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-stone-200">GIFT City Corporate Office</h4>
                <p className="text-xs text-stone-400">402, Elite Business Hub, GIFT City, Gandhinagar, Gujarat - 382355</p>
                <div className="text-xs text-stone-500 pt-2 flex items-center gap-4">
                  <span>Tel: +91 79 4009 8877</span>
                  <span>Email: contact@sandco.com</span>
                </div>
              </div>
            </Card>

            {/* Minimal Map Placeholder */}
            <div className="h-44 w-full bg-charcoal-900 border border-charcoal-800 rounded-lg overflow-hidden relative opacity-70">
              {/* Grid backdrop */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1c1917_1px,transparent_1px),linear-gradient(to_bottom,#1c1917_1px,transparent_1px)] bg-[size:14px_24px]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-1 z-10 bg-charcoal-950/80 px-4 py-2 rounded-lg border border-charcoal-800 backdrop-blur-sm">
                  <div className="text-xs font-semibold text-gold-500">GIFT City Hub (IFSC)</div>
                  <div className="text-[10px] text-stone-400">Gandhinagar, Gujarat, India</div>
                </div>
              </div>
              {/* Pulsing indicator */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gold-500/20 border border-gold-500 rounded-full animate-ping" />
            </div>
          </div>

          {/* Form */}
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
