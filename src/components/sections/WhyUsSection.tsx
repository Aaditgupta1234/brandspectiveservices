import React from 'react';
import { motion } from 'framer-motion';
import { brandConfig } from '../../data/brandConfig';
import { Sliders, Sparkles, Crosshair, Filter, MessageSquare, Rocket, ArrowRight } from 'lucide-react';
import { Reveal } from '../brand/MotionPrimitives';

interface WhyUsSectionProps {
  onOpenContact?: () => void;
}

export const WhyUsSection: React.FC<WhyUsSectionProps> = ({ onOpenContact }) => {
  const iconList = [Sliders, Sparkles, Crosshair, Filter, MessageSquare, Rocket];

  return (
    <section
      id="why-us"
      className="py-16 sm:py-24 bg-[#000000] gold-wave-bg border-b border-white/[0.08] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Row: Left Headline + Right Script Signature (matching mockup) */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-gold-400/20 text-left">
          <div className="lg:col-span-5 space-y-2">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white tracking-tight leading-[1.12]">
              Why Choose{' '}
              <span className="text-gold-gradient block">Brandspective?</span>
            </h2>
            <p className="text-sm text-ink-300 max-w-sm">
              Your growth partner for performance, quick commerce, and lasting brand presence.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-y-6 gap-x-4 lg:divide-x lg:divide-gold-400/20">
            {brandConfig.principles.map((item, idx) => {
              const Icon = iconList[idx % iconList.length];
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center text-center px-3 space-y-2.5 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0A0A0C] border border-gold-400/35 flex items-center justify-center text-gold-300 group-hover:bg-gold-metallic group-hover:text-obsidian-950 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-white leading-snug">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-ink-400 leading-snug">
                    {item.practicalApplication}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Reveal>

        {/* Bottom Floating Warm Cream Pill CTA Banner */}
        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <motion.div
            whileHover={{ y: -2 }}
            className="w-full max-w-4xl rounded-3xl sm:rounded-full bg-cream-100 text-espresso-950 px-6 sm:px-8 py-4 sm:py-3.5 border border-gold-300/60 shadow-lifted flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 text-center sm:text-left">
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-9 h-9 rounded-full bg-espresso-950 text-gold-300 flex items-center justify-center shrink-0"
              >
                <Rocket className="w-4 h-4" />
              </motion.div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <span className="text-sm sm:text-base font-bold text-espresso-950">
                  {brandConfig.cta.headline}
                </span>
                <span className="hidden sm:inline text-gold-600">|</span>
                <span className="text-xs sm:text-sm text-espresso-700">
                  {brandConfig.cta.subtext}
                </span>
              </div>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenContact}
              className="btn-sheen shrink-0 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-xs sm:text-sm shadow-gold-glow focus-ring"
            >
              <span>{brandConfig.cta.buttonText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </motion.div>
        </Reveal>

      </div>
    </section>
  );
};
