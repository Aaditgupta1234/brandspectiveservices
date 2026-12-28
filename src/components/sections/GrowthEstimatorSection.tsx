import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../brand/MotionPrimitives';

interface GrowthEstimatorSectionProps {
  onOpenContact?: (service?: string) => void;
}

const channelOptions = [
  {
    id: 'Performance Marketing',
    label: 'Meta & Google Ads',
    targetRoas: '3.8x – 4.5x',
    wasteSavingPct: 0.28,
    auditChecklist: [
      'Prune non-converting search & audience spend',
      'Launch 4+ fresh Reels & search creative hooks',
      'Fix pixel, CAPI & conversion attribution gaps',
    ],
  },
  {
    id: 'Quick Commerce Marketing',
    label: 'Blinkit, Zepto & Instamart',
    targetRoas: '3.2x – 4.0x',
    wasteSavingPct: 0.32,
    auditChecklist: [
      'Dark-store inventory alignment before ad pacing',
      'Category keyword indexing & SKU image overhaul',
      'Top-of-search sponsored bid optimization',
    ],
  },
  {
    id: 'Lead Generation',
    label: 'Lead Gen & WhatsApp',
    targetRoas: '35% Lower CPA',
    wasteSavingPct: 0.30,
    auditChecklist: [
      'High-intent landing form & lead qualification flow',
      'Instant WhatsApp automated follow-up sequence',
      'Retargeting sequence for unconverted visitors',
    ],
  },
];

const spendPresets = [
  { label: '₹1L / mo', value: 100000 },
  { label: '₹3L / mo', value: 300000 },
  { label: '₹5L / mo', value: 500000 },
  { label: '₹10L+ / mo', value: 1000000 },
];

export const GrowthEstimatorSection: React.FC<GrowthEstimatorSectionProps> = ({ onOpenContact }) => {
  const [monthlySpend, setMonthlySpend] = useState(300000);
  const [selectedChannelId, setSelectedChannelId] = useState(channelOptions[0].id);

  const selectedChannel =
    channelOptions.find((c) => c.id === selectedChannelId) || channelOptions[0];

  const estimatedWasteRecovered = Math.round(monthlySpend * selectedChannel.wasteSavingPct);
  const formattedSpend = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(monthlySpend);
  const formattedRecovered = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(estimatedWasteRecovered);

  return (
    <section
      id="estimator"
      className="py-16 sm:py-24 bg-cream-100 text-espresso-950 border-y border-cream-400/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Controls (6 Cols) */}
          <Reveal className="lg:col-span-6 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-espresso-950 text-gold-200 text-[11px] font-mono uppercase tracking-[0.2em]">
              <Calculator className="w-3.5 h-3.5 text-gold-300" />
              <span>Growth Potential Estimator</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-semibold text-espresso-950 tracking-[-0.025em] leading-[1.08]">
              See what wasted spend{' '}
              <span className="font-editorial-italic font-normal text-gold-700 block sm:inline">
                could be generating.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-espresso-700 max-w-lg leading-relaxed">
              Select your monthly ad budget and primary growth lever to estimate how much capital can be redirected toward quality leads and profitable scale.
            </p>

            {/* Channel Pills */}
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-espresso-700 font-semibold">
                1. Primary Growth Focus
              </div>
              <div className="flex flex-wrap gap-2">
                {channelOptions.map((opt) => {
                  const isActive = opt.id === selectedChannelId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedChannelId(opt.id)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                        isActive
                          ? 'bg-espresso-950 text-gold-200 border-espresso-950 shadow-subtle'
                          : 'bg-cream-50 text-espresso-950 border-cream-400 hover:border-gold-600'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Monthly Spend Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-espresso-700 font-semibold">
                  2. Monthly Ad Budget
                </span>
                <span className="text-base font-bold text-espresso-950 font-mono">
                  {formattedSpend}
                </span>
              </div>

              <input
                type="range"
                min={50000}
                max={1500000}
                step={50000}
                value={monthlySpend}
                onChange={(e) => setMonthlySpend(Number(e.target.value))}
                aria-label="Monthly advertising budget"
                className="w-full accent-[#A97B3F] cursor-pointer"
              />

              <div className="flex flex-wrap gap-2">
                {spendPresets.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setMonthlySpend(preset.value)}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono border transition-colors ${
                      monthlySpend === preset.value
                        ? 'bg-gold-metallic text-obsidian-950 border-transparent font-semibold'
                        : 'bg-cream-50 text-espresso-700 border-cream-400 hover:border-gold-500'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Projection Card (6 Cols) */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-[24px] bg-[#000000] border border-gold-400/35 p-7 sm:p-9 text-left text-white space-y-6 shadow-lifted">

              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-[11px] font-mono uppercase tracking-widest text-gold-400">
                  ESTIMATED 90-DAY EFFICIENCY
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-gold-950 border border-gold-400/30 text-[10px] font-mono text-gold-300">
                  {selectedChannel.label}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#070708] border border-white/10">
                  <div className="text-[10px] font-mono uppercase text-ink-400">
                    Reclaimable Monthly Spend
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-gold-gradient mt-1">
                    {formattedRecovered}
                  </div>
                  <div className="text-[11px] text-ink-300 mt-1">
                    Redirected from ad waste to winners
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#070708] border border-white/10">
                  <div className="text-[10px] font-mono uppercase text-ink-400">
                    Target Benchmark
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-white mt-1">
                    {selectedChannel.targetRoas}
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-1">
                    Margin-calibrated scaling
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-gold-300">
                  Included in Your Free Audit
                </div>
                {selectedChannel.auditChecklist.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-200">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenContact?.(selectedChannel.id)}
                className="btn-sheen w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm shadow-gold-glow focus-ring"
              >
                <span>Claim Custom Audit ({formattedSpend})</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
};
