import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { CountUpMetric, Reveal } from '../brand/MotionPrimitives';

interface ShowOffSectionProps {
  onOpenContact?: () => void;
}

export const ShowOffSection: React.FC<ShowOffSectionProps> = ({ onOpenContact }) => {
  return (
    <section className="py-16 sm:py-20 bg-[#030304] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 text-left">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-gold-400">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>The Show-Off Section</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.08]">
              What matters in an agency?{' '}
              <span className="font-editorial-italic font-normal text-gold-gradient block sm:inline">
                Numbers.
              </span>
            </h2>
          </div>
          <span className="text-xs font-mono text-gold-300/80 uppercase tracking-wider">
            Verified Portfolio Benchmarks
          </span>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0 }}
            whileHover={{ y: -4 }}
            className="p-6 rounded-2xl bg-[#08080A] border border-white/[0.08] hover:border-gold-400/50 transition-colors flex flex-col justify-between min-h-[185px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-ink-400">ROAS BENCHMARK</span>
              <TrendingUp className="w-4 h-4 text-gold-400" />
            </div>
            <div className="pt-4">
              <CountUpMetric value={3.4} decimals={1} suffix="x" className="text-4xl sm:text-5xl font-semibold text-gold-gradient" />
              <div className="text-sm font-semibold text-white mt-2">Blended ROAS</div>
              <p className="text-xs text-ink-300 mt-1">Amazon &amp; Quick Commerce</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            whileHover={{ y: -4 }}
            className="p-6 rounded-2xl bg-[#08080A] border border-white/[0.08] hover:border-gold-400/50 transition-colors flex flex-col justify-between min-h-[185px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-ink-400">AD EFFICIENCY</span>
              <ShieldCheck className="w-4 h-4 text-gold-400" />
            </div>
            <div className="pt-4">
              <CountUpMetric value={58} suffix="%" className="text-4xl sm:text-5xl font-semibold text-gold-gradient" />
              <div className="text-sm font-semibold text-white mt-2">Wasted Spend Cut</div>
              <p className="text-xs text-ink-300 mt-1">Weekly negative keyword pruning</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            whileHover={{ y: -4 }}
            className="p-6 rounded-2xl bg-[#08080A] border border-white/[0.08] hover:border-gold-400/50 transition-colors flex flex-col justify-between min-h-[185px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-ink-400">SPEED TO CHECKOUT</span>
              <Layers className="w-4 h-4 text-gold-400" />
            </div>
            <div className="pt-4">
              <CountUpMetric value={800} prefix="<" suffix="ms" className="text-4xl sm:text-5xl font-semibold text-gold-gradient" />
              <div className="text-sm font-semibold text-white mt-2">Mobile Page Load</div>
              <p className="text-xs text-ink-300 mt-1">+42% checkout completion lift</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            whileHover={{ y: -4 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-[#120D06] via-[#0A0A0C] to-[#060608] border border-gold-400/40 flex flex-col justify-between min-h-[185px]"
          >
            <div className="text-[10px] font-mono uppercase tracking-widest text-gold-300">
              SENIOR ACCESS
            </div>
            <div className="space-y-2 py-2">
              <div className="text-lg font-semibold text-white leading-snug">
                Like what you see?
              </div>
              <p className="text-xs text-ink-300">
                Work directly with the strategists inside your accounts.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenContact}
              className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-xs transition-all shadow-gold-glow w-fit"
            >
              <span>Contact us.</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </motion.button>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
