import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { brandConfig, ProjectItem } from '../../data/brandConfig';
import { ArrowUpRight, TrendingUp, ArrowDownRight, X, CheckCircle2 } from 'lucide-react';
import { Reveal, CountUpMetric } from '../brand/MotionPrimitives';

interface SelectedWorkSectionProps {
  onOpenContact?: (service?: string) => void;
}

type TelemetryChannel = 'Meta Ads' | 'Google Ads' | 'Quick Commerce';

const telemetryData: Record<
  TelemetryChannel,
  {
    ctr: number;
    cpaDrop: number;
    roas: number;
    conversionRate: string;
    pathD: string;
    campaigns: { name: string; metric: string; status: string }[];
  }
> = {
  'Meta Ads': {
    ctr: 8.5,
    cpaDrop: 35,
    roas: 4.5,
    conversionRate: '12.6%',
    pathD: 'M10 115 C 65 105, 110 82, 165 74 C 220 66, 265 40, 340 16',
    campaigns: [
      { name: 'Reels Prospecting — Hook V4', metric: '4.8x ROAS', status: 'Scaling' },
      { name: 'Advantage+ Catalog Retargeting', metric: '5.2x ROAS', status: 'Active' },
      { name: 'Lead Gen — High-Intent Form', metric: '-35% CPA', status: 'Active' },
    ],
  },
  'Google Ads': {
    ctr: 9.2,
    cpaDrop: 29,
    roas: 4.2,
    conversionRate: '11.4%',
    pathD: 'M10 120 C 70 112, 125 94, 180 76 C 235 58, 285 38, 340 20',
    campaigns: [
      { name: 'Exact-Match High-Intent Search', metric: '9.2% CTR', status: 'Scaling' },
      { name: 'Google Shopping Feed — Hero SKUs', metric: '4.4x ROAS', status: 'Active' },
      { name: 'Display Remarketing Funnel', metric: '-29% CPA', status: 'Active' },
    ],
  },
  'Quick Commerce': {
    ctr: 7.9,
    cpaDrop: 31,
    roas: 3.8,
    conversionRate: '15.8%',
    pathD: 'M10 118 C 60 100, 120 88, 175 62 C 230 42, 280 28, 340 12',
    campaigns: [
      { name: 'Blinkit Top-of-Search Sponsored', metric: '3.9x ROAS', status: 'Scaling' },
      { name: 'Zepto Dark-Store Stock Push', metric: '15.8% CVR', status: 'Active' },
      { name: 'Swiggy Instamart Category Banner', metric: '+64% Velocity', status: 'Active' },
    ],
  },
};

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ onOpenContact }) => {
  const [activeTab, setActiveTab] = useState<TelemetryChannel>('Meta Ads');
  const [selectedCase, setSelectedCase] = useState<ProjectItem | null>(null);
  const current = telemetryData[activeTab];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCase(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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
            onClick={() => onOpenContact?.()}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A0A0C] border border-gold-400/35 text-gold-200 text-xs sm:text-sm font-medium hover:bg-gold-metallic hover:text-obsidian-950 hover:border-transparent transition-all w-fit"
          >
            <span>Request Account Audit</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </Reveal>

        {/* Native Dark-and-Gold Interactive Analytics Console */}
        <Reveal className="mt-10 rounded-[24px] bg-[#060608] border border-gold-400/25 p-6 sm:p-8 lg:p-10 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Left: Interactive Dark Analytics Frame (7 Cols) */}
            <div className="lg:col-span-7 rounded-2xl bg-[#000000] border border-white/10 p-5 sm:p-6 space-y-5 text-left">
              {/* Console Top Bar + Channel Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-mono uppercase tracking-widest text-gold-300">
                    BRANDSPECTIVE TELEMETRY
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(['Meta Ads', 'Google Ads', 'Quick Commerce'] as TelemetryChannel[]).map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`relative px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                          isActive ? 'text-obsidian-950 font-semibold' : 'text-ink-300 hover:text-gold-200 bg-[#0A0A0C]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="telemetryTab"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-gold-metallic"
                          />
                        )}
                        <span className="relative z-10">{tab}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Chart & Conversion Curve */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-8 rounded-xl bg-[#070708] border border-white/[0.08] p-4">
                  <div className="flex items-center justify-between text-[10px] font-mono text-ink-400 mb-2">
                    <span>PERFORMANCE VELOCITY ({activeTab.toUpperCase()})</span>
                    <span className="text-gold-300">90-DAY TREND</span>
                  </div>
                  <svg viewBox="0 0 350 130" className="w-full h-28" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="consoleLine" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#A97B3F" />
                        <stop offset="100%" stopColor="#FAF0DF" />
                      </linearGradient>
                    </defs>
                    <line x1="0" y1="35" x2="350" y2="35" stroke="rgba(255,255,255,0.05)" />
                    <line x1="0" y1="75" x2="350" y2="75" stroke="rgba(255,255,255,0.05)" />
                    <line x1="0" y1="115" x2="350" y2="115" stroke="rgba(255,255,255,0.05)" />
                    <motion.path
                      key={activeTab}
                      d={current.pathD}
                      stroke="url(#consoleLine)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0.3 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                </div>

                <div className="sm:col-span-4 rounded-xl bg-[#070708] border border-gold-400/25 p-4 flex flex-col justify-between h-full">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-ink-400">
                    Conversion Rate
                  </span>
                  <div className="text-3xl font-bold text-gold-gradient py-2">
                    {current.conversionRate}
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400">
                    ↑ Margin Protected
                  </span>
                </div>
              </div>

              {/* Active Campaign Rows */}
              <div className="space-y-2">
                {current.campaigns.map((camp) => (
                  <div
                    key={camp.name}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#070708] border border-white/[0.07] text-xs"
                  >
                    <span className="text-ink-100 font-medium">{camp.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-semibold text-gold-300">{camp.metric}</span>
                      <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-mono text-emerald-400">
                        {camp.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Live KPI Highlights (5 Cols) */}
            <div className="lg:col-span-5 text-left space-y-5">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-gold-400">
                LIVE CAMPAIGN TELEMETRY
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                Data-led optimization across Meta, Google &amp; Quick Commerce.
              </h3>
              <p className="text-sm text-ink-300 leading-relaxed">
                Switch channels on the left to preview how we track click-through efficiency, CPA drops, and blended ROAS.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 pt-1">
                <motion.div whileHover={{ x: 4 }} className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#000000] border border-gold-400/30 hover:border-gold-300 transition-colors">
                  <span className="text-xs font-mono text-ink-300">Click-Through Rate</span>
                  <span className="inline-flex items-center gap-1.5 text-base font-bold text-gold-300">
                    <TrendingUp className="w-4 h-4 text-gold-400" />
                    <CountUpMetric key={`ctr-${activeTab}`} value={current.ctr} decimals={1} prefix="CTR " suffix="%" />
                  </span>
                </motion.div>
                <motion.div whileHover={{ x: 4 }} className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#000000] border border-gold-400/30 hover:border-emerald-400/50 transition-colors">
                  <span className="text-xs font-mono text-ink-300">Cost Per Conversion</span>
                  <span className="inline-flex items-center gap-1.5 text-base font-bold text-emerald-400">
                    <ArrowDownRight className="w-4 h-4" />
                    <CountUpMetric key={`cpa-${activeTab}`} value={current.cpaDrop} suffix="% Lower CPA" />
                  </span>
                </motion.div>
                <motion.div whileHover={{ x: 4 }} className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#000000] border border-gold-400/30 hover:border-gold-300 transition-colors">
                  <span className="text-xs font-mono text-ink-300">Return on Ad Spend</span>
                  <span className="text-base font-bold text-gold-200">
                    <CountUpMetric key={`roas-${activeTab}`} value={current.roas} decimals={1} prefix="ROAS " suffix="x" />
                  </span>
                </motion.div>
              </div>
            </div>

          </div>
        </Reveal>

        {/* Case Studies Cards Row with Clickable Breakdown Modal */}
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
                  onClick={() => setSelectedCase(project)}
                  className="shrink-0 text-xs font-semibold text-gold-300 hover:text-gold-200 inline-flex items-center gap-1"
                >
                  <span>Breakdown</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Case Study Breakdown Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <div className="absolute inset-0" onClick={() => setSelectedCase(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative z-10 w-full max-w-lg rounded-2xl bg-[#070708] border border-gold-400/35 p-6 sm:p-8 text-left space-y-5 shadow-lifted"
            >
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="absolute top-5 right-5 p-2 rounded-lg text-ink-400 hover:text-gold-200 hover:bg-white/5"
                aria-label="Close case breakdown"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-widest text-gold-400">
                  {selectedCase.category} · {selectedCase.clientPlaceholder}
                </div>
                <h3 className="text-2xl font-semibold text-white">
                  {selectedCase.title}
                </h3>
              </div>

              <div className="p-4 rounded-xl bg-[#000000] border border-gold-400/25 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono uppercase text-ink-400">HEADLINE RESULT</div>
                  <div className="text-xs text-ink-200 mt-0.5">{selectedCase.statLabel}</div>
                </div>
                <div className="text-3xl font-bold text-gold-gradient">{selectedCase.headlineStat}</div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-gold-300">
                  Execution Summary
                </div>
                <p className="text-sm text-ink-200 leading-relaxed">{selectedCase.summary}</p>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-gold-300">
                  Verified Outcomes
                </div>
                {selectedCase.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-xs text-ink-200">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  const title = selectedCase.title;
                  setSelectedCase(null);
                  onOpenContact?.(`Similar to ${title}`);
                }}
                className="btn-sheen w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm shadow-gold-glow"
              >
                <span>Build a Similar Growth Plan</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
