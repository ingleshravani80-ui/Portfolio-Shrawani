import React from 'react';
import { PortfolioProfile } from '../types';
import { ArrowUp, Sparkles } from 'lucide-react';

interface FooterProps {
  profile: PortfolioProfile;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-300 py-16 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-stone-800">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white text-stone-950 flex items-center justify-center font-bold text-xs tracking-tight">
                {profile.name.split(' ').map(n => n[0]).join('').slice(0, 3)}
              </div>
              <span className="font-bold text-white text-lg tracking-tight">
                {profile.name}
              </span>
            </div>

            <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
              {profile.role} helping small businesses and modern brands scale organic reach, viewer retention, and customer acquisition.
            </p>

            <div className="pt-2 text-xs text-stone-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>{profile.availability}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-7 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400 block">
              Quick Navigation
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <a href="#about" className="text-stone-300 hover:text-white transition-colors">About</a>
              <a href="#featured-case-study" className="text-stone-300 hover:text-white transition-colors">Case Study</a>
              <a href="#services" className="text-stone-300 hover:text-white transition-colors">Services</a>
              <a href="#work" className="text-stone-300 hover:text-white transition-colors">Portfolio</a>
              <a href="#skills" className="text-stone-300 hover:text-white transition-colors">Skills</a>
              <a href="#contact" className="text-stone-300 hover:text-white transition-colors">Contact</a>
            </div>
          </div>

        </div>

        {/* Bottom copyright & Back to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved. Portfolio built with high-fidelity performance.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
