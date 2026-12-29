import React, { useState, useEffect } from 'react';
import { PortfolioProfile } from '../types';
import { Currency, currencyRates, formatPrice } from '../currency';
import { 
  Mail, Send, CheckCircle2, Copy, Check, 
  Clock, ShieldCheck, MessageSquare, Sparkles 
} from 'lucide-react';

interface ContactProps {
  profile: PortfolioProfile;
  selectedService: string;
  currency: Currency;
}

export const Contact: React.FC<ContactProps> = ({ profile, selectedService, currency }) => {
  const formatBudgetPrice = (amount: number) => formatPrice(amount * currencyRates[currency], currency);
  const budgetOptions = [
    [1000, 2500],
    [2500, 5000],
    [5000],
  ];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: selectedService || 'Full-Service Social Media Management',
    timeline: 'Within 2-4 weeks',
    budget: `${formatBudgetPrice(1000)} - ${formatBudgetPrice(2500)} / month`,
    message: ''
  });

  const [isCopied, setIsCopied] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync selectedService prop with internal state if it changes
  useEffect(() => {
    if (selectedService) {
      setFormData(prev => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      budget: `${formatBudgetPrice(1000)} - ${formatBudgetPrice(2500)} / month`,
    }));
  }, [currency]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate swift submission handling
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#F6F1E7] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
            <span className="w-1.5 h-1.5 rounded-full bg-stone-900"></span>
            <span>Let's Collaborate</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Ready to Build a High-Growth{' '}
            <span className="font-serif-accent font-normal italic text-stone-700">
              Social Presence?
            </span>
          </h2>
          <p className="text-stone-600 text-lg leading-relaxed">
            Whether you need turnkey social media management, a viral short-form video sprint, or a bespoke content audit, let’s explore how we can elevate your brand.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Booking Card */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xs">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400 block mb-1">
                  Direct Contact
                </span>
                <h3 className="text-xl font-bold text-stone-900">
                  {profile.name}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  {profile.role} • {profile.location}
                </p>
              </div>

              {/* Copy Email Box */}
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                <span className="text-[11px] font-semibold text-stone-500 block">
                  Direct Email Address
                </span>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-stone-900 truncate font-mono">
                    {profile.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-stone-700 hover:text-stone-950 transition-colors shrink-0 cursor-pointer text-xs font-semibold flex items-center gap-1.5"
                    title="Copy email to clipboard"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700 text-[11px]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="text-[11px]">Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Guarantees & Working Terms */}
              <div className="space-y-3 pt-2 text-xs text-stone-600">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-stone-900 shrink-0" />
                  <span><strong>Response Time:</strong> Replies within 24 business hours.</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-stone-900 shrink-0" />
                  <span><strong>Client Cap:</strong> Limited active clients per quarter to ensure focused execution.</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-stone-900 shrink-0" />
                  <span><strong>Bespoke Roadmap:</strong> Includes a free 20-minute strategic discovery call.</span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xs">
              
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in duration-300">
                  <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900">Inquiry Received!</h3>
                  <p className="text-stone-600 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. I have received your project details and will review your requirements and respond within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2.5 bg-stone-900 text-stone-50 text-xs font-bold uppercase tracking-wider rounded-full hover:bg-stone-800 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div>
                    <h3 className="text-xl font-bold text-stone-900">
                      Project Inquiry Form
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">
                      Fill out your business goals below to receive a personalized proposal and timeline.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="block text-xs font-bold text-stone-700">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="block text-xs font-bold text-stone-700">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="sarah@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="company" className="block text-xs font-bold text-stone-700">
                        Business / Brand Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Apex Realty / Boutique Co."
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="service" className="block text-xs font-bold text-stone-700">
                        Service of Interest
                      </label>
                      <select
                        id="service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all"
                      >
                        <option value="Full-Service Social Media Management">Full-Service Social Media Management</option>
                        <option value="Short-Form Video Strategy & Production">Short-Form Video Strategy & Production</option>
                        <option value="Organic Growth & Distribution Strategy">Organic Growth & Distribution Strategy</option>
                        <option value="Real Estate & Local Business Growth Suite">Real Estate & Local Business Growth Suite</option>
                        <option value="Social Media & Content Audit Sprint">Social Media & Content Audit Sprint</option>
                        <option value="Custom Consultation Package">Custom Consultation Package</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="timeline" className="block text-xs font-bold text-stone-700">
                        Target Timeline
                      </label>
                      <select
                        id="timeline"
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all"
                      >
                        <option value="Immediately (This Week)">Immediately (This Week)</option>
                        <option value="Within 2-4 weeks">Within 2-4 weeks</option>
                        <option value="Next Quarter">Next Quarter</option>
                        <option value="Just Exploring / Diagnostic">Just Exploring / Diagnostic</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="budget" className="block text-xs font-bold text-stone-700">
                        Estimated Monthly Budget
                      </label>
                      <select
                        id="budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all"
                      >
                        {budgetOptions.map((range) => {
                          const label = range.length === 1
                            ? `${formatBudgetPrice(range[0])}+ / month`
                            : `${formatBudgetPrice(range[0])} - ${formatBudgetPrice(range[1])} / month`;
                          return <option key={label} value={label}>{label}</option>;
                        })}
                        <option value="One-Time Strategy Sprint">One-Time Strategy Sprint</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block text-xs font-bold text-stone-700">
                      Tell Me About Your Business & Current Social Presence *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="What is your current Instagram/TikTok handle, what are your biggest bottlenecks, and what goals would you like to achieve in the next 90 days?"
                      className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-stone-50 py-4 px-6 rounded-xl text-sm font-bold uppercase tracking-wider transition-all shadow-md active:scale-98 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Submitting Inquiry...</span>
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-stone-500">
                    Your details will remain strictly confidential. No spam, ever.
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
