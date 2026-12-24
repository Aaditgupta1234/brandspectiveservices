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
  const baseUrl = import.meta.env.BASE_URL;
  const icons = [Compass, Layers, Megaphone];

  return (
    <section
      id="quick-commerce"
      className="py-16 sm:py-24 bg-[#030304] border-b border-white/[0.08] relative overflow-hidden"
    >
      {/* Subtle warm radial glow */}
      <div
        className="absolute -top-24 right-0 w-[560px] h-[420px] pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at 70% 30%, rgba(217, 180, 130, 0.14), rgba(182, 139, 86, 0.02) 55%, transparent 75%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-[#000000] border border-gold-400/25 p-6 sm:p-10 lg:p-12 shadow-card relative overflow-hidden">
          <img
            src={`${baseUrl}logo-emblem-new.png`}
            alt=""
            aria-hidden="true"
            className="absolute -bottom-8 -right-6 w-48 h-auto opacity-[0.045] pointer-events-none select-none"
          />

          {/* Top Split: Positioning & Quick-Commerce Platform Badges */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-white/10">
            <Reveal className="lg:col-span-7 text-left space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#08080A] border border-gold-400/35 text-[11px] font-mono uppercase tracking-[0.2em] text-gold-300">
                <Zap className="w-3.5 h-3.5 text-gold-400" />
                <span>{quickCommerce.eyebrow} · Dedicated Practice</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.08]">
                {quickCommerce.headline}{' '}
                <span className="font-editorial-italic font-normal text-gold-gradient block sm:inline">
                  {quickCommerce.headlineAccent}
                </span>
              </h2>

              <p className="text-sm sm:text-base text-ink-200 max-w-xl leading-relaxed">
                {quickCommerce.leadText}
              </p>
            </Reveal>

            {/* Active 10-Min Platforms Strip */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 text-left">
              {quickCommerce.platforms.map((platform, idx) => (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#070708] border border-white/10 hover:border-gold-400/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-gold-400 shadow-[0_0_8px_rgba(217,180,130,0.8)]" />
                    <span className="text-sm font-semibold text-white">{platform.name}</span>
                  </div>
                  <span className="text-[11px] font-mono text-gold-300/85 hidden sm:inline">
                    {platform.focus}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 3 Core Quick Commerce Pillars */}
          <div className="relative mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
            {quickCommerce.pillars.map((pillar, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group p-6 rounded-2xl bg-[#070708] border border-white/[0.08] hover:border-gold-400/50 transition-colors flex flex-col justify-between shadow-subtle"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                      <span className="font-editorial text-2xl text-gold-gradient">
                        {pillar.number}.
                      </span>
                      <div className="w-9 h-9 rounded-full bg-[#000000] border border-gold-400/25 flex items-center justify-center text-gold-300 group-hover:bg-gold-metallic group-hover:text-obsidian-950 transition-all">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-white pt-4 group-hover:text-gold-200 transition-colors leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-300 leading-relaxed pt-2">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Action Bar */}
          <div className="relative mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
            <span className="text-xs sm:text-sm text-ink-300">
              Launch and scale on <strong className="text-white">Blinkit, Zepto &amp; Swiggy Instamart</strong> with margin-safe ad pacing.
            </span>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectService?.('Quick Commerce Marketing')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-xs sm:text-sm transition-all shadow-gold-glow w-fit focus-ring"
            >
              <span>Scale on Quick Commerce</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>

        </div>
      </div>
    </section>
  );
};
