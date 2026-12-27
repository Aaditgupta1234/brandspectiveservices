import React from 'react';
import { motion } from 'framer-motion';
import { brandConfig } from '../../data/brandConfig';
import { ArrowUpRight, TrendingUp, ArrowDownRight } from 'lucide-react';
import { Reveal, CountUpMetric } from '../brand/MotionPrimitives';

interface SelectedWorkSectionProps {
  onOpenContact?: () => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ onOpenContact }) => {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section
      id="work"
      className="py-16 sm:py-24 bg-[#000000] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-10 border-b border-white/10 text-left">
          <div className="space-y-2 max-w-xl">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Performance &amp; Selected Work
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.08]">
              Measurable ROI.{' '}
              <span className="font-editorial-italic font-normal text-gold-gradient">
                Proven across channels.
              </span>
            </h2>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenContact}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A0A0C] border border-gold-400/35 text-gold-200 text-xs sm:text-sm font-medium hover:bg-gold-metallic hover:text-obsidian-950 hover:border-transparent transition-all w-fit"
          >
            <span>Request Account Audit</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </Reveal>

        {/* Featured Campaign Analytics Showcase (incorporating Image 1 Laptop Visual + Floating KPI Badges) */}
        <Reveal className="mt-10 rounded-[24px] bg-[#060608] border border-gold-400/25 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-white/10 shadow-card group">
              <img
                src={`${baseUrl}performance-dashboard.jpg`}
                alt="Performance Marketing Analytics Dashboard showing CTR 8.5%, Cost Per Conversion down 35%, and ROAS 4.2x"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-5 text-left space-y-5">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-gold-400">
                LIVE CAMPAIGN TELEMETRY
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                Data-led optimization across Meta, Google &amp; Quick Commerce.
              </h3>
              <p className="text-sm text-ink-300 leading-relaxed">
                We track every click, conversion cost, and return on ad spend so budgets flow straight into winning campaigns.
              </p>

              {/* Floating-style KPI Badges with CountUp animations */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 pt-1">
                <motion.div whileHover={{ x: 4 }} className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#000000] border border-gold-400/30 hover:border-gold-300 transition-colors">
                  <span className="text-xs font-mono text-ink-300">Click-Through Rate</span>
                  <span className="inline-flex items-center gap-1.5 text-base font-bold text-gold-300">
                    <TrendingUp className="w-4 h-4 text-gold-400" />
                    <CountUpMetric value={8.5} decimals={1} prefix="CTR " suffix="%" />
                  </span>
                </motion.div>
                <motion.div whileHover={{ x: 4 }} className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#000000] border border-gold-400/30 hover:border-emerald-400/50 transition-colors">
                  <span className="text-xs font-mono text-ink-300">Cost Per Conversion</span>
                  <span className="inline-flex items-center gap-1.5 text-base font-bold text-emerald-400">
                    <ArrowDownRight className="w-4 h-4" />
                    <CountUpMetric value={35} suffix="% Lower CPA" />
                  </span>
                </motion.div>
                <motion.div whileHover={{ x: 4 }} className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#000000] border border-gold-400/30 hover:border-gold-300 transition-colors">
                  <span className="text-xs font-mono text-ink-300">Return on Ad Spend</span>
                  <span className="text-base font-bold text-gold-200">
                    <CountUpMetric value={4.5} decimals={1} prefix="ROAS " suffix="x" />
                  </span>
                </motion.div>
              </div>
            </div>

          </div>
        </Reveal>

        {/* Case Studies Cards Row */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {brandConfig.projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl bg-[#060608] border border-white/[0.08] hover:border-gold-400/45 p-6 flex flex-col justify-between transition-colors text-left"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-gold-950/90 border border-gold-400/30 text-[10px] font-mono uppercase tracking-widest text-gold-300">
                    Case 0{idx + 1}
                  </span>
                  <span className="text-[11px] font-mono text-ink-400">{project.clientPlaceholder}</span>
                </div>

                <div className="pt-2">
                  <div className="text-3xl sm:text-4xl font-semibold text-gold-gradient">
                    {project.headlineStat}
                  </div>
                  <div className="text-xs text-gold-200/80 font-mono mt-0.5">
                    {project.statLabel}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-white pt-1 group-hover:text-gold-200 transition-colors">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-ink-300 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-white/[0.08] flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.scope.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-full bg-[#000000] border border-white/10 text-[10px] font-mono text-ink-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="shrink-0 text-xs font-semibold text-gold-300 hover:text-gold-200 inline-flex items-center gap-1"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
