import React, { useState } from 'react';
import { ServiceItem } from '../types';
import { Currency, formatPrice, servicePrices } from '../currency';
import { ServicePlanModal } from './ServicePlanModal';
import { WebsitePlansModal } from './WebsitePlansModal';
import { 
  Layers, PlayCircle, Zap, Building2, 
  ArrowRight, Clock, UserCheck, Sparkles 
} from 'lucide-react';

interface ServicesProps {
  services: ServiceItem[];
  onSelectService: (serviceTitle: string) => void;
  currency: Currency;
}

export const Services: React.FC<ServicesProps> = ({ services, onSelectService, currency }) => {
  const [selectedPlan, setSelectedPlan] = useState<ServiceItem | null>(null);
  const [isWebsitePlansOpen, setIsWebsitePlansOpen] = useState(false);
  // Helper for dynamic icon
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-5 h-5 text-stone-900" />;
      case 'PlayCircle': return <PlayCircle className="w-5 h-5 text-stone-900" />;
      case 'Zap': return <Zap className="w-5 h-5 text-stone-900" />;
      case 'Building2': return <Building2 className="w-5 h-5 text-stone-900" />;
      default: return <Sparkles className="w-5 h-5 text-stone-900" />;
    }
  };

  const handleInquire = (serviceTitle: string) => {
    onSelectService(serviceTitle);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              <span className="w-1.5 h-1.5 rounded-full bg-stone-900"></span>
              <span>Tailored Solutions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
              Services Built to Attract & Convert{' '}
              <span className="font-serif-accent font-normal italic text-stone-700">
                Modern Buyers.
              </span>
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed">
              Every service package is structured to eliminate guesswork, deliver predictable content execution, and drive quantifiable business growth.
            </p>
          </div>

          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold bg-stone-100 text-stone-700 px-3.5 py-2 rounded-full border border-stone-200">
              <Clock className="w-3.5 h-3.5 text-stone-500" />
              <span>Flexible Monthly Retainers & Project Sprints</span>
            </span>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-stone-50/60 border border-stone-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-stone-400/80 transition-all hover:shadow-xs group"
            >
              <div className="space-y-6">
                
                {/* Top Row: Icon + Category Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-white border border-stone-200 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-semibold text-stone-600 bg-white border border-stone-200 px-3 py-1 rounded-full">
                    {service.category}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl font-bold text-stone-900 mb-2 group-hover:text-stone-950 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm font-bold text-stone-900 mb-2">
                    Starting at {formatPrice(servicePrices[service.id][currency], currency)}
                    <span className="text-xs font-medium text-stone-500"> / {service.priceUnit}</span>
                  </p>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Plan Details */}
                <div className="pt-2 border-t border-stone-200/80">
                  <button
                    type="button"
                    onClick={() => service.id === 'website-development'
                      ? setIsWebsitePlansOpen(true)
                      : setSelectedPlan(service)}
                    className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-stone-900 text-stone-900 hover:text-white border border-stone-300 hover:border-stone-900 py-3 px-4 rounded-xl text-sm font-semibold transition-all shadow-2xs cursor-pointer"
                  >
                    <span>{service.id === 'website-development' ? 'View Website Plans' : 'View Plan'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Timeline & Ideal Fit */}
                <div className="pt-2 space-y-2 text-xs text-stone-500 border-t border-stone-200/80">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                    <span><strong className="text-stone-700 font-semibold">Timeline:</strong> {service.timeline}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <UserCheck className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                    <span><strong className="text-stone-700 font-semibold">Ideal For:</strong> {service.idealFor}</span>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Small Business Advisory Note */}
        <div className="mt-12 p-6 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-bold text-stone-900 text-sm">Need a Custom Hybrid Scope?</h4>
            <p className="text-xs text-stone-600">
              Every small business has unique operational needs. We can configure a bespoke combination of video production and daily management.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-stone-900 text-stone-50 hover:bg-stone-800 px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap shadow-2xs"
          >
            <span>Request Custom Scope</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
      <ServicePlanModal
        service={selectedPlan}
        currency={currency}
        onClose={() => setSelectedPlan(null)}
        onInquire={handleInquire}
      />
      <WebsitePlansModal
        isOpen={isWebsitePlansOpen}
        onClose={() => setIsWebsitePlansOpen(false)}
        onInquire={handleInquire}
        currency={currency}
      />
    </section>
  );
};
