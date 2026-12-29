import React, { useState } from 'react';
import { SkillCategory } from '../types';
import { Compass, Video, TrendingUp, BarChart3, CheckCircle2, Sparkles, Cpu, Wrench } from 'lucide-react';

interface SkillsProps {
  skillsData: SkillCategory[];
}

export const Skills: React.FC<SkillsProps> = ({ skillsData }) => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass': return <Compass className="w-5 h-5 text-stone-900" />;
      case 'Video': return <Video className="w-5 h-5 text-stone-900" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-stone-900" />;
      case 'BarChart3': return <BarChart3 className="w-5 h-5 text-stone-900" />;
      default: return <Sparkles className="w-5 h-5 text-stone-900" />;
    }
  };

  return (
    <section id="skills" className="py-20 md:py-28 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
            <span className="w-1.5 h-1.5 rounded-full bg-stone-900"></span>
            <span>Core Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Specialized Skills &{' '}
            <span className="font-serif-accent font-normal italic text-stone-700">
              Technical Stack.
            </span>
          </h2>
          <p className="text-stone-600 text-lg leading-relaxed">
            A comprehensive overview of marketing architectures, creative editing suites, and organic distribution frameworks.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((category, idx) => (
            <div
              key={idx}
              className="bg-stone-50/70 border border-stone-200 rounded-2xl p-6 flex flex-col justify-between hover:border-stone-400/70 transition-colors shadow-2xs"
            >
              <div className="space-y-6">
                
                {/* Header Icon + Title */}
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center shadow-2xs">
                    {getIcon(category.iconName)}
                  </div>
                  <h3 className="font-bold text-base text-stone-900 leading-snug">
                    {category.category}
                  </h3>
                </div>

                {/* Sub Skills */}
                <div className="space-y-4 pt-2 border-t border-stone-200/80">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <h4 className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-stone-400"></span>
                        <span>{skill.name}</span>
                      </h4>
                      <p className="text-[11px] text-stone-600 leading-relaxed">
                        {skill.description}
                      </p>

                      {/* Tool Tags */}
                      <div className="flex flex-wrap gap-1 pt-1">
                        {skill.tools.map((tool, tIdx) => (
                          <span 
                            key={tIdx}
                            className="text-[10px] font-mono text-stone-600 bg-white border border-stone-200/80 px-2 py-0.5 rounded"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

              </div>

              {/* Bottom Badge */}
              <div className="pt-6 mt-4 border-t border-stone-200/60 text-[11px] font-semibold text-stone-400">
                Pillar {idx + 1} of 4
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Banner: Tech & Editing Toolkit */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-stone-900 text-stone-100 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <h4 className="font-bold text-white text-base">Production & Analytics Toolset</h4>
            <p className="text-xs text-stone-400 max-w-xl">
              Equipped with professional vertical mobile 4K rigs, industry-standard editing NLEs (Premiere / CapCut Pro), Meta Business Suite, and direct Instagram/TikTok analytics suites.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {['Meta Business Suite', 'Instagram Insights', 'CapCut Pro', 'Premiere Pro', 'Notion Strategy', 'Metricool'].map((tool, idx) => (
              <span 
                key={idx} 
                className="text-xs font-medium bg-stone-800 text-stone-300 px-3 py-1.5 rounded-lg border border-stone-700/80"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
