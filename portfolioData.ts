import { PortfolioProfile, SkillCategory, ServiceItem, CaseStudy } from '../types';

export const initialProfileData: PortfolioProfile = {
  name: "Shrawani Vinod Ingle",
  role: "Digital Marketing & Social Media Specialist",
  location: "Available Globally / Remote & On-Site",
  availability: "Accepting New Client Engagements",
  heroHeadline: "Building high-converting organic reach & content systems for modern brands.",
  heroSubheadline: "I help small businesses, real-estate firms, and emerging brands turn passive social media viewers into qualified leads, loyal communities, and measurable revenue through data-backed content strategy.",
  email: "shrawaniiingle@gmail.com",
  shortBio: "Specializing in short-form video retention, organic algorithm distribution, and full-funnel social media management tailored for ambitious small businesses.",
  fullBio: [
    "As a Digital Marketing and Social Media Specialist, I bridge the gap between creative visual storytelling and rigorous performance analytics.",
    "Rather than chasing fleeting vanity metrics, my strategy focuses on building defensible organic distribution engines: retention-engineered short-form videos, hyper-targeted local positioning, and conversion-ready community touchpoints.",
    "From executing high-velocity viral campaigns in competitive luxury markets like Dubai real estate to structuring end-to-end multi-channel content pipelines, I partner directly with business owners and marketing leaders to achieve tangible growth."
  ],
  socials: [
    { platform: "Email", url: "mailto:shrawaniiingle@gmail.com", handle: "shrawaniiingle@gmail.com" }
  ]
};

export const skillsData: SkillCategory[] = [
  {
    category: "Social Media Strategy & Architecture",
    iconName: "Compass",
    skills: [
      {
        name: "Full-Funnel Content Planning",
        description: "Designing monthly multi-channel content calendars that balance awareness, consideration, and conversion.",
        tools: ["Notion", "Airtable", "Metricool", "Later"]
      },
      {
        name: "Audience & Competitor Mapping",
        description: "Uncovering market gaps, competitor hook analyses, and high-intent buyer personas for localized niches.",
        tools: ["Meta Business Suite", "TikTok Creative Center", "Sprout Social"]
      }
    ]
  },
  {
    category: "Short-Form Video & Creative Production",
    iconName: "Video",
    skills: [
      {
        name: "Retention-Engineered Scripting & Hooks",
        description: "Crafting first-3-second hooks, micro-pacing, and pattern interrupts to maximize non-follower completion rates.",
        tools: ["CapCut Pro", "Adobe Premiere", "Final Cut", "Descript"]
      },
      {
        name: "Visual Framing & Asset Direction",
        description: "Directing dynamic on-site property walkthroughs, brand showcases, and high-fidelity vertical mobile video.",
        tools: ["Mobile 4K HDR", "Gimbal Stabilization", "Wireless Audio"]
      }
    ]
  },
  {
    category: "Algorithm Distribution & Organic Growth",
    iconName: "TrendingUp",
    skills: [
      {
        name: "Non-Follower Viral Discovery",
        description: "Optimizing Reel/TikTok discoverability algorithms through audio trend selection, watch-time loops, and SEO keywords.",
        tools: ["Instagram Reels Algorithm", "YouTube Shorts Engine", "TikTok SEO"]
      },
      {
        name: "Save & Share Velocity Optimization",
        description: "Structuring high-utility and aspirational content angles that trigger direct saves and private group shares.",
        tools: ["Save-Rate Tracking", "DM Sharing Triggers", "Engagement Loops"]
      }
    ]
  },
  {
    category: "Analytics, Reporting & Lead Conversion",
    iconName: "BarChart3",
    skills: [
      {
        name: "In-Depth Performance Auditing",
        description: "Translating complex social metrics (hook rate, drop-off curves, reach-to-follower conversion) into actionable client reports.",
        tools: ["Instagram Insights", "Google Looker Studio", "Meta Ads Manager"]
      },
      {
        name: "Inbound Lead Funnel Architecture",
        description: "Building friction-free bio pathways, comment-to-DM automated triggers, and booking link sequences.",
        tools: ["ManyChat", "Bio Links", "Typeform", "Calendly"]
      }
    ]
  }
];

export const servicesData: ServiceItem[] = [
  {
    id: "social-management",
    title: "Full-Service Social Media Management",
    category: "Social Media Management",
    shortDescription: "Build a consistent and strategic social presence.",
    fullDescription: "A turnkey solution for business owners who need a consistent, high-standard digital presence without the overhead of an in-house department. I handle everything from monthly strategic calendar development and caption copywriting to asset scheduling, proactive community engagement, and comprehensive monthly performance audits.",
    deliverables: [
      "Instagram/Facebook content planning",
      "8-12 posts per month",
      "4-6 Reels per month",
      "Captions and CTA copy",
      "Hashtag and keyword research",
      "Content calendar",
      "Basic community management",
      "Monthly performance review",
      "Content optimization based on results"
    ],
    timeline: "Ongoing Monthly Retainer (3-Month Minimum)",
    idealFor: "Small-to-medium businesses, boutique agencies, and service providers seeking predictable organic brand elevation.",
    iconName: "Layers",
    priceUnit: "month"
  },
  {
    id: "short-form-reels",
    title: "Short-Form Video Strategy & Production",
    category: "Content Strategy & Video",
    shortDescription: "Create engaging short-form content designed for reach and retention.",
    fullDescription: "Short-form video is the single most powerful organic reach driver in digital marketing today. I structure end-to-end video campaigns tailored to capture the first 3 seconds, sustain viewer interest through dynamic micro-editing, and drive massive organic shareability.",
    deliverables: [
      "6-8 short-form videos",
      "Hook development",
      "Video concepts",
      "Short-form scripts",
      "Editing",
      "Captions/subtitles",
      "Platform-specific formatting",
      "CTA optimization",
      "Basic performance review"
    ],
    timeline: "Bi-Weekly or Monthly Batch Sprints",
    idealFor: "Real estate firms, founders, consultants, and brands with visual products or high-ticket services.",
    iconName: "PlayCircle",
    priceUnit: "project"
  },
  {
    id: "growth-distribution",
    title: "Organic Growth & Distribution Strategy",
    category: "Organic Growth & Distribution",
    shortDescription: "Build a stronger organic content and distribution strategy.",
    fullDescription: "Focused purely on expanding your reach beyond existing audiences. By diagnosing audience drop-off points, optimizing share-to-view ratios, and deploying algorithmic distribution triggers, we transform your profile into a high-visibility discovery asset.",
    deliverables: [
      "Instagram account/content audit",
      "Competitor research",
      "Content strategy",
      "Reel/content ideas",
      "Hook strategy",
      "Instagram SEO/keyword strategy",
      "Hashtag strategy",
      "Profile optimization recommendations",
      "Content distribution strategy",
      "Monthly optimization recommendations"
    ],
    timeline: "4-Week Intensive Sprint",
    idealFor: "Established brands stuck in engagement plateaus seeking an injection of high-intent organic discovery.",
    iconName: "Zap",
    priceUnit: "project"
  },
  {
    id: "real-estate-package",
    title: "Real Estate & Local Business Growth Suite",
    category: "Real Estate & Local Business",
    shortDescription: "A focused growth system for real estate and local businesses.",
    fullDescription: "Tested and proven in high-stakes markets such as Dubai real estate. This specialized suite combines luxury architectural storytelling, dynamic property walkthrough video formats, and localized buyer intent triggers.",
    deliverables: [
      "Social media strategy",
      "Content calendar",
      "Posts and Reels",
      "Property/business promotional content",
      "Local SEO recommendations",
      "Lead-generation content",
      "WhatsApp marketing strategy",
      "CTA and enquiry optimization",
      "Competitor research",
      "Monthly performance review",
      "Growth recommendations"
    ],
    timeline: "Monthly Retainer or Project-Based Showcase",
    idealFor: "Real estate brokers, luxury developments, boutique hospitality, and local high-ticket service companies.",
    iconName: "Building2",
    priceUnit: "project"
  },
  {
    id: "website-development",
    title: "Website Development",
    category: "Website Development",
    shortDescription: "Professional, mobile-friendly websites for freelancers, consultants, personal brands, and businesses.",
    fullDescription: "Professional websites designed around your business, services, and customer needs, with options for additional SEO-focused planning.",
    deliverables: [
      "Landing page, business website, and SEO-ready website options",
      "Mobile-friendly custom design",
      "Contact form and WhatsApp integration",
      "Website launch and post-launch support"
    ],
    timeline: "Project-Based Engagement",
    idealFor: "Freelancers, consultants, personal brands, and small businesses.",
    iconName: "Layers",
    priceUnit: "project"
  }
];

export const caseStudiesData: CaseStudy[] = [
  {
    id: "axispoint-homes-dubai",
    title: "Viral Organic Discovery & Audience Expansion in Dubai Real Estate",
    client: "Axispoint Homes",
    clientLocation: "Dubai, United Arab Emirates",
    industry: "Luxury & Prime Real Estate",
    category: "Real Estate & Local Business",
    tagline: "Generating 68,000+ views and 840+ new followers from a single strategic Instagram Reel.",
    summary: "Managed the social media content direction and short-form video strategy for Axispoint Homes, a premier Dubai real-estate firm. By shifting the content focus toward rapid visual pattern-interrupts and aspirational property pacing, one strategic Instagram Reel captured massive viral distribution with 94% of viewers coming from outside the existing follower base.",
    challenge: "The Dubai real estate market on social media is intensely saturated with generic agent walkthroughs that suffer from low retention and minimal algorithmic push outside of paid ads. Axispoint Homes needed an organic social media approach that could break through the noise, capture genuine international interest, and convert organic viewers into brand followers without relying on heavy advertising spend.",
    strategy: [
      "Hook Engineering: Designed a 1.8-second visual pattern interrupt highlighting an unexpected luxury design feature rather than a standard entryway, immediately securing initial viewer retention.",
      "Micro-Paced Editing: Structured 0.8 to 1.4-second cut intervals synced to subtle trending audio, maintaining watch-time momentum throughout the entire 24-second duration.",
      "Algorithmic Save & Share Triggers: Positioned the property pricing and lifestyle architectural specs in high-contrast text overlays, encouraging viewers to bookmark (save) the post and share with partners.",
      "Non-Follower SEO Targeting: Utilized localized Dubai property keywords, high-intent architectural hashtags, and targeted audio curation to trigger Instagram's explore and recommendation feeds."
    ],
    deliverables: [
      "End-to-end creative script & shot list development",
      "Vertical 4K video editing, color-grading & sound design",
      "Strategic copy & comment conversation starter hooks",
      "Performance metrics tracking and audience insight reporting"
    ],
    metrics: [
      {
        label: "Total Views",
        value: "68,277",
        subtext: "Total video plays achieved on single Reel",
        iconName: "Eye",
        highlight: true
      },
      {
        label: "Unique Viewers",
        value: "55,213",
        subtext: "Distinct accounts reached across global audience",
        iconName: "Users",
        highlight: true
      },
      {
        label: "New Follows",
        value: "849",
        subtext: "Direct profile conversions from video CTA",
        iconName: "UserPlus",
        highlight: true
      },
      {
        label: "Organic Shares",
        value: "2,276",
        subtext: "Peer-to-peer shares & DM forwarding",
        iconName: "Share2",
        highlight: true
      },
      {
        label: "Content Saves",
        value: "413",
        subtext: "High-intent bookmarks for future reference",
        iconName: "Bookmark",
        highlight: false
      },
      {
        label: "Likes & Reactions",
        value: "2,229",
        subtext: "Direct audience engagement & sentiment",
        iconName: "Heart",
        highlight: false
      },
      {
        label: "Non-Follower Discovery",
        value: "94%",
        subtext: "Massive algorithmic reach beyond existing fanbase",
        iconName: "Compass",
        highlight: true
      }
    ],
    highlightBadge: "Featured Case Study • Verified Metrics",
    isFeatured: true,
    reelDetails: {
      platform: "Instagram",
      totalViews: 68277,
      reachViewers: 55213,
      newFollowers: 849,
      shares: 2276,
      saves: 413,
      likesReactions: 2229,
      nonFollowerRate: "94%",
      hookStrategy: "1.8s Architectural Feature Reveal with High-Contrast Typography",
      captionFormula: "Value-Led Location Insight + Direct Engagement Hook",
      audioPacing: "Sync-Cut Micro Intervals (1.1s avg cut length)"
    }
  },
  {
    id: "social-content-playbook",
    title: "Retention-First Short-Form Video System",
    client: "Short-Form Production Framework",
    clientLocation: "Global Methodology",
    industry: "Content Strategy & Video",
    category: "Content Strategy & Video",
    tagline: "A modular, repeatable blueprint for high-retention vertical video across Reels, Shorts, and TikTok.",
    summary: "A battle-tested production and scripting framework developed to help businesses consistently produce viral-ready video content. Combines retention psychology, dynamic captions, and conversion hooks.",
    challenge: "Most small businesses struggle with camera consistency, resulting in low watch time (<30% completion rate) and inconsistent posting schedules that fail to train platform algorithms.",
    strategy: [
      "Pre-Production Scripting: 3-tier hook framework (Curiosity, Contrarian, Visual Problem).",
      "B-Roll Matrix: Layering motion b-roll every 2 seconds to reset visual attention.",
      "Retention Pacing: Eliminating filler words and using audio swell to signal key points."
    ],
    deliverables: [
      "Custom Scripting Templates & Hook Library",
      "Mobile Recording Equipment Guide for Clients",
      "Weekly Batch Production Workflow Plan"
    ],
    metrics: [
      {
        label: "Avg Hook Retention",
        value: "65%+",
        subtext: "Viewers remaining past first 3 seconds",
        iconName: "TrendingUp",
        highlight: true
      },
      {
        label: "Production Cadence",
        value: "12-16",
        subtext: "Polished assets produced per month",
        iconName: "Video",
        highlight: false
      }
    ],
    highlightBadge: "Core Strategy Framework",
    isFeatured: false
  },
  {
    id: "organic-distribution-funnel",
    title: "Multi-Platform Organic Distribution Blueprint",
    client: "Organic Growth Model",
    clientLocation: "Omni-Channel",
    industry: "Social Media Management",
    category: "Social Media Management",
    tagline: "Transforming single video assets into a multi-channel distribution engine for small businesses.",
    summary: "A systematic organic workflow that repurposes core high-performing video concepts across Instagram, LinkedIn, YouTube Shorts, and email newsletters to multiply reach without multiplying production time.",
    challenge: "Small business founders have limited bandwidth to manage 4+ distinct platforms simultaneously, leading to fragmented audiences and missed lead opportunities.",
    strategy: [
      "Native Formatting: Adapting messaging tone for LinkedIn (insightful) vs Instagram (visual) vs TikTok (authentic).",
      "Comment-to-Lead Automation: Triggering DM resources when users comment specific keywords on posts.",
      "Community Outreach: Engaging with top 20 industry accounts daily to drive relevant profile visits."
    ],
    deliverables: [
      "Cross-Platform Repurposing Matrix",
      "Automated DM Resource Funnel",
      "Weekly Analytics & Conversion Dashboard"
    ],
    metrics: [
      {
        label: "Channel Reach",
        value: "4x",
        subtext: "Reach amplification via strategic syndication",
        iconName: "Share2",
        highlight: true
      },
      {
        label: "Turnaround Time",
        value: "48h",
        subtext: "From concept capture to multi-platform live status",
        iconName: "Clock",
        highlight: false
      }
    ],
    highlightBadge: "Scalable Growth Framework",
    isFeatured: false
  },
  {
    id: "boutique-brand-audit",
    title: "Brand Positioning & Social Conversion Audit",
    client: "Audit & Growth Sprint",
    clientLocation: "Consultancy",
    industry: "Brand Strategy & Lead Gen",
    category: "Organic Growth & Distribution",
    tagline: "Diagnosing profile friction and redesigning bio funnels for immediate conversion boost.",
    summary: "A rigorous 360-degree audit analyzing brand identity, profile copy, highlight architecture, and feed aesthetic to ensure every profile visitor understands the core value proposition in under 5 seconds.",
    challenge: "Accounts driving good traffic but suffering from low follower conversion due to confusing bios, disjointed highlight reels, and weak calls-to-action.",
    strategy: [
      "Bio Optimization: Clear 'Who I Help + Outcome + Frictionless CTA' positioning.",
      "Highlight Funnel: Categorizing highlights into Proof, Services, Behind-the-Scenes, and FAQ.",
      "Pinned Post Strategy: Pinning (1) Flagship Offer, (2) Highest-Proof Case Study, (3) Personal Story."
    ],
    deliverables: [
      "15-Page Custom Audit & Action Plan PDF",
      "Redesigned Bio Copy & Link Tree Hierarchy",
      "Pinned Post Visual Template Suite"
    ],
    metrics: [
      {
        label: "Profile Conversion",
        value: "+40%",
        subtext: "Improvement in visitor-to-follower rate",
        iconName: "UserCheck",
        highlight: true
      },
      {
        label: "Audit Turnaround",
        value: "5 Days",
        subtext: "Comprehensive diagnostic report delivered",
        iconName: "FileText",
        highlight: false
      }
    ],
    highlightBadge: "Strategic Diagnostic",
    isFeatured: false
  }
];
