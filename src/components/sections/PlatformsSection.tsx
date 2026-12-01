import React from 'react';
import { brandConfig } from '../../data/brandConfig';

export const PlatformsSection: React.FC = () => {
  return (
    <section
      id="platforms"
      className="py-16 sm:py-20 bg-[#0B0B0F] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-white/10">
          <div className="space-y-2 max-w-xl text-left">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Expertise &amp; Advertising Channels
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Engineered for the platforms where modern commerce happens.
            </h2>
          </div>
          <div className="text-xs sm:text-sm text-ink-300 max-w-sm text-left md:text-right">
            Channel-specific campaign structures designed to balance gross margins with aggressive market share.
          </div>
        </div>

        {/* 5-Column Grid of Platforms */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-8">
          {brandConfig.platforms.map((platform) => (
            <div
              key={platform.id}
              className="group p-5 rounded-xl bg-[#111118] border border-white/[0.08] hover:border-gold-400/45 transition-all duration-200 shadow-subtle flex flex-col justify-between text-left"
            >
              <div>
                {/* Platform Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gold-400/90">
                    {platform.badge}
                  </span>
                  <div className="w-6 h-6 rounded bg-[#070709] border border-gold-400/25 flex items-center justify-center text-[10px] font-bold text-gold-300 group-hover:bg-gold-metallic group-hover:text-obsidian-950 transition-all">
                    {platform.name.slice(0, 2).toUpperCase()}
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-base font-semibold text-white pt-3 group-hover:text-gold-200 transition-colors">
                  {platform.name}
                </h3>
                <p className="text-xs text-ink-300 leading-relaxed pt-2">
                  {platform.description}
                </p>
              </div>

              {/* Execution Channels Tag Strip */}
              <div className="pt-4 mt-4 border-t border-white/[0.07] flex flex-wrap gap-1.5">
                {platform.channels.map((ch) => (
                  <span
                    key={ch}
                    className="text-[10px] font-medium text-ink-200 bg-[#070709] px-2 py-0.5 rounded border border-white/10"
                  >
                    {ch}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
