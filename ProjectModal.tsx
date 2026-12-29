import React from 'react';
import { CaseStudy } from '../types';
import { 
  X, CheckCircle2, ArrowRight, Building, MapPin, 
  Sparkles, TrendingUp, ShieldCheck, Layers, Eye, Users, 
  UserPlus, Share2, Bookmark, Heart, Compass
} from 'lucide-react';

interface ProjectModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onSelectService?: (serviceName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ 
  caseStudy, 
  onClose,
  onSelectService 
}) => {
  if (!caseStudy) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="bg-white border border-stone-200 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl relative my-8 animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between p-6 border-b border-stone-200 bg-stone-50/70">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold bg-stone-900 text-stone-100 px-3 py-1 rounded-full">
              {caseStudy.category}
            </span>
            {caseStudy.isFeatured && (
              <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300 px-2.5 py-0.5 rounded-full">
                Featured Case Study
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-900 hover:bg-stone-200/60 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[75vh] overflow-y-auto">
          
          {/* Title & Metadata */}
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 mb-2">
              <span className="flex items-center gap-1 font-medium text-stone-700">
                <Building className="w-3.5 h-3.5" />
                {caseStudy.client}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {caseStudy.clientLocation}
              </span>
              <span>•</span>
              <span>{caseStudy.industry}</span>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
              {caseStudy.title}
            </h3>
            
            <p className="text-stone-600 text-base mt-2 leading-relaxed font-serif-accent italic">
              "{caseStudy.tagline}"
            </p>
          </div>

          {/* Metrics Highlight */}
          {caseStudy.metrics && caseStudy.metrics.length > 0 && (
            <div className="p-5 rounded-xl bg-stone-50 border border-stone-200 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block">
                Verified Outcome Metrics
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {caseStudy.metrics.slice(0, 4).map((m, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <span className="text-xs text-stone-500 font-medium block">{m.label}</span>
                    <span className="text-xl sm:text-2xl font-extrabold text-stone-900">{m.value}</span>
                    <span className="text-[11px] text-stone-400 block leading-tight">{m.subtext}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* The Strategic Challenge */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900">
              The Context & Challenge
            </h4>
            <p className="text-sm text-stone-600 leading-relaxed bg-stone-50/50 p-4 rounded-xl border border-stone-200/60">
              {caseStudy.challenge}
            </p>
          </div>

          {/* Strategy Executed */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900">
              Strategic Execution Framework
            </h4>
            <ul className="space-y-2.5">
              {caseStudy.strategy.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-stone-700">
                  <span className="w-5 h-5 rounded-full bg-stone-900 text-stone-100 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Deliverables Provided */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900">
              Core Deliverables
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {caseStudy.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-stone-700 bg-stone-50 p-2.5 rounded-lg border border-stone-200/80">
                  <CheckCircle2 className="w-4 h-4 text-stone-900 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-stone-200 bg-stone-50/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold text-stone-600 hover:text-stone-900 transition-colors"
          >
            Close Window
          </button>

          <a
            href="#contact"
            onClick={() => {
              onClose();
              if (onSelectService) {
                onSelectService(caseStudy.category);
              }
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-stone-900 text-stone-50 hover:bg-stone-800 px-6 py-2.5 rounded-full text-xs font-semibold shadow-sm transition-all"
          >
            <span>Inquire for Similar Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </div>
  );
};
