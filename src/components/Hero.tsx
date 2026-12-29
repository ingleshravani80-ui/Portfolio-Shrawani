import React, { useEffect, useRef } from 'react';
import { PortfolioProfile } from '../types';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import './Hero.css';

interface HeroProps { profile: PortfolioProfile; }

export const Hero: React.FC<HeroProps> = ({ profile }) => {
  const stage = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const player = clip.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = stage.current;
      if (!el) return;
      const range = Math.max(1, el.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range));
      const eased = progress * progress * (3 - 2 * progress);
      el.style.setProperty('--progress', String(progress));
      el.style.setProperty('--eased', String(eased));
      if (!player || !Number.isFinite(player.duration) || player.seeking) return;
      if (media.matches) return;
      const target = progress * Math.max(0, player.duration - 0.05);
      if (Math.abs(target - player.currentTime) > 0.035) player.currentTime = target;
    };
    const request = () => { if (!raf) raf = requestAnimationFrame(update); };
    const ready = () => {
      if (media.matches && player && Number.isFinite(player.duration)) player.currentTime = Math.min(2.8, player.duration - .05);
      request();
    };
    player?.addEventListener('loadedmetadata', ready);
    player?.addEventListener('seeked', request);
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    media.addEventListener('change', ready);
    if (player && player.readyState >= 1) ready(); else request();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      player?.removeEventListener('loadedmetadata', ready);
      player?.removeEventListener('seeked', request);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      media.removeEventListener('change', ready);
    };
  }, []);

  return (
    <section id="hero" className="brand-hero border-b border-stone-200">
      <div className="portrait-stage" ref={stage}>
        <div className="portrait-sticky">
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="hero-eyebrow"><span className="hero-status-dot" />{profile.availability}</div>
              <p className="hero-role">{profile.role}</p>
              <h1 className="hero-name"><span>Shrawani</span><span>Ingle.</span></h1>
              <p className="hero-headline">Strategic Social Media &amp; Content That Drives Measurable Growth.</p>
              <p className="hero-description">{profile.heroSubheadline}</p>
              <div className="hero-actions">
                <a href="#work" id="hero-cta-view-work" className="hero-button hero-primary">View My Work <ArrowDown className="w-4 h-4" /></a>
                <a href="#contact" id="hero-cta-contact-me" className="hero-button hero-secondary">Contact Me <ArrowUpRight className="w-4 h-4" /></a>
              </div>
            </div>
            <div className="hero-media">
              <div className="portrait-frame">
                <video ref={clip} src="/scroll-portrait.mp4" poster="/scroll-portrait-poster.jpg" muted playsInline preload="auto" aria-label="Shrawani turning towards the camera in a garden" />
              </div>
              <div className="hero-media-note"><span>Creative mind. Strategic approach.</span><span className="hero-scroll-marker"><span /> Scroll to reveal</span></div>
            </div>
          </div>
          <div className="hero-progress" aria-hidden="true"><span /></div>
        </div>
      </div>
      <div className="hero-proof">
        <div className="hero-proof-header">
          <div>
            <span className="hero-proof-label">Featured case study · Verified results</span>
            <h2>Axispoint Homes</h2>
            <p>Dubai Luxury Real Estate Reel Campaign</p>
          </div>
          <a href="#featured-case-study" className="hero-proof-link">Explore Deep-Dive <ArrowUpRight className="w-4 h-4" /></a>
        </div>
        <div className="hero-proof-metrics">
          {[
            ['68,277','Total Views','Single Instagram Reel'],
            ['55,213','Unique Viewers','Distinct accounts reached'],
            ['94%','Non-Follower Rate','Viral algorithmic discovery'],
            ['+849','New Follows','Direct profile conversions'],
          ].map(([number,label,detail]) => <div key={label}><span>{label}</span><strong>{number}</strong><small>{detail}</small></div>)}
        </div>
        <div className="hero-focus">
          {['Short-Form Video Retention','Organic Algorithm Push','High-Ticket Local Lead Gen','Full-Funnel Management'].map(item => <span key={item}>{item}</span>)}
        </div>
      </div>
    </section>
  );
};
