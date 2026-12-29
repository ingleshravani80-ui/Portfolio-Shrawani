import React, { useState } from 'react';
import { CaseStudy, ServiceCategory } from '../types';
import { 
  Filter, ArrowUpRight, CheckCircle2, Building, MapPin, 
  Sparkles, TrendingUp, Layers, Eye, Users, UserPlus, Share2, 
  Bookmark, Heart, ArrowRight
} from 'lucide-react';
import { ProjectModal } from './ProjectModal';

interface PortfolioGridProps {
  caseStudies: CaseStudy[];
  onSelectService?: (serviceName: string) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Social Media Management',
  'Content Strategy & Video',
  'Real Estate & Local Business',
  'Organic Growth & Distribution'
];

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({ 
  caseStudies,
  onSelectService 
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');
  const [activeModalStudy, setActiveModalStudy] = useState<CaseStudy | null>(null);

  // Filter projects by category
  const filteredStudies = selectedCategory === 'All'
    ? caseStudies
    : caseStudies.filter(study => study.category === selectedCategory);

  return (
    <section id="work" className="py-20 md:py-28 bg-[#F6F1E7] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
            <span className="w-1.5 h-1.5 rounded-full bg-stone-900"></span>
            <span>Case Studies & Frameworks</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Curated Work &{' '}
            <span className="font-serif-accent font-normal italic text-stone-700">
              Growth Case Studies.
            </span>
          </h2>
          <p className="text-stone-600 text-lg leading-relaxed">
            Filter through verified campaigns, content playbooks, and strategic distribution systems designed for measurable engagement.
          </p>
        </div>

        {/* Interactive Filter Bar */}
        <div className="mb-10 flex items-center justify-between flex-wrap gap-4 border-b border-stone-200/80 pb-5">
          <div className="flex items-center gap-2 text-xs font-bold text-stone-400 uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter By Service:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const count = category === 'All' 
                ? caseStudies.length 
                : caseStudies.filter(s => s.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-stone-900 text-white shadow-xs scale-102'
                      : 'bg-white text-stone-600 hover:text-stone-950 border border-stone-200/90 hover:border-stone-300'
                  }`}
                >
                  <span>{category}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-stone-700 text-stone-200' : 'bg-stone-100 text-stone-500'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              className={`bg-white border rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all hover:shadow-sm ${
                study.isFeatured 
                  ? 'border-stone-900/40 ring-1 ring-stone-900/10 shadow-xs' 
                  : 'border-stone-200 hover:border-stone-300'
              }`}
            >
              <div className="space-y-6">
                
                {/* Badges Row */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-semibold text-stone-600 bg-stone-100 px-3 py-1 rounded-full border border-stone-200/60">
                    {study.category}
                  </span>
                  
                  {study.isFeatured && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                      <Sparkles className="w-3 h-3 text-emerald-600" />
                      <span>Featured Real-Estate Case</span>
                    </span>
                  )}
                </div>

                {/* Client & Title */}
                <div>
                  <div className="flex items-center gap-2 text-xs text-stone-500 font-medium mb-1">
                    <Building className="w-3.5 h-3.5 text-stone-400" />
                    <span>{study.client}</span>
                    <span>•</span>
                    <span>{study.clientLocation}</span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-stone-900 leading-snug">
                    {study.title}
                  </h3>
                  
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                    {study.summary}
                  </p>
                </div>

                {/* Metrics Highlight */}
                {study.metrics && study.metrics.length > 0 && (
                  <div className="p-4 rounded-xl bg-stone-50 border border-stone-100">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-2">
                      Key Verified Results
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {study.metrics.slice(0, 2).map((metric, i) => (
                        <div key={i} className="space-y-0.5">
                          <span className="text-xs text-stone-500 font-medium">{metric.label}</span>
                          <div className="text-lg font-extrabold text-stone-900 tracking-tight">
                            {metric.value}
                          </div>
                          <span className="text-[10px] text-stone-400 leading-tight block">{metric.subtext}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Deliverables tags */}
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-400 block">
                    Execution Highlights
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {study.deliverables.map((deliv, idx) => (
                      <span 
                        key={idx} 
                        className="text-[11px] font-medium text-stone-700 bg-stone-50 border border-stone-200/80 px-2.5 py-1 rounded-md"
                      >
                        {deliv}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Card Footer Actions */}
              <div className="pt-6 mt-6 border-t border-stone-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModalStudy(study)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-900 hover:text-stone-700 underline uppercase tracking-wider cursor-pointer"
                >
                  <span>Read Strategy Deep-Dive</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {study.isFeatured && (
                  <a
                    href="#featured-case-study"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 hover:text-stone-900"
                  >
                    <span>View Full Analytics</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>

        {/* Empty filter fallback */}
        {filteredStudies.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-stone-200 p-8">
            <p className="text-stone-500 text-sm">No case studies found for this category.</p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-3 text-xs font-bold text-stone-900 underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Project Detail Modal */}
      {activeModalStudy && (
        <ProjectModal
          caseStudy={activeModalStudy}
          onClose={() => setActiveModalStudy(null)}
          onSelectService={onSelectService}
        />
      )}
    </section>
  );
};
