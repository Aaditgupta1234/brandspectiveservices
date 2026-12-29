import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  ShoppingCart,
  Instagram,
  Users,
  Star,
  ArrowUpRight,
  X,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { brandConfig, ServiceItem } from '../../data/brandConfig';
import { Reveal } from '../brand/MotionPrimitives';

interface ServicesSectionProps {
  onSelectService?: (serviceTitle?: string) => void;
}

const serviceMilestones: Record<string, { d30: string; d60: string; d90: string; fit: string }> = {
  'performance-marketing': {
    d30: 'Audit wasted spend, fix conversion pixels & restructure Meta/Google campaigns.',
    d60: 'Scale winning ad sets and tighten blended CPA across search & social.',
    d90: 'Predictable multi-channel ROAS scaling tied to contribution margin.',
    fit: 'D2C & growth-stage brands spending ₹1L+/mo seeking profitable scale.',
  },
  'quick-commerce-marketing': {
    d30: 'Platform onboarding, SKU catalogue SEO & dark-store stock alignment.',
    d60: 'Launch sponsored search & category banners on Blinkit, Zepto & Instamart.',
    d90: 'Defend top-of-search share and optimize festive/promo velocity.',
    fit: 'Consumer, FMCG, nutrition & personal care brands targeting 10-min retail.',
  },
  'meta-ads-management': {
    d30: 'Audience reset, Reels hook testing & clean CAPI event tracking.',
    d60: 'Scale winning video/static winners via Advantage+ & retargeting flows.',
    d90: 'Consistent creative refresh cadence eliminating ad fatigue.',
    fit: 'Visual consumer brands looking for scalable Instagram & Facebook sales or leads.',
  },
  'google-ads-management': {
    d30: 'Harvest high-intent keywords, add strict negative lists & fix Merchant feed.',
    d60: 'Optimize Shopping, Search & Display bids toward profitable conversion volume.',
    d90: 'Capture category demand at lower Cost Per Acquisition.',
    fit: 'Brands & service businesses capturing active high-intent search buyers.',
  },
  'social-media-management': {
    d30: 'Visual brand refresh, content pillars & monthly editorial calendar.',
    d60: 'Consistent Reels & storytelling rhythm driving organic saves and shares.',
    d90: 'Compounding brand authority that lowers paid acquisition costs.',
    fit: 'Businesses building a distinctive, trusted social identity.',
  },
  'lead-generation': {
    d30: 'High-converting landing page / form architecture & lead scoring setup.',
    d60: 'Refine targeting to filter out low-intent inquiries and lower CPL.',
    d90: 'Steady pipeline of qualified sales conversations ready to close.',
    fit: 'B2B, clinics, education, real estate & high-ticket service brands.',
  },
  'influencer-marketing': {
    d30: 'Shortlist vetted niche & regional creators aligned to your brand tone.',
    d60: 'Execute creator briefs, UTM/code tracking & authentic product storytelling.',
    d90: 'Whitelist top-performing creator UGC into paid Meta ads for scale.',
    fit: 'Consumer brands seeking authentic social proof and high-converting UGC.',
  },
  'whatsapp-marketing': {
    d30: 'Segment customer lists, build opt-in triggers & set up broadcast templates.',
    d60: 'Launch cart-recovery, festive offers & automated follow-up sequences.',
    d90: 'Higher repeat purchase rate and direct conversational retention.',
    fit: 'D2C and repeat-purchase businesses looking to maximize LTV.',
  },
};

const renderServiceIcon = (id: string) => {
  switch (id) {
    case 'performance-marketing':
      return <TrendingUp className="w-7 h-7 text-espresso-950 stroke-[1.8]" />;
    case 'quick-commerce-marketing':
      return <ShoppingCart className="w-7 h-7 text-espresso-950 stroke-[1.8]" />;
    case 'meta-ads-management':
      return (
        <svg viewBox="0 0 36 24" className="w-8 h-6" fill="none" aria-hidden="true">
          <path
            d="M10.5 4C6.5 4 3 8.2 3 13C3 17 5.5 20 8.8 20C11.7 20 14.1 17.5 17.8 11.4L18.2 10.7C21.6 5.2 23.7 4 26.8 4C30.8 4 33 7.5 33 12C33 16.8 30.2 20 26.5 20C23.7 20 21.5 18 19.3 14.4"
            stroke="#0081FB"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M19.3 14.4C16.8 10.3 14.2 4 10.5 4"
            stroke="#0064E0"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'google-ads-management':
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none" aria-hidden="true">
          <path d="M5.2 22.5L12.6 5.5C13.3 4 15.1 3.4 16.5 4.2C17.9 5 18.4 6.8 17.6 8.3L10.2 25.3C9.4 26.8 7.6 27.3 6.2 26.5C4.8 25.7 4.4 23.9 5.2 22.5Z" fill="#FBBC04" />
          <path d="M22.8 22.5L15.4 5.5C14.7 4 12.9 3.4 11.5 4.2C10.1 5 9.6 6.8 10.4 8.3L17.8 25.3C18.6 26.8 20.4 27.3 21.8 26.5C23.2 25.7 23.6 23.9 22.8 22.5Z" fill="#4285F4" />
          <circle cx="7.5" cy="23.5" r="3.4" fill="#34A853" />
        </svg>
      );
    case 'social-media-management':
      return <Instagram className="w-7 h-7 text-espresso-950 stroke-[1.8]" />;
    case 'lead-generation':
      return <Users className="w-7 h-7 text-espresso-950 stroke-[1.8]" />;
    case 'influencer-marketing':
      return <Star className="w-7 h-7 text-gold-600 fill-gold-400/30 stroke-[1.8]" />;
    case 'whatsapp-marketing':
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="11" stroke="#25D366" strokeWidth="2.4" fill="#25D366" fillOpacity="0.12" />
          <path
            d="M10.5 9.8C10.8 9.2 11.2 9.2 11.6 9.3L12.6 11.4C12.7 11.7 12.6 12 12.3 12.3L11.8 12.8C12.4 14 13.5 15 14.8 15.6L15.4 15.1C15.7 14.8 16 14.7 16.3 14.9L18.4 15.9C18.6 16.3 18.6 16.8 18 17.3C17.2 18 15.9 18.2 14.4 17.6C12.2 16.6 10.4 14.7 9.7 12.5C9.3 11.3 9.7 10.3 10.5 9.8Z"
            fill="#1EA952"
          />
        </svg>
      );
    default:
      return <TrendingUp className="w-7 h-7 text-espresso-950 stroke-[1.8]" />;
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const milestone = activeService ? serviceMilestones[activeService.id] : null;

  return (
    <section
      id="services"
      className="py-16 sm:py-20 bg-cream-100 text-espresso-950 border-y border-cream-400/50 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 18%, rgba(214, 174, 114, 0.16), transparent 36%), radial-gradient(circle at 88% 85%, rgba(214, 174, 114, 0.14), transparent 36%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal className="text-center max-w-3xl mx-auto space-y-2 pb-10">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <div className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-gold-500/70" />
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-espresso-950 tracking-tight">
              Our Key Services
            </h2>
            <div className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-gold-500/70" />
          </div>
          <p className="text-sm sm:text-base text-espresso-700">
            Click any service below to explore deliverables and our 90-day execution roadmap.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {brandConfig.services.map((service, idx) => (
            <motion.button
              key={service.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => setActiveService(service)}
              className="group text-center rounded-2xl bg-cream-200/85 hover:bg-cream-50 border border-cream-400/70 hover:border-gold-500 p-6 flex flex-col items-center justify-between transition-all duration-200 shadow-cream-card hover:shadow-lifted focus-ring"
            >
              <div className="flex flex-col items-center space-y-3">
                <div className="w-12 h-12 rounded-xl bg-cream-50/90 border border-cream-400/60 flex items-center justify-center shadow-xs group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-200">
                  {renderServiceIcon(service.id)}
                </div>

                <h3 className="text-base sm:text-[17px] font-semibold text-espresso-950 leading-snug pt-1">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-espresso-700 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 mt-4 w-full border-t border-cream-400/50 flex items-center justify-center gap-1 text-[11px] font-semibold text-gold-700 group-hover:text-espresso-950 transition-colors">
                <span>View Deliverables</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.button>
          ))}
        </div>

      </div>

      {/* Interactive Service Deep-Dive Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <div className="absolute inset-0" onClick={() => setActiveService(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative z-10 w-full max-w-xl rounded-2xl bg-[#070708] border border-gold-400/35 p-6 sm:p-8 text-left text-white space-y-5 shadow-lifted max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="absolute top-5 right-5 p-2 rounded-lg text-ink-400 hover:text-gold-200 hover:bg-white/5"
                aria-label="Close service details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1 pr-8">
                <div className="text-[10px] font-mono uppercase tracking-widest text-gold-400">
                  {activeService.category} · {activeService.tagline}
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                  {activeService.title}
                </h3>
                <p className="text-sm text-ink-300 pt-1 leading-relaxed">
                  {activeService.description}
                </p>
              </div>

              {/* Deliverables */}
              <div className="p-4 rounded-xl bg-[#000000] border border-white/10 space-y-2.5">
                <div className="text-[10px] font-mono uppercase tracking-widest text-gold-300">
                  CORE DELIVERABLES
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeService.deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-ink-100">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 30 / 60 / 90-Day Milestones */}
              {milestone && (
                <div className="space-y-2.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-gold-300">
                    30 / 60 / 90-DAY ROADMAP
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#0C0C0E] border border-white/10">
                      <div className="text-[10px] font-mono text-gold-400 font-semibold">DAYS 1–30</div>
                      <p className="text-xs text-ink-200 mt-1 leading-relaxed">{milestone.d30}</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#0C0C0E] border border-white/10">
                      <div className="text-[10px] font-mono text-gold-400 font-semibold">DAYS 31–60</div>
                      <p className="text-xs text-ink-200 mt-1 leading-relaxed">{milestone.d60}</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#0C0C0E] border border-white/10">
                      <div className="text-[10px] font-mono text-gold-400 font-semibold">DAYS 61–90</div>
                      <p className="text-xs text-ink-200 mt-1 leading-relaxed">{milestone.d90}</p>
                    </div>
                  </div>
                  <p className="text-xs text-ink-300 pt-1">
                    <strong className="text-gold-200">Best fit:</strong> {milestone.fit}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  const title = activeService.title;
                  setActiveService(null);
                  onSelectService?.(title);
                }}
                className="btn-sheen w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm shadow-gold-glow"
              >
                <span>Start with {activeService.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
