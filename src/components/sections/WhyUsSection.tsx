import React from 'react';
import { motion } from 'framer-motion';
import { brandConfig } from '../../data/brandConfig';
import { Sliders, Sparkles, Crosshair, Filter, MessageSquare, Rocket } from 'lucide-react';
import { Reveal } from '../brand/MotionPrimitives';

export const WhyUsSection: React.FC = () => {
  const iconList = [Sliders, Sparkles, Crosshair, Filter, MessageSquare, Rocket];

  return (
    <section
      id="why-us"
      className="py-16 sm:py-24 bg-[#030304] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal className="max-w-2xl text-left space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
            Why Choose Us?
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.1]">
            Six pillars built for{' '}
            <span className="font-editorial-italic font-normal text-gold-gradient">
              quality leads &amp; scale.
            </span>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {brandConfig.principles.map((principle, idx) => {
            const Icon = iconList[idx % iconList.length];
            return (
              <motion.div
                key={principle.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="group p-6 rounded-2xl bg-[#070708] border border-white/[0.08] hover:border-gold-400/45 transition-colors duration-200 flex flex-col justify-between shadow-subtle"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                    <span className="font-editorial text-3xl font-normal text-gold-gradient">
                      {principle.number}.
                    </span>
                    <div className="w-9 h-9 rounded-full bg-[#000000] border border-gold-400/25 flex items-center justify-center text-gold-300 group-hover:bg-gold-metallic group-hover:text-obsidian-950 transition-all">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-white pt-4 group-hover:text-gold-200 transition-colors">
                    {principle.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-ink-300 leading-relaxed pt-2">
                    {principle.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/[0.08] text-[11px] font-mono text-gold-300/90">
                  {principle.practicalApplication}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
