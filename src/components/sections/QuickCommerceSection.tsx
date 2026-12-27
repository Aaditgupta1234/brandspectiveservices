import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Layers, Megaphone, Compass, ArrowRight } from 'lucide-react';
import { brandConfig } from '../../data/brandConfig';
import { Reveal } from '../brand/MotionPrimitives';

interface QuickCommerceSectionProps {
  onSelectService?: (serviceTitle?: string) => void;
}

export const QuickCommerceSection: React.FC<QuickCommerceSectionProps> = ({ onSelectService }) => {
  const { quickCommerce } = brandConfig;
  const icons = [Compass, Layers, Megaphone];

  return (
    <section
      id="quick-commerce"
      className="py-16 sm:py-24 bg-cream-100 text-espresso-950 border-y border-cream-400/50 relative overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-cream-400/60">
          <Reveal className="lg:col-span-7 text-left space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-espresso-950 text-gold-200 text-[11px] font-mono uppercase tracking-[0.2em]">
              <Zap className="w-3.5 h-3.5 text-gold-300" />
              <span>{quickCommerce.eyebrow} · 10-Min Delivery</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-semibold text-espresso-950 tracking-[-0.025em] leading-[1.08]">
              {quickCommerce.headline}{' '}
              <span className="font-editorial-italic font-normal text-gold-700 block sm:inline">
                {quickCommerce.headlineAccent}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-espresso-700 max-w-xl leading-relaxed">
              {quickCommerce.leadText}
            </p>
          </Reveal>

          {/* 3 Dark Luxury Platform Cards (Blinkit, Zepto, Swiggy Instamart) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 text-left">
            {quickCommerce.platforms.map((platform, idx) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ x: 4 }}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-espresso-950 border border-gold-400/35 shadow-subtle"
              >
                <div className="flex items-center gap-2.5">
                  <motion.span
                    animate={{ scale: [1, 1.45, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: idx * 0.35 }}
                    className="w-2 h-2 rounded-full bg-gold-300 shadow-[0_0_8px_rgba(240,217,181,0.85)]"
                  />
                  <span className="text-sm font-semibold text-white">{platform.name}</span>
                </div>
                <span className="text-[11px] font-mono text-gold-300 hidden sm:inline">
                  {platform.focus}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3 Core Quick Commerce Pillars */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
          {quickCommerce.pillars.map((pillar, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group p-6 sm:p-7 rounded-2xl bg-cream-50 border border-cream-400/80 hover:border-gold-600 transition-all flex flex-col justify-between shadow-cream-card"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-cream-400/50">
                    <span className="font-editorial text-2xl text-gold-700">
                      {pillar.number}.
                    </span>
                    <div className="w-9 h-9 rounded-full bg-espresso-950 text-gold-300 flex items-center justify-center group-hover:bg-gold-metallic group-hover:text-obsidian-950 transition-all">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-espresso-950 pt-4 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-espresso-700 leading-relaxed pt-2">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-8 pt-6 border-t border-cream-400/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
          <span className="text-xs sm:text-sm text-espresso-700">
            Grow across <strong className="text-espresso-950">Blinkit, Zepto &amp; Swiggy Instamart</strong> with inventory-aware sponsored campaigns.
          </span>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onSelectService?.('Quick Commerce Marketing')}
            className="btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-espresso-950 text-gold-200 hover:bg-gold-metallic hover:text-obsidian-950 font-semibold text-xs sm:text-sm transition-all shadow-subtle w-fit focus-ring"
          >
            <span>Scale on Quick Commerce</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

      </div>
    </section>
  );
};
