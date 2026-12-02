import React from 'react';
import { motion } from 'framer-motion';
import { brandConfig } from '../../data/brandConfig';
import { Reveal } from '../brand/MotionPrimitives';

export const PlatformsSection: React.FC = () => {
  return (
    <section
      id="platforms"
      className="py-14 sm:py-16 bg-[#0B0B0F] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-8 border-b border-white/10">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Channel Mastery
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mt-1">
              Every platform where commerce converts.
            </h2>
          </div>
          <span className="text-xs font-mono text-gold-300/80 uppercase tracking-wider">
            5 Core Revenue Channels
          </span>
        </Reveal>

        {/* 5-Column Animated Platform Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-7">
          {brandConfig.platforms.map((platform, idx) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group p-5 rounded-2xl bg-[#111118] border border-white/[0.08] hover:border-gold-400/50 transition-colors duration-200 shadow-subtle flex flex-col justify-between text-left"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gold-400">
                    {platform.badge}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#070709] border border-gold-400/30 flex items-center justify-center text-[10px] font-bold text-gold-300 group-hover:bg-gold-metallic group-hover:text-obsidian-950 transition-all">
                    {platform.name.slice(0, 2).toUpperCase()}
                  </div>
                </div>

                <h3 className="text-base font-semibold text-white pt-3 group-hover:text-gold-200 transition-colors">
                  {platform.name}
                </h3>
                <p className="text-xs text-ink-300 leading-relaxed pt-1.5">
                  {platform.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/[0.07] flex flex-wrap gap-1.5">
                {platform.channels.map((ch) => (
                  <span
                    key={ch}
                    className="text-[10px] font-medium text-ink-200 bg-[#070709] px-2.5 py-0.5 rounded-full border border-white/10"
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
