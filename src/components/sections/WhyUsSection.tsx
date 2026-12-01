import React from 'react';
import { brandConfig } from '../../data/brandConfig';
import { ShieldCheck, Scale, BarChart2, Target } from 'lucide-react';

export const WhyUsSection: React.FC = () => {
  const iconList = [Scale, ShieldCheck, BarChart2, Target];

  return (
    <section
      id="why-us"
      className="py-24 sm:py-32 bg-[#0B0B0F] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-2xl text-left space-y-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
            Operating Philosophy
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.12]">
            Four principles that guide{' '}
            <span className="font-editorial-italic font-normal text-gold-gradient block sm:inline">
              every commercial decision.
            </span>
          </h2>
          <p className="text-base text-ink-300 pt-2 leading-relaxed">
            Agency relationships often fail due to misaligned incentives, junior handoffs, and obsession with vanity metrics. We built Brandspective on a foundation of operational candor and financial discipline.
          </p>
        </div>

        {/* 4 Principles Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {brandConfig.principles.map((principle, idx) => {
            const Icon = iconList[idx % iconList.length];
            return (
              <div
                key={principle.number}
                className="group p-8 rounded-2xl bg-[#111118] border border-white/[0.08] hover:border-gold-400/40 hover:bg-[#14141D] transition-all duration-300 flex flex-col justify-between shadow-subtle"
              >
                <div>
                  {/* Top Bar with Number and Icon */}
                  <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
                    <span className="font-editorial text-3xl sm:text-4xl font-normal text-gold-gradient">
                      {principle.number}.
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#070709] border border-gold-400/25 flex items-center justify-center text-gold-300 group-hover:border-gold-400/50 transition-colors shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-semibold text-white pt-6 group-hover:text-gold-200 transition-colors">
                    {principle.title}
                  </h3>

                  <p className="text-sm sm:text-base text-ink-300 leading-relaxed pt-3">
                    {principle.description}
                  </p>
                </div>

                {/* Practical In-Market Application */}
                <div className="mt-8 pt-5 bg-[#09090D] -mx-4 -mb-4 p-4 rounded-xl border border-white/[0.08]">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold-400 font-semibold mb-1">
                    HOW THIS APPLIES TO YOUR BRAND:
                  </div>
                  <div className="text-xs text-ink-200 font-medium leading-normal">
                    {principle.practicalApplication}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison Strip: Us vs Standard Agencies */}
        <div className="mt-16 rounded-2xl border border-gold-400/25 bg-[#101016] p-6 sm:p-8 text-left">
          <div className="text-xs font-mono uppercase tracking-wider text-gold-400 mb-4">
            COMMERCIAL STANDARD OF ACCOUNTABILITY
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="space-y-1.5 border-l-2 border-gold-400 pl-4">
              <div className="font-semibold text-white">Direct Senior Access</div>
              <p className="text-xs text-ink-300">You communicate directly with strategists who hold ad account logins and write campaign copy.</p>
            </div>
            <div className="space-y-1.5 border-l-2 border-gold-400 pl-4">
              <div className="font-semibold text-white">Net Margin Focus</div>
              <p className="text-xs text-ink-300">We optimize for bottom-line contribution margin, not just inflated top-line ROAS screenshots.</p>
            </div>
            <div className="space-y-1.5 border-l-2 border-gold-400 pl-4">
              <div className="font-semibold text-white">Agile Inventory Pacing</div>
              <p className="text-xs text-ink-300">Ad budgets are dynamically synchronized with warehouse stock levels to eliminate out-of-stock waste.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
