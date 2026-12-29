/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { initialProfileData, skillsData, servicesData, caseStudiesData } from './data/portfolioData';
import { PortfolioProfile } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { FeaturedCaseStudy } from './components/FeaturedCaseStudy';
import { Services } from './components/Services';
import { PortfolioGrid } from './components/PortfolioGrid';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Currency } from './currency';

export default function App() {
  const [profile] = useState<PortfolioProfile>(initialProfileData);

  const [selectedService, setSelectedService] = useState<string>('Full-Service Social Media Management');
  const [currency, setCurrency] = useState<Currency>(() => {
    const savedCurrency = localStorage.getItem('portfolio_currency');
    return savedCurrency === 'INR' || savedCurrency === 'AED' ? savedCurrency : 'USD';
  });

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCurrencyChange = (newCurrency: Currency) => {
    setCurrency(newCurrency);
    localStorage.setItem('portfolio_currency', newCurrency);
  };

  // Subtle entry movement; content remains accessible with JavaScript off
  // or reduced motion enabled, and original component state is unchanged.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.animate([
          { opacity: 0.45, transform: 'translateY(16px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 470, easing: 'cubic-bezier(.2,.75,.2,1)' });
        observer.unobserve(target);
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('main section:not(#hero) h2').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Find the featured case study (Axispoint Homes)
  const featuredCaseStudy = caseStudiesData.find(c => c.isFeatured) || caseStudiesData[0];

  return (
    <div className="min-h-screen bg-[#F6F1E7] text-stone-900 selection:bg-stone-900 selection:text-stone-50 flex flex-col justify-between">
      
      {/* Fixed Navigation */}
      <Navbar 
        profile={profile} 
        currency={currency}
        onCurrencyChange={handleCurrencyChange}
      />

      {/* Main Content Flow */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <Hero profile={profile} />

        {/* About Section */}
        <About profile={profile} />

        {/* Featured Case Study (Axispoint Homes Dubai Real Estate) */}
        <FeaturedCaseStudy 
          caseStudy={featuredCaseStudy}
          onSelectService={handleSelectService}
        />

        {/* Services Section */}
        <Services 
          services={servicesData} 
          onSelectService={handleSelectService}
          currency={currency}
        />

        {/* Work / Portfolio with Interactive Filtering */}
        <PortfolioGrid 
          caseStudies={caseStudiesData}
          onSelectService={handleSelectService}
        />

        {/* Skills Section */}
        <Skills 
          skillsData={skillsData} 
        />

        {/* Contact Section */}
        <Contact 
          profile={profile} 
          selectedService={selectedService}
          currency={currency}
        />

      </main>

      {/* Footer */}
      <Footer profile={profile} />

    </div>
  );
}
