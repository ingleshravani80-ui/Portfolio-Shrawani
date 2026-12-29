import React, { useState, useEffect } from 'react';
import { PortfolioProfile } from '../types';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { Currency } from '../currency';

interface NavbarProps {
  profile: PortfolioProfile;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ profile, currency, onCurrencyChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Featured Case Study', href: '#featured-case-study' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#F6F1E7]/90 backdrop-blur-md border-b border-stone-200/80 py-3.5 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand / Logo */}
          <a 
            href="#" 
            className="group flex items-center gap-2.5 text-left focus:outline-none min-w-0"
            id="nav-brand-link"
          >
            <div className="w-10 h-10 rounded-xl bg-stone-900 text-stone-50 flex items-center justify-center font-bold text-sm tracking-tight group-hover:bg-stone-800 transition-colors shadow-sm">
              {profile.name.split(' ').map(n => n[0]).join('').slice(0, 3)}
            </div>
            <div>
              <span className="block font-bold text-stone-900 text-sm sm:text-base leading-tight tracking-tight">
                {profile.name}
              </span>
              <span className="hidden sm:block text-xs font-medium text-stone-500 leading-tight">
                {profile.role}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1 bg-stone-100/80 border border-stone-200/60 p-1.5 rounded-full backdrop-blur-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 text-sm font-medium text-stone-600 hover:text-stone-950 rounded-full transition-colors hover:bg-white/80"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden xl:flex items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-stone-600 bg-stone-100 border border-stone-200 px-3 py-2 rounded-lg">
              <span>Currency</span>
              <select
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as Currency)}
                className="bg-transparent text-stone-900 font-bold focus:outline-none cursor-pointer"
                aria-label="Select currency"
              >
                <option value="USD">USD</option>
                <option value="INR">INR</option>
                <option value="AED">AED</option>
              </select>
            </label>
            <a
              href="#contact"
              id="nav-contact-cta"
              className="inline-flex items-center gap-2 bg-stone-900 text-stone-50 hover:bg-stone-800 px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow active:scale-95"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 xl:hidden">
            <select
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value as Currency)}
              className="bg-stone-100 border border-stone-200 rounded-lg px-2 py-2 text-xs font-bold text-stone-900 focus:outline-none"
              aria-label="Select currency"
            >
              <option value="USD">USD</option>
              <option value="INR">INR</option>
              <option value="AED">AED</option>
            </select>
            <button
              type="button"
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-stone-700 hover:text-stone-950 hover:bg-stone-100 transition-colors focus:outline-none"
              aria-label="Toggle menu" aria-expanded={mobileMenuOpen} aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div 
          id="mobile-nav-drawer"
          className="xl:hidden bg-[#F6F1E7] border-b border-stone-200 px-4 pt-3 pb-6 space-y-3 mt-2 shadow-lg animate-in slide-in-from-top-2 duration-200"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>{profile.availability}</span>
          </div>

          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-base font-medium text-stone-700 hover:text-stone-950 hover:bg-stone-100 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-stone-200">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-stone-900 text-stone-50 py-3 rounded-xl text-sm font-semibold shadow-sm"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
