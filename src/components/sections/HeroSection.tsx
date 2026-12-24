import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Zap, ShoppingBag, BarChart3, Search, Heart, User, Home } from 'lucide-react';
import { brandConfig } from '../../data/brandConfig';

interface HeroSectionProps {
  onOpenContact?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden bg-[#000000]"
    >
      {/* Subtle warm champagne glow on right behind visual showcase */}
      <div
        className="absolute top-10 right-0 w-[680px] h-[540px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 65% 45%, rgba(214, 174, 114, 0.22), rgba(169, 123, 63, 0.06) 45%, transparent 72%)',
        }}
      />
      <div className="absolute inset-0 editorial-grid-pattern opacity-25 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: High-Impact Headline & CTAs (7 Cols) */}
          <div className="lg:col-span-7 text-left space-y-6">

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-gold-300"
            >
              PERFORMANCE · QUICK COMMERCE · BRAND GROWTH
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] font-semibold text-white tracking-[-0.03em] leading-[1.08]"
            >
              Drive Performance.
              <br />
              Accelerate Quick Commerce.
              <br />
              <span className="text-gold-gradient">Grow Your Brand.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-sm sm:text-lg text-ink-200 max-w-xl leading-relaxed"
            >
              <strong className="text-white font-semibold">We Build Brands. We Create Growth.</strong>{' '}
              {brandConfig.subTagline}
            </motion.p>

            {/* Pill Action Row matching mockup */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.a
                href="#services"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm tracking-tight transition-all shadow-gold-glow focus-ring"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenContact}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#070708] border border-gold-400/50 text-gold-200 font-medium text-sm tracking-tight hover:bg-gold-950/60 hover:border-gold-300 transition-all focus-ring"
              >
                Get in Touch
              </motion.button>
            </motion.div>

          </div>

          {/* Right Column: Interactive 3D-Style Commerce & Growth Visual (5 Cols — matching uploaded mockups) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] sm:min-h-[430px]"
          >
            {/* Background Ascending Gold Bars & Swoosh Arrow */}
            <svg
              viewBox="0 0 360 320"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-85"
            >
              <defs>
                <linearGradient id="heroGoldBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F0D9B5" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#855E2D" stopOpacity="0.15" />
                </linearGradient>
                <linearGradient id="heroArrow" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#A97B3F" />
                  <stop offset="60%" stopColor="#E5C38E" />
                  <stop offset="100%" stopColor="#FAF0DF" />
                </linearGradient>
              </defs>
              {/* 4 Ascending Bars behind phone */}
              <rect x="110" y="210" width="26" height="80" rx="4" fill="url(#heroGoldBar)" opacity="0.35" />
              <rect x="148" y="175" width="26" height="115" rx="4" fill="url(#heroGoldBar)" opacity="0.48" />
              <rect x="186" y="135" width="26" height="155" rx="4" fill="url(#heroGoldBar)" opacity="0.62" />
              <rect x="224" y="95" width="26" height="195" rx="4" fill="url(#heroGoldBar)" opacity="0.75" />
              {/* Sweeping Upward Growth Arrow */}
              <path
                d="M30 250 C140 230, 225 170, 318 66"
                stroke="url(#heroArrow)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path d="M294 64 L326 56 L320 88 Z" fill="#FAF0DF" />
            </svg>

            {/* Central Tilted Smartphone Commerce Frame */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-[215px] sm:w-[235px] rounded-[34px] bg-[#0B0B0E] border-[3px] border-gold-300/60 p-3 shadow-lifted rotate-[3deg]"
            >
              {/* Dynamic Island Notch */}
              <div className="mx-auto w-16 h-3.5 rounded-full bg-black border border-white/10 mb-2.5" />

              {/* Screen Content */}
              <div className="rounded-[24px] bg-gradient-to-b from-[#17130D] via-[#0B0B0D] to-[#060608] border border-white/10 p-3.5 space-y-3 text-left">
                {/* 10-Min Delivery Badge */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-metallic text-obsidian-950 text-[9px] font-bold uppercase tracking-wider">
                    <Zap className="w-2.5 h-2.5" />
                    10 min Delivery
                  </span>
                  <span className="text-[9px] font-mono text-gold-300">LIVE</span>
                </div>

                {/* Featured Product Card */}
                <div className="rounded-xl bg-[#000000]/80 border border-gold-400/25 p-3 text-center space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-gold-200/20 to-gold-600/10 border border-gold-400/30 flex items-center justify-center text-gold-300">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div className="text-[11px] font-semibold text-white">D2C Flagship SKU</div>
                  <div className="w-full py-1.5 rounded-full bg-gold-metallic text-obsidian-950 text-[10px] font-bold text-center">
                    Add to Cart
                  </div>
                </div>

                {/* Quick Commerce Mini Tiles */}
                <div className="grid grid-cols-3 gap-1.5">
                  {['Blinkit', 'Zepto', 'Instamart'].map((app) => (
                    <div
                      key={app}
                      className="py-1.5 px-1 rounded-lg bg-[#121216] border border-white/10 text-center text-[8.5px] font-mono text-gold-200"
                    >
                      {app}
                    </div>
                  ))}
                </div>

                {/* Phone Bottom Bar */}
                <div className="pt-2 border-t border-white/10 flex items-center justify-around text-ink-400">
                  <Home className="w-3.5 h-3.5 text-gold-300" />
                  <Search className="w-3.5 h-3.5" />
                  <Heart className="w-3.5 h-3.5" />
                  <User className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>

            {/* Floating Glass Card 1: ROAS 4.5x */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="absolute top-6 left-1 sm:left-4 z-20 rounded-xl bg-[#100D08]/85 backdrop-blur-md border border-gold-400/40 px-4 py-3 shadow-card text-left"
            >
              <div className="text-[10px] font-mono uppercase tracking-wider text-gold-300">ROAS</div>
              <div className="text-2xl font-bold text-white leading-tight">4.5x</div>
              <div className="flex items-end gap-1 pt-1.5 h-5">
                <span className="w-1.5 h-2 rounded-xs bg-gold-500/60" />
                <span className="w-1.5 h-3 rounded-xs bg-gold-400/80" />
                <span className="w-1.5 h-4 rounded-xs bg-gold-300" />
                <span className="w-1.5 h-5 rounded-xs bg-gold-100" />
              </div>
            </motion.div>

            {/* Floating Glass Card 2: Higher Conversions */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="hidden sm:flex items-center gap-2.5 absolute bottom-12 left-0 z-20 rounded-xl bg-[#100D08]/85 backdrop-blur-md border border-gold-400/35 px-3.5 py-2.5 shadow-card text-left"
            >
              <div className="w-8 h-8 rounded-lg bg-gold-950 border border-gold-400/30 flex items-center justify-center text-gold-300">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white">Higher</div>
                <div className="text-[11px] text-gold-300">Conversions</div>
              </div>
            </motion.div>

            {/* Floating Glass Card 3: Faster Sales */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.9, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
              className="absolute top-1/2 -translate-y-1/2 right-0 sm:right-2 z-20 rounded-xl bg-[#100D08]/85 backdrop-blur-md border border-gold-400/40 px-3.5 py-2.5 shadow-card text-center"
            >
              <div className="w-7 h-7 mx-auto rounded-full bg-gold-metallic text-obsidian-950 flex items-center justify-center mb-1">
                <TrendingUp className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs font-semibold text-white">Faster</div>
              <div className="text-[11px] text-gold-300">Sales</div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
