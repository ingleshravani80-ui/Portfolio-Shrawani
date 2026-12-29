import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { Currency, currencyRates, formatPrice } from '../currency';

interface WebsitePlan {
  name: string;
  priceInInr: number;
  pricePrefix?: string;
  description: string;
  highlights: string[];
  included: string[];
  whoShouldChoose: string;
  popular?: boolean;
}

interface WebsitePlansModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInquire: (serviceTitle: string) => void;
  currency: Currency;
}

const landingPageFeatures = [
  'One custom-designed page with up to 6–8 sections',
  'Modern, mobile-friendly design',
  'Professional presentation of your business, services, or products',
  'Contact form and WhatsApp integration',
  'Social media links',
  'Basic SEO to help search engines understand the website',
  'Basic website content arrangement using information provided by the client',
  'Website launch and 15 days of post-launch support',
  'Up to 2 rounds of revisions',
];

const businessFeatures = [
  'Up to 5 custom-designed pages',
  'Home, About, Services, Portfolio, and Contact pages, customized to the business',
  'Professional branding and mobile-friendly design',
  'Contact form, WhatsApp integration, and social media links',
  'Google Maps integration where relevant',
  'Basic SEO to help improve website visibility on search engines',
  'Clear page headings, descriptions, and relevant internal links',
  'Website content arrangement and refinement using information provided by the client',
  'Website launch and 30 days of post-launch support',
  'Up to 2 rounds of revisions',
];

const plans: WebsitePlan[] = [
  {
    name: 'Landing Page Website',
    priceInInr: 15000,
    description: 'A professional one-page website for freelancers, consultants, personal brands, and small businesses.',
    highlights: ['One page with up to 6–8 sections', 'Contact form and WhatsApp', '15 days of post-launch support'],
    included: landingPageFeatures,
    whoShouldChoose: 'A focused, professional online presence for a service, personal brand, or small business.',
  },
  {
    name: 'Business Website',
    priceInInr: 30000,
    pricePrefix: 'Starting at',
    description: 'A complete professional website for businesses that need more space to showcase their services and build trust with customers.',
    highlights: ['Up to 5 custom-designed pages', 'Professional branding and mobile-friendly design', '30 days of post-launch support'],
    included: businessFeatures,
    whoShouldChoose: 'A multi-page website to introduce your business, explain your services, and build customer trust.',
    popular: true,
  },
  {
    name: 'SEO-Ready Business Website',
    priceInInr: 45000,
    pricePrefix: 'Starting at',
    description: 'A professional website designed with a stronger foundation for attracting relevant visitors through Google searches.',
    highlights: ['Up to 7 pages', 'Keyword research and SEO-focused content planning', '3 rounds of revisions'],
    included: [
      'Everything included in the Business Website package',
      'Up to 7 pages in total',
      'Two additional pages focused on relevant services, locations, or customer search needs',
      'Keyword research to understand what potential customers are searching for',
      'SEO-focused content planning for the agreed pages',
      'Search-friendly page headings, descriptions, and content structure',
      'Relevant internal links and image optimization',
      'Basic technical and mobile-friendliness checks',
      'Website launch and 30 days of post-launch support',
      'Up to 3 rounds of revisions',
    ],
    whoShouldChoose: 'A larger business website with additional pages planned around relevant customer searches.',
  },
];

export const WebsitePlansModal: React.FC<WebsitePlansModalProps> = ({
  isOpen,
  onClose,
  onInquire,
  currency,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<WebsitePlan | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setSelectedPlan(null);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleInquire = () => {
    onClose();
    onInquire('Website Development');
  };

  const formatPlanPrice = (priceInInr: number) =>
    formatPrice((priceInInr / currencyRates.INR) * currencyRates[currency], currency);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="bg-white border border-stone-200 rounded-2xl w-full max-w-7xl max-h-[calc(100vh-2rem)] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="website-plans-title"
      >
        <div className="flex items-start justify-between gap-4 p-6 border-b border-stone-200 bg-stone-50/70 sm:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Website Development</p>
            <h2 id="website-plans-title" className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
              {selectedPlan ? selectedPlan.name : 'Choose your website plan'}
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              {selectedPlan ? 'Everything included in this plan.' : 'Clear, professional foundations for your online presence.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-900 hover:bg-stone-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 transition-colors shrink-0"
            aria-label="Close website plans"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 lg:p-8 max-h-[calc(100vh-13rem)] overflow-y-auto">
          {selectedPlan ? (
            <div className="max-w-3xl mx-auto">
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-stone-600 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 rounded-lg mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to all plans
              </button>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
                <p className="text-sm text-stone-600 max-w-xl">{selectedPlan.description}</p>
                <p className="text-2xl font-extrabold text-stone-900 shrink-0">
                  {selectedPlan.pricePrefix && `${selectedPlan.pricePrefix} `}
                  {formatPlanPrice(selectedPlan.priceInInr)}
                </p>
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 mb-4">What's Included</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedPlan.included.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-stone-900 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
                {plans.map((plan) => (
                <article
                  key={plan.name}
                  className={`relative flex flex-col rounded-2xl border p-5 sm:p-6 ${plan.popular ? 'border-stone-900 shadow-md' : 'border-stone-200 shadow-2xs'}`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-5 inline-flex items-center rounded-full bg-stone-900 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-50">
                      Most Popular
                    </span>
                  )}
                  <div className="mb-5">
                    <h3 className="text-xl font-bold text-stone-900">{plan.name}</h3>
                    <p className="mt-3 text-2xl font-extrabold text-stone-900">
                      {plan.pricePrefix && <span className="block text-sm font-semibold text-stone-500">{plan.pricePrefix}</span>}
                      {formatPlanPrice(plan.priceInInr)}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600">{plan.description}</p>
                  </div>
                  <div className="border-t border-stone-200 pt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Key Highlights</p>
                    <ul className="space-y-2.5">
                      {plan.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2 text-sm text-stone-700">
                          <CheckCircle2 className="w-4 h-4 text-stone-900 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5 border-t border-stone-200 pt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Who should choose this?</p>
                    <p className="text-sm leading-relaxed text-stone-600">{plan.whoShouldChoose}</p>
                  </div>
                  <div className="mt-auto pt-6 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedPlan(plan)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-stone-100 text-stone-900 border border-stone-300 py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
                    >
                      <span>View Full Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleInquire}
                      className="w-full inline-flex items-center justify-center gap-2 bg-stone-900 text-stone-50 hover:bg-stone-800 py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2"
                    >
                      <span>Get Started</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
                ))}
              </div>
              <aside className="mt-6 rounded-xl border border-stone-200 bg-stone-50 p-4 sm:p-5">
                <h3 className="text-sm font-bold text-stone-900">A quick note about website costs</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-600">
                  Our package prices cover website design and development as described. Domain registration, hosting, paid themes, plugins, and other third-party services are charged separately unless specifically included in your project quote.
                </p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-600">
                  Website content is prepared using information provided by the client. Extensive copywriting, additional pages, advanced functionality, and ongoing SEO support may require a separate quote.
                </p>
              </aside>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
