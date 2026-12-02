import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { brandConfig } from '../../data/brandConfig';
import { ArrowRight, ShieldCheck, Target, TrendingUp, Layers, RefreshCw } from 'lucide-react';
import { Reveal } from '../brand/MotionPrimitives';

interface ApproachSectionProps {
  onOpenContact?: () => void;
}

export const ApproachSection: React.FC<ApproachSectionProps> = ({ onOpenContact }) => {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const icons = [ShieldCheck, Target, Layers, TrendingUp];
  const activeStage = brandConfig.approach[activeStageIdx];

  return (
    <section
      id="approach"
      className="py-16 sm:py-24 bg-[#000000] text-white relative overflow-hidden border-b border-white/[0.08]"
    >
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #D9B482 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Left: Concise Loop Explanation & Animated Stage Panel (6 Cols) */}
          <Reveal className="lg:col-span-6 text-left space-y-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-gold-400 font-medium">
              <RefreshCw className="w-3.5 h-3.5 text-gold-400 animate-spin" style={{ animationDuration: '12s' }} />
              <span>90-Day Growth Loop</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.08]">
              We live inside a loop of{' '}
              <span className="font-editorial-italic font-normal text-gold-gradient block sm:inline">
                compounding growth.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-ink-300 leading-relaxed max-w-lg">
              Understand → Strategise → Execute → Optimise. Repeat until unit economics scale effortlessly.
            </p>

            {/* Active Stage Crossfade Card */}
            <div className="p-6 rounded-2xl bg-[#060608] border border-gold-400/25 min-h-[190px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-3.5"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-gold-300 font-semibold">
                      STAGE {activeStage.step} · {activeStage.title}
                    </span>
                    <span className="text-[11px] font-mono text-gold-200 px-2.5 py-0.5 rounded-full bg-[#000000] border border-gold-400/25">
                      {activeStage.timeline}
                    </span>
                  </div>
                  <p className="text-sm text-ink-200 leading-relaxed">
                    {activeStage.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeStage.points.map((pt, pIdx) => (
                      <span
                        key={pIdx}
                        className="px-3 py-1 rounded-full bg-[#000000] border border-white/10 text-xs text-ink-200"
                      >
                        {pt}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Right: Animated 2x2 Circular Growth Matrix (6 Cols) */}
          <div className="lg:col-span-6 relative">
            <div className="relative p-5 sm:p-7 rounded-[28px] bg-[#030304] border border-gold-400/20 shadow-card">
              {/* Rotating Orbital Gold Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                className="hidden sm:block absolute inset-12 rounded-full border border-dashed border-gold-400/30 pointer-events-none"
              />

              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4">
                {brandConfig.approach.map((stage, idx) => {
                  const Icon = icons[idx % icons.length];
                  const isActive = idx === activeStageIdx;
                  return (
                    <motion.button
                      key={stage.step}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveStageIdx(idx)}
                      className={`text-left p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between min-h-[150px] ${
                        isActive
                          ? 'bg-gradient-to-br from-[#120D06] to-[#08080A] border-gold-400/70 shadow-gold-glow'
                          : 'bg-[#08080A] border-white/[0.08] hover:border-gold-400/35'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
                          isActive
                            ? 'bg-gold-metallic text-obsidian-950 border-transparent'
                            : 'bg-[#000000] text-gold-300 border-gold-400/25'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-gold-300">
                          {stage.timeline}
                        </span>
                      </div>

                      <div className="pt-4">
                        <span className="text-[10px] font-mono text-ink-400 block">
                          STAGE {stage.step}
                        </span>
                        <div className="text-lg sm:text-xl font-semibold text-white mt-0.5">
                          {stage.title}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        {/* Compact Audit Banner */}
        <Reveal delay={0.1} className="mt-10 p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-[#110C06] via-[#0A0A0C] to-[#060608] border border-gold-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-white">
              Want a complimentary audit of your Amazon, Flipkart, Meta, or Google accounts?
            </h3>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenContact}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm transition-all whitespace-nowrap focus-ring shadow-gold-glow"
          >
            <span>Request Free Audit</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </Reveal>

      </div>
    </section>
  );
};
