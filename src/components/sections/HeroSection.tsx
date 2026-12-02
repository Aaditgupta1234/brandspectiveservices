import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BrandDivider } from '../brand/MotionPrimitives';

interface HeroSectionProps {
  onOpenContact?: () => void;
}

const rotatingPhrases = [
  'lasting impact.',
  'marketplace scale.',
  'compounding ROI.',
];

const channelTicker = [
  'Amazon Sponsored Ads & DSP',
  'Flipkart PLA & Brand Days',
  'Blinkit · Zepto · Instamart',
  'Meta Paid Social & Reels',
  'Google Search & PMax',
  'Sub-Second Shopify Storefronts',
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const baseUrl = import.meta.env.BASE_URL;
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % rotatingPhrases.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 overflow-hidden bg-[#000000] border-b border-white/[0.08]"
    >
      {/* Subtle architectural grid + restrained champagne spotlight over pure black */}
      <div className="absolute inset-0 editorial-grid-pattern opacity-35 pointer-events-none" />
      <motion.div
        animate={{ opacity: [0.4, 0.65, 0.4], scale: [1, 1.03, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-[780px] h-[440px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 25%, rgba(217, 180, 130, 0.12), rgba(182, 139, 86, 0.02) 50%, transparent 72%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Floating Brandspective Metallic Emblem Crest */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-5 relative w-fit"
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#070708] border border-gold-400/40 flex items-center justify-center shadow-gold-glow"
          >
            <img
              src={`${baseUrl}logo-emblem-new.png`}
              alt="Brandspective Emblem"
              className="w-10 sm:w-12 h-auto object-contain"
            />
            <span className="absolute -inset-px rounded-2xl border border-gold-200/20 pointer-events-none" />
          </motion.div>
        </motion.div>

        {/* Brand Signature Divider echoing the logo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-5"
        >
          <BrandDivider label="PERFORMANCE MARKETING AGENCY" />
        </motion.div>

        {/* Bold Kinetic Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-6xl lg:text-[68px] font-semibold text-white tracking-[-0.03em] leading-[1.06]"
        >
          Not hype. Just{' '}
          <span className="inline-block min-w-[260px] sm:min-w-[420px]">
            <AnimatePresence mode="wait">
              <motion.span
                key={rotatingPhrases[phraseIdx]}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial-italic font-normal text-gold-gradient inline-block"
              >
                {rotatingPhrases[phraseIdx]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.h1>

        {/* Concise 1-Sentence Punchy Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="mt-5 text-base sm:text-xl text-ink-200 max-w-2xl mx-auto leading-relaxed"
        >
          Paid media, marketplace scale, and sub-second storefronts — built in Dehradun for ambitious Indian brands.
        </motion.p>

        {/* Pill CTA Group */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.36 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenContact}
            className="group inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-4 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm sm:text-base tracking-tight transition-all duration-200 shadow-gold-glow focus-ring"
          >
            <span>Talk to us.</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.button>

          <motion.a
            href="#work"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-4 rounded-full bg-[#08080A] border border-white/15 text-ink-100 font-medium text-sm sm:text-base tracking-tight hover:bg-[#101012] hover:border-gold-400/50 transition-all duration-200 focus-ring"
          >
            <span>See our work</span>
            <ArrowUpRight className="w-4 h-4 text-gold-400 group-hover:text-gold-200 transition-colors" />
          </motion.a>
        </motion.div>

      </div>

      {/* Continuous Channel Marquee Strip */}
      <div className="relative mt-14 pt-5 border-t border-white/[0.07] mask-marquee-light overflow-hidden">
        <div className="flex w-max animate-marquee gap-8 items-center">
          {[...channelTicker, ...channelTicker].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-8 text-xs font-mono uppercase tracking-[0.18em] text-ink-300 whitespace-nowrap"
            >
              <span className="hover:text-gold-300 transition-colors">{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400/70" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
