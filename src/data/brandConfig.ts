export interface NavItem {
  label: string;
  href: string;
}

export interface PlatformItem {
  id: string;
  name: string;
  badge: string;
  description: string;
  channels: string[];
}

export type ServiceCategory = 'Paid & Performance' | 'Quick Commerce' | 'Brand & Retention';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  tagline: string;
  description: string;
  deliverables: string[];
  benefit: string;
}

export interface ApproachStage {
  step: string;
  title: string;
  timeline: string;
  summary: string;
  points: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  clientPlaceholder: string;
  headlineStat: string;
  statLabel: string;
  summary: string;
  highlights: string[];
  scope: string[];
  aspectRatio: 'landscape' | 'portrait' | 'square';
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
  practicalApplication: string;
}

export interface QuickCommercePillar {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BrandConfig {
  name: string;
  shortName: string;
  tagline: string;
  heroStatement: string;
  subTagline: string;
  aboutLead: string;
  aboutSecondary: string;
  location: string;
  address: string;
  contact: {
    whatsappNumber: string;
    whatsappMessage: string;
    email: string;
    phoneFormatted: string;
  };
  navigation: NavItem[];
  platforms: PlatformItem[];
  services: ServiceItem[];
  quickCommerce: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    leadText: string;
    platforms: { name: string; focus: string }[];
    pillars: QuickCommercePillar[];
  };
  approach: ApproachStage[];
  projects: ProjectItem[];
  principles: PrincipleItem[];
  cta: {
    headline: string;
    headlineAccent: string;
    subtext: string;
    buttonText: string;
  };
  faqs: FaqItem[];
}

export const brandConfig: BrandConfig = {
  name: "Brandspective Services",
  shortName: "Brandspective",
  tagline: "Performance Marketing Agency",
  heroStatement: "We Build Brands. We Create Growth.",
  subTagline: "Helping businesses grow through strategic digital marketing, creative storytelling and result-oriented brand solutions.",
  aboutLead: "Brandspective Services is a digital marketing and brand growth agency helping businesses establish a strong online presence, connect with their target audience and generate quality leads.",
  aboutSecondary: "We combine creativity, strategy and digital expertise to turn business goals into measurable growth.",
  location: "Dehradun, Uttarakhand, India",
  address: "Brandspective Services HQ, Dehradun, Uttarakhand 248001, India",
  contact: {
    whatsappNumber: "919876543210",
    whatsappMessage: "Hi Brandspective team, I would like to discuss growth marketing and brand scaling for our business.",
    email: "contact@brandspective.in",
    phoneFormatted: "+91 (Dehradun HQ)",
  },
  navigation: [
    { label: "Services", href: "#services" },
    { label: "Quick Commerce", href: "#quick-commerce" },
    { label: "Works", href: "#work" },
    { label: "Why Us", href: "#why-us" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ],
  platforms: [
    {
      id: "meta",
      name: "Meta Ads",
      badge: "Paid Social",
      description: "Facebook & Instagram campaigns built to drive leads and sales.",
      channels: ["Instagram Reels", "Lead Forms", "Catalog Sales"]
    },
    {
      id: "google",
      name: "Google Ads",
      badge: "High-Intent",
      description: "Search, display, and shopping campaigns capturing active buyers.",
      channels: ["Search Ads", "Display", "Shopping"]
    },
    {
      id: "qcommerce",
      name: "Quick Commerce",
      badge: "10-Min Delivery",
      description: "Blinkit, Zepto & Swiggy Instamart visibility and sponsored ads.",
      channels: ["Blinkit", "Zepto", "Swiggy Instamart"]
    },
    {
      id: "whatsapp",
      name: "WhatsApp",
      badge: "Retention",
      description: "Automated campaigns, broadcasts, and direct customer engagement.",
      channels: ["Campaigns", "Retention", "Business Flows"]
    },
    {
      id: "creators",
      name: "Influencers",
      badge: "Creator Reach",
      description: "Relevant creator partnerships that increase brand reach and trust.",
      channels: ["Creator Sourcing", "Brand Collabs", "UGC"]
    }
  ],
  services: [
    {
      id: "performance-marketing",
      title: "Performance Marketing",
      category: "Paid & Performance",
      tagline: "ROI-focused scale.",
      description: "ROI-focused advertising across Meta and Google engineered for measurable revenue.",
      deliverables: ["Funnel Architecture", "ROAS Optimization", "Attribution Tracking"],
      benefit: "Maximized return on ad spend"
    },
    {
      id: "quick-commerce-marketing",
      title: "Quick Commerce Marketing",
      category: "Quick Commerce",
      tagline: "10-minute retail scale.",
      description: "Helping brands grow on Blinkit, Zepto and Swiggy Instamart with targeted visibility.",
      deliverables: ["Platform Onboarding", "Catalogue Optimization", "Sponsored Ads"],
      benefit: "Faster hyper-local velocity"
    },
    {
      id: "meta-ads-management",
      title: "Meta Ads Management",
      category: "Paid & Performance",
      tagline: "Facebook & Instagram ads.",
      description: "Facebook and Instagram advertising campaigns designed to generate leads and sales.",
      deliverables: ["Creative Testing", "Audience Targeting", "Retargeting Funnels"],
      benefit: "Consistent leads & sales"
    },
    {
      id: "google-ads-management",
      title: "Google Ads Management",
      category: "Paid & Performance",
      tagline: "Search, display & shopping.",
      description: "Reaching potential customers actively searching through search, display and shopping campaigns.",
      deliverables: ["Search Campaigns", "Google Shopping", "Display Remarketing"],
      benefit: "High-intent buyer capture"
    },
    {
      id: "social-media-management",
      title: "Social Media Management",
      category: "Brand & Retention",
      tagline: "Content & brand building.",
      description: "Building engaging social media profiles, content calendars and growing your brand presence.",
      deliverables: ["Content Strategy", "Reels & Visuals", "Community Engagement"],
      benefit: "Stronger organic presence"
    },
    {
      id: "lead-generation",
      title: "Lead Generation",
      category: "Paid & Performance",
      tagline: "Qualified acquisition.",
      description: "Finding and attracting potential customers for your business with conversion-first funnels.",
      deliverables: ["Lead Funnels", "Landing Pages", "Lead Qualification"],
      benefit: "Higher-quality pipeline"
    },
    {
      id: "influencer-marketing",
      title: "Influencer Marketing",
      category: "Brand & Retention",
      tagline: "Reach & creator trust.",
      description: "Connecting brands with relevant creators to increase brand awareness, reach and trust.",
      deliverables: ["Creator Matchmaking", "Campaign Briefs", "Collab Management"],
      benefit: "Authentic social proof"
    },
    {
      id: "whatsapp-marketing",
      title: "WhatsApp Marketing",
      category: "Brand & Retention",
      tagline: "Engagement & retention.",
      description: "Customer engagement, promotional campaigns and streamlined business communication.",
      deliverables: ["Promo Broadcasts", "Retention Flows", "Direct Follow-ups"],
      benefit: "Higher repeat purchases"
    }
  ],
  quickCommerce: {
    eyebrow: "Quick Commerce",
    headline: "Helping brands win in the",
    headlineAccent: "10-minute delivery economy.",
    leadText: "We help consumer brands strengthen their presence across quick-commerce platforms through:",
    platforms: [
      { name: "Blinkit", focus: "Hyper-local Search & Category Share" },
      { name: "Zepto", focus: "High-Velocity SKU Placement" },
      { name: "Swiggy Instamart", focus: "Promotional & Banner Lift" }
    ],
    pillars: [
      {
        number: "01",
        title: "Platform onboarding and brand visibility.",
        description: "Seamless marketplace setup, brand store structuring, and high-visibility category positioning across Blinkit, Zepto, and Swiggy Instamart."
      },
      {
        number: "02",
        title: "Product catalogue and listing optimization.",
        description: "Conversion-ready SKU titles, keyword indexing, pricing hygiene, and high-impact packshots engineered for instant cart adds."
      },
      {
        number: "03",
        title: "Sponsored ads and promotional campaigns.",
        description: "Inventory-aware sponsored search bids and festive promo pushes that capture high-frequency impulse buyers without wasting budget."
      }
    ]
  },
  approach: [
    {
      step: "01",
      title: "Understand",
      timeline: "Days 1–14",
      summary: "Deep-dive audit of your brand positioning, audiences, and unit economics.",
      points: [
        "Channel & ad account audit",
        "Target audience mapping",
        "Immediate ad-waste elimination"
      ]
    },
    {
      step: "02",
      title: "Strategise",
      timeline: "Days 15–30",
      summary: "Customized growth roadmap aligning Meta, Google, Quick Commerce, and WhatsApp.",
      points: [
        "Customized channel budget split",
        "Creative positioning & hooks",
        "Conversion & lead tracking setup"
      ]
    },
    {
      step: "03",
      title: "Execute",
      timeline: "Month 2+",
      summary: "Launch targeted campaigns, creator collaborations, and catalogue optimizations.",
      points: [
        "Meta & Google campaign launch",
        "Quick Commerce ad pacing",
        "Creator & social rollouts"
      ]
    },
    {
      step: "04",
      title: "Optimise",
      timeline: "Weekly",
      summary: "Transparent reporting and iterative scaling focused on quality leads and ROI.",
      points: [
        "Weekly performance check-ins",
        "Creative & audience A/B tuning",
        "Retention & WhatsApp follow-ups"
      ]
    }
  ],
  projects: [
    {
      id: "project-01",
      title: "Clean Nutrition & D2C Wellness",
      category: "Quick Commerce · Performance Marketing",
      clientPlaceholder: "D2C Health & Wellness",
      headlineStat: "3.4x",
      statLabel: "Blended Return on Ad Spend",
      summary: "Expanded Quick Commerce visibility and launched sponsored campaigns across Blinkit, Zepto, and performance channels.",
      highlights: ["58% cut in wasted search spend", "Hyper-local push in 6 metros"],
      scope: ["Blinkit & Zepto", "Performance Ads", "Listing Optimization"],
      aspectRatio: "landscape"
    },
    {
      id: "project-02",
      title: "Contemporary Minimalist Apparel",
      category: "Meta Ads · Social & Creator Strategy",
      clientPlaceholder: "D2C Fashion Label",
      headlineStat: "+42%",
      statLabel: "Mobile Checkout Completion",
      summary: "Paired iterative Meta Reels campaigns and creator collaborations with conversion-focused landing funnels.",
      highlights: ["6 winning creative angles scaled", "Higher direct checkout conversions"],
      scope: ["Meta Ads", "Influencer Collabs", "Lead Funnels"],
      aspectRatio: "portrait"
    },
    {
      id: "project-03",
      title: "Heritage Consumer Home Goods",
      category: "Google Ads · WhatsApp Retention",
      clientPlaceholder: "Home & Kitchen Brand",
      headlineStat: "2.9x",
      statLabel: "Qualified Lead & Order Lift",
      summary: "Captured high-intent buyers on Google Search & Shopping alongside automated WhatsApp promotional campaigns.",
      highlights: ["+24% repeat customer orders", "Protected gross margins"],
      scope: ["Google Shopping", "Lead Generation", "WhatsApp Campaigns"],
      aspectRatio: "portrait"
    }
  ],
  principles: [
    {
      number: "01",
      title: "Customized marketing strategies.",
      description: "Tailored roadmaps built around your business stage, margins, and audience dynamics — never cookie-cutter templates.",
      practicalApplication: "Bespoke channel mix per brand"
    },
    {
      number: "02",
      title: "Creative content and brand positioning.",
      description: "Storytelling and visual identities engineered to stand out in crowded feeds and earn instant customer trust.",
      practicalApplication: "Scroll-stopping creative angles"
    },
    {
      number: "03",
      title: "Targeted audience reach.",
      description: "Precision segmentation across Meta, Google, creators, and quick commerce so your message hits ready-to-buy audiences.",
      practicalApplication: "Zero broad-reach ad waste"
    },
    {
      number: "04",
      title: "Focus on quality leads.",
      description: "We optimize for high-intent prospects and real sales conversions rather than empty clicks or vanity impressions.",
      practicalApplication: "Conversion-qualified pipelines"
    },
    {
      number: "05",
      title: "Transparent communication.",
      description: "Honest weekly reporting and direct access to the strategists executing your campaigns — no black boxes.",
      practicalApplication: "Clear metrics & open updates"
    },
    {
      number: "06",
      title: "Growth-focused execution.",
      description: "Disciplined daily optimization across ads, catalogues, and retention loops designed for compounding revenue.",
      practicalApplication: "Weekly ROI-driven sprints"
    }
  ],
  cta: {
    headline: "Ready to Grow Your Brand?",
    headlineAccent: "Let's Grow Together.",
    subtext: "Let's turn your business vision into a powerful digital presence.",
    buttonText: "Let's Grow Together"
  },
  faqs: [
    {
      question: "What services does Brandspective Services provide?",
      answer: "We specialize in Performance Marketing, Quick Commerce Marketing (Blinkit, Zepto, Swiggy Instamart), Meta Ads, Google Ads, Social Media Management, Lead Generation, Influencer Marketing, and WhatsApp Marketing."
    },
    {
      question: "How do you help brands grow on Blinkit, Zepto, and Swiggy Instamart?",
      answer: "We manage end-to-end Quick Commerce growth — from platform onboarding and brand visibility to product catalogue optimization and inventory-aware sponsored ad campaigns."
    },
    {
      question: "How quickly can we see results from Meta and Google Ads?",
      answer: "Initial account restructuring and wasted-spend cleanup happen in the first 14–30 days, with consistent quality leads and scalable ROAS compounding over a 90-day sprint."
    },
    {
      question: "Do you handle Influencer Marketing and WhatsApp retention too?",
      answer: "Yes. We connect your brand with vetted creators to build reach and trust, and run targeted WhatsApp promotional and engagement campaigns to drive repeat purchases."
    },
    {
      question: "Do you work with brands outside Dehradun?",
      answer: "Yes. Headquartered in Dehradun, we partner with ambitious D2C brands, local leaders, and growing businesses across India."
    },
    {
      question: "How fast can we get started?",
      answer: "Once we align on your brand goals, our team begins your strategy and channel audit within 48 hours."
    }
  ]
};
