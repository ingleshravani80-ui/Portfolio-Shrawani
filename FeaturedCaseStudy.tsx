import React, { useState } from 'react';
import { CaseStudy } from '../types';
import { 
  TrendingUp, Users, UserPlus, Share2, Bookmark, Heart, 
  Eye, Compass, CheckCircle2, Play, Sparkles, ArrowRight,
  BarChart2, ShieldCheck, MapPin, Building, Smartphone, Lightbulb
} from 'lucide-react';

interface FeaturedCaseStudyProps {
  caseStudy: CaseStudy;
  onSelectService?: (serviceName: string) => void;
}

export const FeaturedCaseStudy: React.FC<FeaturedCaseStudyProps> = ({ 
  caseStudy,
  onSelectService
}) => {
  const [activeTab, setActiveTab] = useState<'metrics' | 'strategy' | 'anatomy'>('metrics');

  const reel = caseStudy.reelDetails;

  return (
    <section 
      id="featured-case-study" 
      className="py-20 md:py-28 bg-[#E5E9D9] border-b border-stone-200 relative overflow-hidden"
    >
      {/* Background Accent */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-900 text-stone-100 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{caseStudy.highlightBadge || "Featured Case Study"}</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight">
              {caseStudy.client}:{' '}
              <span className="font-serif-accent font-normal italic text-stone-700">
                Scaling Luxury Real Estate with Viral Short-Form Content
              </span>
            </h2>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-stone-600 pt-1">
              <span className="flex items-center gap-1.5 bg-white border border-stone-200 px-3 py-1.5 rounded-lg shadow-2xs">
                <Building className="w-3.5 h-3.5 text-stone-500" />
                <span>{caseStudy.client}</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white border border-stone-200 px-3 py-1.5 rounded-lg shadow-2xs">
                <MapPin className="w-3.5 h-3.5 text-stone-500" />
                <span>{caseStudy.clientLocation}</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white border border-stone-200 px-3 py-1.5 rounded-lg shadow-2xs">
                <Smartphone className="w-3.5 h-3.5 text-stone-500" />
                <span>Managed Social Media & Content</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={() => onSelectService?.('Real Estate & Local Business Growth Suite')}
              className="inline-flex items-center gap-2 bg-stone-900 text-stone-50 hover:bg-stone-800 px-6 py-3 rounded-full text-sm font-semibold transition-all shadow-sm active:scale-95"
            >
              <span>Get Similar Results</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Highlight Verified Metrics Grid (Exact Numbers as requested) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4 mb-10">
          
          <div className="bg-white border border-stone-200 p-4 rounded-xl shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between text-stone-400 mb-2">
              <span className="text-xs font-semibold text-stone-500">Views</span>
              <Eye className="w-4 h-4 text-stone-700" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                68,277
              </div>
              <p className="text-[11px] text-stone-500 mt-0.5">Total Reel views</p>
            </div>
          </div>

          <div className="bg-white border border-stone-200 p-4 rounded-xl shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between text-stone-400 mb-2">
              <span className="text-xs font-semibold text-stone-500">Viewers</span>
              <Users className="w-4 h-4 text-stone-700" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                55,213
              </div>
              <p className="text-[11px] text-stone-500 mt-0.5">Unique accounts reached</p>
            </div>
          </div>

          <div className="bg-white border border-stone-200 p-4 rounded-xl shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between text-stone-400 mb-2">
              <span className="text-xs font-semibold text-stone-500">New Follows</span>
              <UserPlus className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                849
              </div>
              <p className="text-[11px] text-stone-500 mt-0.5">Direct profile growth</p>
            </div>
          </div>

          <div className="bg-white border border-stone-200 p-4 rounded-xl shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between text-stone-400 mb-2">
              <span className="text-xs font-semibold text-stone-500">Shares</span>
              <Share2 className="w-4 h-4 text-stone-700" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                2,276
              </div>
              <p className="text-[11px] text-stone-500 mt-0.5">Peer shares & DMs</p>
            </div>
          </div>

          <div className="bg-white border border-stone-200 p-4 rounded-xl shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between text-stone-400 mb-2">
              <span className="text-xs font-semibold text-stone-500">Saves</span>
              <Bookmark className="w-4 h-4 text-stone-700" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                413
              </div>
              <p className="text-[11px] text-stone-500 mt-0.5">High-intent bookmarks</p>
            </div>
          </div>

          <div className="bg-white border border-stone-200 p-4 rounded-xl shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between text-stone-400 mb-2">
              <span className="text-xs font-semibold text-stone-500">Reactions</span>
              <Heart className="w-4 h-4 text-rose-500" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                2,229
              </div>
              <p className="text-[11px] text-stone-500 mt-0.5">Likes & interactions</p>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-3 lg:col-span-1 bg-stone-900 text-stone-50 p-4 rounded-xl shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between text-stone-400 mb-2">
              <span className="text-xs font-semibold text-stone-300">Non-Followers</span>
              <Compass className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 tracking-tight">
                94%
              </div>
              <p className="text-[11px] text-stone-400 mt-0.5">Viral discovery rate</p>
            </div>
          </div>

        </div>

        {/* Interactive Breakdown Container */}
        <div className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
          
          {/* Sub Navigation / Tabs */}
          <div className="flex border-b border-stone-200 bg-stone-50/70 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('metrics')}
              className={`px-6 py-4 text-sm font-bold transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                activeTab === 'metrics'
                  ? 'text-stone-900 bg-white border-b-2 border-stone-900 -mb-px'
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100/60'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              <span>Verified Analytics Breakdown</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('anatomy')}
              className={`px-6 py-4 text-sm font-bold transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                activeTab === 'anatomy'
                  ? 'text-stone-900 bg-white border-b-2 border-stone-900 -mb-px'
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100/60'
              }`}
            >
              <Play className="w-4 h-4" />
              <span>Anatomy of The Viral Reel</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('strategy')}
              className={`px-6 py-4 text-sm font-bold transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                activeTab === 'strategy'
                  ? 'text-stone-900 bg-white border-b-2 border-stone-900 -mb-px'
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100/60'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              <span>Strategy & Takeaways</span>
            </button>
          </div>

          {/* Tab 1: Verified Analytics Breakdown */}
          {activeTab === 'metrics' && (
            <div className="p-6 sm:p-8 md:p-10 space-y-8 animate-in fade-in duration-200">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Visual Discovery Breakdown */}
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-stone-900">
                      Algorithmic Discovery vs. Existing Follower Reach
                    </h3>
                    <p className="text-sm text-stone-600 mt-1">
                      The primary objective was to expand Axispoint Homes beyond existing brand followers into the global luxury buyer ecosystem.
                    </p>
                  </div>

                  {/* Progress / Ratio Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-stone-700">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600"></span>
                        <span>Non-Followers (Viral Discovery)</span>
                      </span>
                      <span className="font-bold text-stone-900">94% (51,900 accounts)</span>
                    </div>

                    <div className="w-full h-4 bg-stone-100 rounded-full overflow-hidden flex border border-stone-200">
                      <div className="bg-emerald-600 h-full w-[94%]" title="94% Non-Followers" />
                      <div className="bg-stone-400 h-full w-[6%]" title="6% Followers" />
                    </div>

                    <div className="flex justify-between text-[11px] text-stone-500 pt-1">
                      <span>94% Discovered via Explore & Reels Tab</span>
                      <span>6% Existing Followers</span>
                    </div>
                  </div>

                  {/* Ratio Insights */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                      <span className="text-xs text-stone-500 font-medium block">Share-to-Like Ratio</span>
                      <span className="text-xl font-bold text-stone-900">1.02 : 1</span>
                      <p className="text-[11px] text-stone-500 mt-1">
                        2,276 shares vs 2,229 likes — an unusually high virality velocity metric indicating intense peer sharing.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                      <span className="text-xs text-stone-500 font-medium block">Conversion to Follows</span>
                      <span className="text-xl font-bold text-stone-900">+849 Follows</span>
                      <p className="text-[11px] text-stone-500 mt-1">
                        1 in every ~65 viewers clicked through and followed Axispoint Homes directly from the video.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Simulated Authentic Insights Dashboard Card */}
                <div className="lg:col-span-6">
                  <div className="bg-stone-950 text-stone-100 rounded-2xl p-6 sm:p-7 border border-stone-800 shadow-xl space-y-6">
                    <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                      <div>
                        <span className="text-xs uppercase font-mono tracking-wider text-stone-400">Reel Insights Audit</span>
                        <h4 className="text-lg font-bold text-white mt-0.5">Axispoint Homes Dubai</h4>
                      </div>
                      <span className="text-xs font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2.5 py-1 rounded-md">
                        Organic Content
                      </span>
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-2 border-b border-stone-900">
                        <span className="text-sm text-stone-400">Total Plays & Views</span>
                        <span className="text-base font-bold text-white font-mono">68,277</span>
                      </div>

                      <div className="flex justify-between items-center py-2 border-b border-stone-900">
                        <span className="text-sm text-stone-400">Accounts Reached (Viewers)</span>
                        <span className="text-base font-bold text-white font-mono">55,213</span>
                      </div>

                      <div className="flex justify-between items-center py-2 border-b border-stone-900">
                        <span className="text-sm text-stone-400">Shares (DM & Stories)</span>
                        <span className="text-base font-bold text-white font-mono">2,276</span>
                      </div>

                      <div className="flex justify-between items-center py-2 border-b border-stone-900">
                        <span className="text-sm text-stone-400">Likes / Reactions</span>
                        <span className="text-base font-bold text-white font-mono">2,229</span>
                      </div>

                      <div className="flex justify-between items-center py-2 border-b border-stone-900">
                        <span className="text-sm text-stone-400">Profile Follows Generated</span>
                        <span className="text-base font-bold text-emerald-400 font-mono">+849</span>
                      </div>

                      <div className="flex justify-between items-center py-2">
                        <span className="text-sm text-stone-400">Saved to Collections</span>
                        <span className="text-base font-bold text-white font-mono">413</span>
                      </div>
                    </div>

                    <div className="pt-2 text-xs text-stone-400 bg-stone-900/60 p-3 rounded-lg border border-stone-800/80 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Campaign managed and content directed by Digital Marketing Specialist.</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* Tab 2: Anatomy of The Viral Reel */}
          {activeTab === 'anatomy' && (
            <div className="p-6 sm:p-8 md:p-10 space-y-8 animate-in fade-in duration-200">
              <div className="max-w-3xl">
                <h3 className="text-xl font-bold text-stone-900">
                  The Retention Architecture: How The Reel Was Built
                </h3>
                <p className="text-sm text-stone-600 mt-1">
                  Breaking down the 4 strategic components that drove 94% non-follower distribution and sustained viewer completion.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="p-5 rounded-xl border border-stone-200 bg-stone-50/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-stone-500">00:00 — 00:02</span>
                    <span className="text-xs font-semibold bg-stone-200/80 text-stone-800 px-2 py-0.5 rounded">
                      Step 1: Visual Interrupt Hook
                    </span>
                  </div>
                  <h4 className="font-bold text-stone-900 text-base">The 1.8s Non-Standard Reveal</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Instead of a generic agent greeting or standard doorway shot, the video opened mid-motion on a floating architectural cantilever feature in Dubai, immediately provoking visual curiosity.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-stone-200 bg-stone-50/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-stone-500">00:02 — 00:14</span>
                    <span className="text-xs font-semibold bg-stone-200/80 text-stone-800 px-2 py-0.5 rounded">
                      Step 2: Micro-Pacing & Audio Sync
                    </span>
                  </div>
                  <h4 className="font-bold text-stone-900 text-base">1.1-Second Cut Frequency</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Pacing each scene transition exactly to subtle rhythmic beats kept the viewer’s brain actively resetting focus, drastically reducing the typical 3-second drop-off curve.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-stone-200 bg-stone-50/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-stone-500">00:14 — 00:20</span>
                    <span className="text-xs font-semibold bg-stone-200/80 text-stone-800 px-2 py-0.5 rounded">
                      Step 3: Save-Triggering Specs
                    </span>
                  </div>
                  <h4 className="font-bold text-stone-900 text-base">High-Intent Value Overlays</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Displayed pricing brackets, square footage, and Dubai location landmarks on screen in clean editorial typography, prompting 413 users to save the video for future reference.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-stone-200 bg-stone-50/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-stone-500">00:20 — 00:24</span>
                    <span className="text-xs font-semibold bg-stone-200/80 text-stone-800 px-2 py-0.5 rounded">
                      Step 4: Seamless Loop & Follow CTA
                    </span>
                  </div>
                  <h4 className="font-bold text-stone-900 text-base">Infinite Replay & Bio Prompt</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    The final frame blended seamlessly into the first audio beat, driving repeat replay loops while the caption directed viewers to follow Axispoint Homes for off-market Dubai listings.
                  </p>
                </div>

              </div>
            </div>
          )}

          {/* Tab 3: Strategy & Takeaways */}
          {activeTab === 'strategy' && (
            <div className="p-6 sm:p-8 md:p-10 space-y-8 animate-in fade-in duration-200">
              <div className="max-w-3xl">
                <h3 className="text-xl font-bold text-stone-900">
                  How This Applies to Your Small Business
                </h3>
                <p className="text-sm text-stone-600 mt-1">
                  The principles behind Axispoint Homes’ viral success are directly applicable to local businesses, professional firms, and boutique brands.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-stone-50 border border-stone-200 p-6 rounded-xl space-y-2">
                  <span className="text-xs font-bold text-stone-900 uppercase tracking-wider block">01. Stop Selling, Start Hooking</span>
                  <h4 className="font-bold text-stone-900 text-base">Lead with Visual Curiosities</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Viewers scroll in autopilot. Showing the most intriguing 2-second element of your product or service breaks the scroll instantly.
                  </p>
                </div>

                <div className="bg-stone-50 border border-stone-200 p-6 rounded-xl space-y-2">
                  <span className="text-xs font-bold text-stone-900 uppercase tracking-wider block">02. Design for the Share</span>
                  <h4 className="font-bold text-stone-900 text-base">Make Content Shareable</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    2,276 shares occurred because the video offered aspirational value that viewers felt compelled to forward to their partners and friend groups.
                  </p>
                </div>

                <div className="bg-stone-50 border border-stone-200 p-6 rounded-xl space-y-2">
                  <span className="text-xs font-bold text-stone-900 uppercase tracking-wider block">03. Build Inbound Funnels</span>
                  <h4 className="font-bold text-stone-900 text-base">Turn Reach Into Profile Equity</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Gaining 849 followers from one asset requires an optimized profile bio that makes it effortless for new viewers to hit follow immediately.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-stone-500 font-medium">
                  Ready to deploy high-retention short-form video for your brand?
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-bold text-stone-900 hover:text-stone-700 underline uppercase tracking-wider"
                >
                  <span>Book a Consultation Session</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
