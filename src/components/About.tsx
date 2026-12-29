import React from 'react';
import { PortfolioProfile } from '../types';
import { Target, Compass, Sparkles, CheckCircle2, Award, Zap, ArrowRight } from 'lucide-react';

interface AboutProps {
  profile: PortfolioProfile;
}

export const About: React.FC<AboutProps> = ({ profile }) => {
  const pillars = [
    {
      title: "Data-Backed Content Architecture",
      description: "Every video concept, caption, and asset is engineered around audience retention curves, hook rate psychology, and algorithmic search intent.",
      icon: Target
    },
    {
      title: "Viral Non-Follower Discovery",
      description: "Specializing in cracking organic distribution algorithms to consistently place small businesses in front of high-intent potential buyers.",
      icon: Zap
    },
    {
      title: "Conversion Over Vanity Metrics",
      description: "Views and likes only matter if they convert into profile visits, saves, community trust, and direct inquiries for your products or services.",
      icon: Award
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Discovery & Market Gap Audit",
      description: "Analyzing your current social presence, competitor hook strategies, and high-intent buyer personas."
    },
    {
      number: "02",
      title: "Retention-Engineered Scripting",
      description: "Developing custom batch scripts with 3-second pattern interrupts, micro-pacing, and keyword optimization."
    },
    {
      number: "03",
      title: "High-Fidelity Production & Edit",
      description: "Polishing vertical assets with seamless audio cuts, dynamic text overlays, and sound design."
    },
    {
      number: "04",
      title: "Algorithmic Push & Inbound Funnel",
      description: "Deploying strategically with comment-to-DM triggers, profile SEO, and active community outreach."
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
            <span className="w-1.5 h-1.5 rounded-full bg-stone-900"></span>
            <span>About The Specialist</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Strategic digital marketing engineered for{' '}
            <span className="font-serif-accent font-normal italic text-stone-700">
              real-world business outcomes.
            </span>
          </h2>
          <p className="text-stone-600 text-lg leading-relaxed">
            {profile.shortBio}
          </p>
        </div>

        {/* Two-Column Bio & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          <div className="lg:col-span-7 space-y-6 text-stone-700 leading-relaxed text-base">
            {profile.fullBio.map((paragraph, index) => (
              <p key={index} className="text-stone-600">
                {paragraph}
              </p>
            ))}

            <div className="pt-4 flex flex-wrap gap-4">
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 flex-1 min-w-[200px]">
                <span className="block text-2xl font-bold text-stone-900">100%</span>
                <span className="text-xs text-stone-500 font-medium">Bespoke Strategy Tailored to Business Niche</span>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 flex-1 min-w-[200px]">
                <span className="block text-2xl font-bold text-stone-900">94%+</span>
                <span className="text-xs text-stone-500 font-medium">Non-Follower Reach on Flagship Campaigns</span>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 flex-1 min-w-[200px]">
                <span className="block text-2xl font-bold text-stone-900">End-to-End</span>
                <span className="text-xs text-stone-500 font-medium">From Script to Post & Monthly Reporting</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <h3 className="font-bold text-stone-900 text-lg">
                Core Strategic Principles
              </h3>
              
              <div className="space-y-5">
                {pillars.map((pillar, i) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center shrink-0 shadow-2xs text-stone-900">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-stone-900">{pillar.title}</h4>
                        <p className="text-xs text-stone-600 mt-1 leading-normal">{pillar.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-stone-200">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-bold text-stone-900 hover:text-stone-700 uppercase tracking-wider"
                >
                  <span>Discuss a Strategy for Your Brand</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Strategic Workflow */}
        <div className="pt-8 border-t border-stone-200">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-stone-900">
              The Client Collaboration Workflow
            </h3>
            <p className="text-sm text-stone-500 mt-1">
              How we take your brand from sporadic posting to a high-converting content machine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, idx) => (
              <div 
                key={idx} 
                className="bg-stone-50 border border-stone-200/80 rounded-xl p-6 relative hover:border-stone-300 transition-colors"
              >
                <span className="text-xs font-mono font-bold text-stone-400 block mb-3">
                  {step.number}
                </span>
                <h4 className="font-bold text-base text-stone-900 mb-2">
                  {step.title}
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
