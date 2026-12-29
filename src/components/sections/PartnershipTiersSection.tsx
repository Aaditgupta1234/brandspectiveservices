import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { Reveal } from '../brand/MotionPrimitives';

interface PartnershipTiersSectionProps {
  onOpenContact?: (service?: string) => void;
}

const tiers = [
  {
    name: 'Performance Launch',
    badge: 'Growth Foundation',
    idealFor: 'Brands validating paid acquisition & quality leads.',
    highlights: [
      'Meta Ads or Google Ads Management',
      'Lead Generation & Conversion Tracking',
      'Weekly Creative & Audience Testing',
      'Transparent Weekly ROI Report',
    ],
    featured: false,
    ctaService: 'Performance Marketing',
  },
  {
    name: 'Scale & Quick Commerce',
    badge: 'Most Popular',
    idealFor: 'D2C & consumer brands scaling across paid + 10-min retail.',
    highlights: [
      'Meta + Google Ads Full-Funnel Scale',
      'Blinkit, Zepto & Instamart Management',
      'Catalogue & Listing Optimization',
      'Dedicated Senior Growth Strategist',
    ],
    featured: true,
    ctaService: 'Quick Commerce Marketing',
  },
  {
    name: 'Full-Funnel Brand Partner',
    badge: 'Complete Engine',
    idealFor: 'Ambitious brands uniting acquisition, creators & retention.',
    highlights: [
      'All Paid + Quick Commerce Channels',
      'Social Media & Influencer Collaborations',
      'WhatsApp Retention & Broadcast Flows',
      'Priority Direct Founder Access',
    ],
    featured: false,
    ctaService: 'Social Media Management',
  },
];

export const PartnershipTiersSection: React.FC<PartnershipTiersSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="partnerships"
      className="py-16 sm:py-24 bg-cream-100 text-espresso-950 border-y border-cream-400/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal className="text-center max-w-2xl mx-auto space-y-2 pb-12">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
            How We Partner
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold text-espresso-950 tracking-[-0.025em] leading-[1.08]">
            Customized scopes.{' '}
            <span className="font-editorial-italic font-normal text-gold-700">
              Built for your stage.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-espresso-700 pt-1">
            Every engagement is tailored to your ad budget, SKU catalog, and revenue goals.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className={`rounded-[24px] p-7 sm:p-8 flex flex-col justify-between transition-all ${
                tier.featured
                  ? 'bg-[#000000] text-white border-2 border-gold-400/60 shadow-lifted'
                  : 'bg-cream-50 text-espresso-950 border border-cream-400/80 shadow-cream-card'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold ${
                      tier.featured
                        ? 'bg-gold-metallic text-obsidian-950'
                        : 'bg-cream-200 text-gold-700 border border-cream-400'
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <span className={`text-xs font-mono ${tier.featured ? 'text-gold-300' : 'text-espresso-500'}`}>
                    0{idx + 1}
                  </span>
                </div>

                <h3 className={`text-2xl font-semibold ${tier.featured ? 'text-white' : 'text-espresso-950'}`}>
                  {tier.name}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed ${tier.featured ? 'text-ink-300' : 'text-espresso-700'}`}>
                  {tier.idealFor}
                </p>

                <div className={`pt-4 border-t space-y-2.5 ${tier.featured ? 'border-white/10' : 'border-cream-400/50'}`}>
                  {tier.highlights.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${tier.featured ? 'text-gold-400' : 'text-gold-700'}`} />
                      <span className={tier.featured ? 'text-ink-100' : 'text-espresso-900'}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-7">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onOpenContact?.(tier.ctaService)}
                  className={`btn-sheen w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full font-semibold text-xs sm:text-sm transition-all ${
                    tier.featured
                      ? 'bg-gold-metallic text-obsidian-950 shadow-gold-glow'
                      : 'bg-espresso-950 text-gold-200 hover:bg-gold-metallic hover:text-obsidian-950'
                  }`}
                >
                  <span>Request Custom Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
