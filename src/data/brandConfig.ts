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

export interface ServiceItem {
  id: string;
  title: string;
  category: 'Marketplace & Commerce' | 'Performance & Brand' | 'Digital Experience';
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

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BrandConfig {
  name: string;
  shortName: string;
  tagline: string;
  subTagline: string;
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
  serviceGroups: {
    groupName: 'Marketplace & Commerce' | 'Performance & Brand' | 'Digital Experience';
    leadText: string;
    services: ServiceItem[];
  }[];
  approach: ApproachStage[];
  projects: ProjectItem[];
  principles: PrincipleItem[];
  faqs: FaqItem[];
}

export const brandConfig: BrandConfig = {
  name: "Brandspective Services",
  shortName: "Brandspective",
  tagline: "Performance Marketing Agency",
  subTagline: "Performance marketing, marketplace scale, and sub-second storefronts for ambitious brands.",
  location: "Dehradun, Uttarakhand, India",
  address: "Brandspective Services HQ, Dehradun, Uttarakhand 248001, India",
  contact: {
    whatsappNumber: "919876543210",
    whatsappMessage: "Hi Brandspective team, I would like to discuss growth advertising and e-commerce scaling for our brand.",
    email: "contact@brandspective.in",
    phoneFormatted: "+91 (Dehradun HQ)",
  },
  navigation: [
    { label: "Services", href: "#services" },
    { label: "Works", href: "#work" },
    { label: "Approach", href: "#approach" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ],
  platforms: [
    {
      id: "amazon",
      name: "Amazon Ads",
      badge: "Marketplace",
      description: "Sponsored Ads, DSP, and A+ storefront scale.",
      channels: ["Sponsored Ads", "DSP", "A+ Content"]
    },
    {
      id: "flipkart",
      name: "Flipkart Ads",
      badge: "Commerce",
      description: "PLA campaigns and festive Big Billion Days dominance.",
      channels: ["PLA", "PCA Display", "Brand Days"]
    },
    {
      id: "google",
      name: "Google Ads",
      badge: "High-Intent",
      description: "Search, Shopping feeds, and Performance Max funnels.",
      channels: ["Search", "PMax", "YouTube"]
    },
    {
      id: "meta",
      name: "Meta Ads",
      badge: "Paid Social",
      description: "Reels creative testing and Advantage+ acquisition.",
      channels: ["Reels Ads", "DCT Testing", "Advantage+"]
    },
    {
      id: "qcommerce",
      name: "Quick Commerce",
      badge: "10-Min Retail",
      description: "Inventory-synced media across Blinkit, Zepto & Instamart.",
      channels: ["Blinkit", "Zepto", "Instamart"]
    }
  ],
  serviceGroups: [
    {
      groupName: "Marketplace & Commerce",
      leadText: "Capture high-intent shoppers right where transactions happen.",
      services: [
        {
          id: "amazon-ads",
          title: "Amazon Advertising",
          category: "Marketplace & Commerce",
          tagline: "Lower ACOS, higher organic rank.",
          description: "Sponsored Products, Brands, DSP, and A+ content engineered around contribution margins.",
          deliverables: ["Ad account restructuring", "Listing SEO & A+ design", "DSP targeting"],
          benefit: "Lower ACOS & Buy Box protection"
        },
        {
          id: "flipkart-ads",
          title: "Flipkart PLA & Media",
          category: "Marketplace & Commerce",
          tagline: "Win Tier-1 to Tier-3 India.",
          description: "Structured PLA segmentation and Big Billion Days pacing built for margin-safe volume.",
          deliverables: ["PLA campaign architecture", "PCA banners", "Festive bid pacing"],
          benefit: "Peak category share of voice"
        },
        {
          id: "quick-commerce",
          title: "Quick Commerce Ads",
          category: "Marketplace & Commerce",
          tagline: "10-minute impulse discovery.",
          description: "Blinkit, Zepto, and Instamart campaigns synced directly with live dark-store inventory.",
          deliverables: ["Search & banner ads", "Dark-store stock sync", "Impulse creative"],
          benefit: "Zero out-of-stock ad waste"
        }
      ]
    },
    {
      groupName: "Performance & Brand",
      leadText: "Paid acquisition systems engineered for profitable unit economics.",
      services: [
        {
          id: "google-ads",
          title: "Google Ads & PMax",
          category: "Performance & Brand",
          tagline: "Capture active buyer intent.",
          description: "High-intent Search, Shopping feeds, and PMax protected by strict negative pruning.",
          deliverables: ["PMax asset engineering", "Merchant feed tuning", "Server-side tracking"],
          benefit: "Disciplined CAC & conversion scale"
        },
        {
          id: "meta-ads",
          title: "Meta Paid Social",
          category: "Performance & Brand",
          tagline: "Scroll-stopping creative scale.",
          description: "Iterative Reels creative testing and Advantage+ catalog funnels built to beat ad fatigue.",
          deliverables: ["Dynamic creative testing", "Advantage+ funnels", "Blended ROAS tracking"],
          benefit: "Repeatable customer acquisition"
        },
        {
          id: "social-media",
          title: "Social Strategy",
          category: "Performance & Brand",
          tagline: "Brand equity that compounds.",
          description: "Editorial calendars and short-form video concepts turning attention into loyal demand.",
          deliverables: ["Editorial calendar", "Short-form Reels", "Community growth"],
          benefit: "Higher retention & organic trust"
        },
        {
          id: "influencer-marketing",
          title: "Creator Performance",
          category: "Performance & Brand",
          tagline: "Creators tied to trackable sales.",
          description: "Vetted regional and macro creators with UTM attribution and paid ad whitelisting.",
          deliverables: ["Creator vetting", "UTM & code tracking", "Paid UGC whitelisting"],
          benefit: "High-converting UGC assets"
        }
      ]
    },
    {
      groupName: "Digital Experience",
      leadText: "Sub-second storefronts engineered for conversion velocity.",
      services: [
        {
          id: "website-dev",
          title: "Custom E-Commerce Storefronts",
          category: "Digital Experience",
          tagline: "Built for sub-second mobile checkout.",
          description: "Custom Shopify and headless stores engineered for speed, UPI/COD flow, and paid traffic ROI.",
          deliverables: ["Custom Shopify architecture", "<1.0s mobile speed", "Razorpay, UPI & COD"],
          benefit: "Higher checkout completion"
        }
      ]
    }
  ],
  approach: [
    {
      step: "01",
      title: "Understand",
      timeline: "Days 1–14",
      summary: "Deep-dive audit of your unit economics, margins, and ad waste.",
      points: [
        "Account & listing conversion audit",
        "Breakeven ROAS & margin mapping",
        "Immediate ad-waste elimination"
      ]
    },
    {
      step: "02",
      title: "Strategise",
      timeline: "Days 15–30",
      summary: "Custom 90-day channel roadmap aligned to profit targets.",
      points: [
        "Channel-by-channel budget model",
        "High-converting creative angles",
        "Clean pixel & server-side tracking"
      ]
    },
    {
      step: "03",
      title: "Execute",
      timeline: "Month 2+",
      summary: "Daily campaign management, creative sprints, and stock pacing.",
      points: [
        "Granular keyword & audience tiers",
        "Rapid creative A/B testing cycles",
        "Warehouse & dark-store stock sync"
      ]
    },
    {
      step: "04",
      title: "Optimise",
      timeline: "Weekly",
      summary: "Unvarnished weekly numbers to cut losers and scale winners.",
      points: [
        "Weekly net-revenue & ROAS reviews",
        "Negative keyword & placement purges",
        "Scaling winning creative vectors"
      ]
    }
  ],
  projects: [
    {
      id: "project-01",
      title: "Clean Nutrition & D2C Wellness",
      category: "Amazon Ads · Quick Commerce",
      clientPlaceholder: "D2C Health & Wellness",
      headlineStat: "3.4x",
      statLabel: "Blended Return on Ad Spend",
      summary: "Restructured Amazon ad accounts and launched dark-store synced Blinkit & Zepto campaigns across 6 metros.",
      highlights: ["58% cut in wasted search spend", "Hyper-local push in 6 metros"],
      scope: ["Amazon Ads", "A+ Content", "Blinkit Ads"],
      aspectRatio: "landscape"
    },
    {
      id: "project-02",
      title: "Contemporary Minimalist Apparel",
      category: "Meta Ads · Custom Shopify",
      clientPlaceholder: "D2C Fashion Label",
      headlineStat: "+42%",
      statLabel: "Mobile Checkout Completion",
      summary: "Paired iterative Instagram Reels testing funnels with a sub-800ms custom Shopify storefront.",
      highlights: ["6 winning creative angles scaled", "Sub-800ms mobile load time"],
      scope: ["Meta Reels", "Shopify Build", "CRO"],
      aspectRatio: "portrait"
    },
    {
      id: "project-03",
      title: "Heritage Consumer Home Goods",
      category: "Flipkart PLA · Festive Scale",
      clientPlaceholder: "Home & Kitchen Brand",
      headlineStat: "Top 3",
      statLabel: "Category Search Share",
      summary: "Engineered Big Billion Days PLA dominance and inventory-paced bidding to protect margins at peak volume.",
      highlights: ["Inventory sold out 4 days early", "Protected gross margins"],
      scope: ["Flipkart PLA", "Festive Strategy", "Bid Pacing"],
      aspectRatio: "portrait"
    },
    {
      id: "project-04",
      title: "Artisanal Gourmet Roasters",
      category: "Google PMax · Retention",
      clientPlaceholder: "Specialty Coffee Brand",
      headlineStat: "2.9x",
      statLabel: "First-Order Acquisition Lift",
      summary: "Captured high-intent search demand via Google PMax and Shopping feeds with strict CAC guardrails.",
      highlights: ["+24% repeat purchase rate", "Disciplined CAC guardrails"],
      scope: ["Google PMax", "Merchant Feed", "Attribution"],
      aspectRatio: "landscape"
    }
  ],
  principles: [
    {
      number: "01",
      title: "Strategy Before Spend",
      description: "We map unit economics and break-even ROAS before launching a single rupee of ads.",
      practicalApplication: "Every campaign ties directly to contribution margin."
    },
    {
      number: "02",
      title: "Direct Senior Access",
      description: "No junior account relays — you speak directly with the strategists inside your ad accounts.",
      practicalApplication: "Real-time WhatsApp/Slack access & weekly reviews."
    },
    {
      number: "03",
      title: "Data Cuts Waste",
      description: "Creative instinct sparks hypotheses; hard conversion data decides what scales.",
      practicalApplication: "Weekly negative purges & structured A/B creative sprints."
    },
    {
      number: "04",
      title: "Commercial Creative",
      description: "Every visual and hook is engineered to arrest scroll attention and convert buyers.",
      practicalApplication: "Messaging built around real buyer objections."
    }
  ],
  faqs: [
    {
      question: "What makes Brandspective different from typical agencies?",
      answer: "We unite paid media (Meta, Google), marketplaces (Amazon, Flipkart, Quick Commerce), and storefront CRO under senior operators focused on net contribution margin — not vanity screenshots."
    },
    {
      question: "How fast will we see measurable results?",
      answer: "Wasted spend is typically cut within the first 14–30 days via account restructuring, while compounding growth scales across a 90-day sprint."
    },
    {
      question: "Do you handle both D2C websites and marketplaces?",
      answer: "Yes. We manage Amazon, Flipkart, Blinkit, Zepto, Instamart, Meta, Google Ads, and custom Shopify storefronts as one unified revenue system."
    },
    {
      question: "Do you work with brands outside Dehradun?",
      answer: "Yes. While headquartered in Dehradun for deep focus, we scale D2C brands and exporters across Delhi NCR, Mumbai, Bengaluru, and globally."
    },
    {
      question: "How do you prevent ad spend on out-of-stock SKUs?",
      answer: "We audit warehouse and dark-store inventory weekly, dynamically shifting media budgets toward in-stock, high-margin SKUs."
    },
    {
      question: "How quickly can we get started?",
      answer: "We begin your full ad account, listing, and tracking audit within 48 hours of onboarding alignment."
    }
  ]
};
