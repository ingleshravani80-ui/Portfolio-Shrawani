import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { Currency, formatPrice, servicePrices } from '../currency';
import { ServiceItem } from '../types';

interface ServicePlanModalProps {
  service: ServiceItem | null;
  currency: Currency;
  onClose: () => void;
  onInquire: (serviceTitle: string) => void;
}

export const ServicePlanModal: React.FC<ServicePlanModalProps> = ({
  service,
  currency,
  onClose,
  onInquire,
}) => {
  useEffect(() => {
    if (!service) return;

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
  }, [service, onClose]);

  if (!service) return null;

  const handleInquire = () => {
    onClose();
    onInquire(service.title);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="bg-white border border-stone-200 rounded-2xl w-full max-w-xl max-h-[calc(100vh-2rem)] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-plan-title"
      >
        <div className="flex items-start justify-between gap-4 p-6 border-b border-stone-200 bg-stone-50/70 sm:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Service Plan</p>
            <h2 id="service-plan-title" className="text-2xl font-extrabold text-stone-900 tracking-tight">
              {service.title}
            </h2>
            <p className="mt-3 text-lg font-bold text-stone-900">
              Starting at {formatPrice(servicePrices[service.id][currency], currency)}
              <span className="text-sm font-medium text-stone-500"> / {service.priceUnit}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-900 hover:bg-stone-200/60 transition-colors shrink-0"
            aria-label="Close service plan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 max-h-[55vh] overflow-y-auto">
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 mb-4">What's Included</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-stone-700">
                <CheckCircle2 className="w-4 h-4 text-stone-900 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 border-t border-stone-200 bg-stone-50/70 sm:p-8">
          <button
            type="button"
            onClick={handleInquire}
            className="w-full inline-flex items-center justify-center gap-2 bg-stone-900 text-stone-50 hover:bg-stone-800 py-3 px-5 rounded-xl text-sm font-semibold transition-colors"
          >
            <span>Inquire About This Service</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
