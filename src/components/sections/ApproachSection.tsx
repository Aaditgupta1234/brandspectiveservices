import React from 'react';
import { brandConfig } from '../../data/brandConfig';
import { ArrowRight, ShieldCheck, Target, TrendingUp, Layers } from 'lucide-react';

interface ApproachSectionProps {
  onOpenContact?: () => void;
}

export const ApproachSection: React.FC<ApproachSectionProps> = ({ onOpenContact }) => {
  const icons = [ShieldCheck, Target, Layers, TrendingUp];

  return (
    <section
      id="approach"
      className="py-24 sm:py-32 bg-[#0B0B0F] text-white relative overflow-hidden border-b border-white/[0.08]"
    >
      {/* Background Subtle Gold Dot Pattern */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #D9B482 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-2xl text-left space-y-4">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-gold-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
            <span>Methodology &amp; Roadmap</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.12]">
            A disciplined 90-day framework.{' '}
            <span className="font-editorial-italic font-normal text-gold-gradient block sm:inline">
              Zero guesswork.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-ink-300 font-normal leading-relaxed pt-1">
            We reject the &ldquo;spray and pray&rdquo; agency mentality. Every engagement follows a phased commercial progression engineered to discover your real unit economics before scaling budget.
          </p>
        </div>

        {/* 4 Stages Progression Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {brandConfig.approach.map((stage, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={stage.step}
                className="group relative p-7 rounded-2xl bg-[#111118] border border-white/[0.08] hover:border-gold-400/45 hover:bg-[#15151E] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Header: Step Number & Timeline */}
                  <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
                    <div className="w-9 h-9 rounded-lg bg-gold-950/90 border border-gold-400/30 flex items-center justify-center text-gold-300">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-gold-300 px-2.5 py-1 rounded bg-[#070709] border border-gold-400/25">
                      {stage.timeline}
                    </span>
                  </div>

                  {/* Stage Step & Title */}
                  <div className="pt-6">
                    <span className="text-[11px] font-mono text-ink-400 block pb-1">
                      STAGE {stage.step}
                    </span>
                    <h3 className="text-2xl font-semibold text-white group-hover:text-gold-200 transition-colors">
                      {stage.title}
                    </h3>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-ink-300 leading-relaxed pt-3">
                    {stage.summary}
                  </p>

                  {/* Action Points Checklist */}
                  <div className="pt-6 mt-6 border-t border-white/[0.06] space-y-2.5">
                    {stage.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs text-ink-200 leading-snug">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 flex-shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Index Stamp */}
                <div className="pt-8 mt-8 border-t border-white/[0.05] flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-ink-400">
                  <span>Deliverable Gate {stage.step}</span>
                  <span className="text-gold-400 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner Commitment */}
        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-[#1A140C] via-[#121219] to-[#0E0E14] border border-gold-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-left">
          <div className="space-y-1">
            <h4 className="text-lg font-semibold text-white">
              Ready to evaluate your current channel efficiency?
            </h4>
            <p className="text-sm text-ink-300">
              We provide a complimentary initial audit of your Amazon, Flipkart, or Google Ads accounts.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gold-metallic text-obsidian-950 font-semibold text-sm transition-all whitespace-nowrap focus-ring shadow-gold-glow"
          >
            <span>Request Account Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
