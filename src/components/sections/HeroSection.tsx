import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, TrendingUp, Zap, ShoppingBag, BarChart3, Search, Heart, User, Home } from 'lucide-react';
import { brandConfig } from '../../data/brandConfig';
import { CountUpMetric } from '../brand/MotionPrimitives';

interface HeroSectionProps {
  onOpenContact?: () => void;
}

const rotatingEndings = [
  'Grow Your Brand.',
  'Scale Every Channel.',
  'Multiply Your ROI.',
];

const channelTicker = [
  'Performance Marketing',
  'Blinkit · Zepto · Swiggy Instamart',
  'Meta Ads Management',
  'Google Ads Management',
  'Social Media Management',
  'Lead Generation',
  'Influencer Marketing',
  'WhatsApp Marketing',
];

const floatingParticles = [
  { left: '62%', top: '18%', delay: 0, dur: 4.5 },
  { left: '84%', top: '25%', delay: 1.2, dur: 5.2 },
  { left: '55%', top: '65%', delay: 0.7, dur: 4.8 },
  { left: '90%', top: '72%', delay: 1.8, dur: 5.6 },
  { left: '72%', top: '82%', delay: 0.4, dur: 4.1 },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const [endingIdx, setEndingIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setEndingIdx((prev) => (prev + 1) % rotatingEndings.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative pt-28 pb-8 sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14 overflow-hidden bg-[#000000]"
    >
      {/* Pulsing warm champagne glow behind visual showcase */}
      <motion.div
        animate={{ opacity: [0.55, 0.9, 0.55], scale: [1, 1.05, 1] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-10 right-0 w-[680px] h-[540px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 65% 45%, rgba(214, 174, 114, 0.22), rgba(169, 123, 63, 0.06) 45%, transparent 72%)',
        }}
      />
      <div className="absolute inset-0 editorial-grid-pattern opacity-25 pointer-events-none" />

      {/* Ambient Floating Gold Particles */}
      {floatingParticles.map((p, idx) => (
        <motion.span
          key={idx}
          style={{ left: p.left, top: p.top }}
          animate={{ y: [0, -18, 0], opacity: [0.2, 0.85, 0.2], scale: [0.9, 1.2, 0.9] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute w-1.5 h-1.5 rounded-full bg-gold-300 shadow-[0_0_10px_rgba(240,217,181,0.9)] pointer-events-none"
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: High-Impact Headline & CTAs (7 Cols) */}
          <div className="lg:col-span-7 text-left space-y-6">

            <motion.div
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-gold-300"
            >
              <motion.span
                animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-gold-300"
              />
              <span>PERFORMANCE · QUICK COMMERCE · BRAND GROWTH</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] font-semibold text-white tracking-[-0.03em] leading-[1.08]"
            >
              Drive Performance.
              <br />
              Accelerate Quick Commerce.
              <br />
              <span className="inline-block min-h-[1.15em]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingEndings[endingIdx]}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="text-gold-gradient inline-block"
                  >
                    {rotatingEndings[endingIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="text-sm sm:text-lg text-ink-200 max-w-xl leading-relaxed"
            >
              <strong className="text-white font-semibold">We Build Brands. We Create Growth.</strong>{' '}
              {brandConfig.subTagline}
            </motion.p>

            {/* Pill Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.a
                href="#services"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="btn-sheen group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm tracking-tight transition-all shadow-gold-glow focus-ring"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenContact}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#070708] border border-gold-400/50 text-gold-200 font-medium text-sm tracking-tight hover:bg-gold-950/60 hover:border-gold-300 transition-all focus-ring"
              >
                Get in Touch
              </motion.button>
            </motion.div>

          </div>

          {/* Right Column: Interactive 3D-Style Commerce & Growth Visual (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] sm:min-h-[430px]"
          >
            {/* Animated Ascending Gold Bars & Drawing Growth Arrow */}
            <svg
              viewBox="0 0 360 320"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-90"
            >
              <defs>
                <linearGradient id="heroGoldBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F0D9B5" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#855E2D" stopOpacity="0.16" />
                </linearGradient>
                <linearGradient id="heroArrow" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#A97B3F" />
                  <stop offset="60%" stopColor="#E5C38E" />
                  <stop offset="100%" stopColor="#FAF0DF" />
                </linearGradient>
              </defs>

              {/* 4 Animated Ascending Bars */}
              {[
                { x: 110, y: 210, h: 80, op: 0.35, d: 0.25 },
                { x: 148, y: 175, h: 115, op: 0.48, d: 0.35 },
                { x: 186, y: 135, h: 155, op: 0.62, d: 0.45 },
                { x: 224, y: 95, h: 195, op: 0.78, d: 0.55 },
              ].map((bar, i) => (
                <motion.rect
                  key={i}
                  x={bar.x}
                  y={bar.y}
                  width="26"
                  height={bar.h}
                  rx="4"
                  fill="url(#heroGoldBar)"
                  opacity={bar.op}
                  style={{ transformOrigin: `${bar.x + 13}px 290px` }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.65, delay: bar.d, ease: [0.22, 1, 0.36, 1] }}
                />
              ))}

              {/* Drawing Upward Growth Arrow */}
              <motion.path
                d="M30 250 C140 230, 225 170, 318 66"
                stroke="url(#heroArrow)"
                strokeWidth="7"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M294 64 L326 56 L320 88 Z"
                fill="#FAF0DF"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: 1.35 }}
                style={{ transformOrigin: '310px 72px' }}
              />
            </svg>

            {/* Central Tilted Smartphone Commerce Frame */}
            <motion.div
              animate={{ y: [0, -7, 0], rotate: [3, 2, 3] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.03, rotate: 0 }}
              className="relative z-10 w-[215px] sm:w-[235px] rounded-[34px] bg-[#0B0B0E] border-[3px] border-gold-300/60 p-3 shadow-lifted cursor-default"
            >
              <div className="mx-auto w-16 h-3.5 rounded-full bg-black border border-white/10 mb-2.5" />

              <div className="rounded-[24px] bg-gradient-to-b from-[#17130D] via-[#0B0B0D] to-[#060608] border border-white/10 p-3.5 space-y-3 text-left">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-metallic text-obsidian-950 text-[9px] font-bold uppercase tracking-wider">
                    <Zap className="w-2.5 h-2.5" />
                    10 min Delivery
                  </span>
                  <span className="inline-flex items-center gap-1 text-[9px] font-mono text-gold-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE
                  </span>
                </div>

                <div className="rounded-xl bg-[#000000]/80 border border-gold-400/25 p-3 text-center space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-gold-200/20 to-gold-600/10 border border-gold-400/30 flex items-center justify-center text-gold-300">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div className="text-[11px] font-semibold text-white">D2C Flagship SKU</div>
                  <div className="w-full py-1.5 rounded-full bg-gold-metallic text-obsidian-950 text-[10px] font-bold text-center">
                    Add to Cart
                  </div>
                </div>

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

                <div className="pt-2 border-t border-white/10 flex items-center justify-around text-ink-400">
                  <Home className="w-3.5 h-3.5 text-gold-300" />
                  <Search className="w-3.5 h-3.5" />
                  <Heart className="w-3.5 h-3.5" />
                  <User className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>

            {/* Floating Glass Card 1: Animated ROAS 4.5x */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0, y: [0, -7, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.5 },
                x: { duration: 0.5, delay: 0.5 },
                y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
              }}
              className="absolute top-6 left-1 sm:left-4 z-20 rounded-xl bg-[#100D08]/85 backdrop-blur-md border border-gold-400/40 px-4 py-3 shadow-card text-left"
            >
              <div className="text-[10px] font-mono uppercase tracking-wider text-gold-300">ROAS</div>
              <CountUpMetric value={4.5} decimals={1} suffix="x" className="text-2xl font-bold text-white leading-tight block" />
              <div className="flex items-end gap-1 pt-1.5 h-5">
                <motion.span animate={{ scaleY: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity, delay: 0 }} className="w-1.5 h-2 rounded-xs bg-gold-500/60 origin-bottom" />
                <motion.span animate={{ scaleY: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }} className="w-1.5 h-3 rounded-xs bg-gold-400/80 origin-bottom" />
                <motion.span animate={{ scaleY: [0.8, 1, 0.8] }} transition={{ duration: 2, repeat: Infinity, delay: 0.4 }} className="w-1.5 h-4 rounded-xs bg-gold-300 origin-bottom" />
                <motion.span animate={{ scaleY: [0.85, 1, 0.85] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} className="w-1.5 h-5 rounded-xs bg-gold-100 origin-bottom" />
              </div>
            </motion.div>

            {/* Floating Glass Card 2: Higher Conversions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: [0, 6, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.65 },
                y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
              }}
              className="hidden sm:flex items-center gap-2.5 absolute bottom-10 sm:-left-4 lg:-left-10 z-20 rounded-xl bg-[#100D08]/85 backdrop-blur-md border border-gold-400/35 px-3.5 py-2.5 shadow-card text-left"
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
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.8 },
                x: { duration: 0.5, delay: 0.8 },
                y: { duration: 3.9, repeat: Infinity, ease: 'easeInOut', delay: 1.1 },
              }}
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

      {/* Continuous Channel Marquee Ticker */}
      <div className="relative mt-12 pt-5 border-t border-white/[0.07] mask-marquee-light overflow-hidden">
        <div className="flex w-max animate-marquee gap-8 items-center">
          {[...channelTicker, ...channelTicker].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-8 text-[11px] font-mono uppercase tracking-[0.2em] text-ink-300 whitespace-nowrap"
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
