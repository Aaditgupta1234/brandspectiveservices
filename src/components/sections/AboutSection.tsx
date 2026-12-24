import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import { Reveal } from '../brand/MotionPrimitives';
import { brandConfig } from '../../data/brandConfig';

interface AboutSectionProps {
  onOpenContact?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[#000000] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch text-left">

          {/* Left Identity Block (7 cols) */}
          <Reveal className="lg:col-span-7 rounded-[24px] bg-[#060608] border border-white/[0.08] p-7 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                About Us
              </div>

              <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.08]">
                We Build Brands.{' '}
                <span className="font-editorial-italic font-normal text-gold-gradient block sm:inline">
                  We Create Growth.
                </span>
              </h2>

              <div className="space-y-3 text-sm sm:text-base text-ink-200 leading-relaxed max-w-xl">
                <p>{brandConfig.aboutLead}</p>
                <p className="text-ink-300">{brandConfig.aboutSecondary}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <motion.div whileHover={{ y: -3 }} className="p-4 rounded-xl bg-[#000000] border border-white/10 hover:border-gold-400/35 transition-colors">
                <div className="text-xs font-semibold text-gold-300">Strategic Marketing</div>
                <p className="text-xs text-ink-300 mt-1">Customized brand growth.</p>
              </motion.div>
              <motion.div whileHover={{ y: -3 }} className="p-4 rounded-xl bg-[#000000] border border-white/10 hover:border-gold-400/35 transition-colors">
                <div className="text-xs font-semibold text-gold-300">Creative Storytelling</div>
                <p className="text-xs text-ink-300 mt-1">Distinctive positioning.</p>
              </motion.div>
              <motion.div whileHover={{ y: -3 }} className="p-4 rounded-xl bg-[#000000] border border-white/10 hover:border-gold-400/35 transition-colors">
                <div className="text-xs font-semibold text-gold-300">Measurable Growth</div>
                <p className="text-xs text-ink-300 mt-1">Quality leads &amp; ROI.</p>
              </motion.div>
            </div>

            <div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm transition-all shadow-gold-glow focus-ring"
              >
                <span>Let&apos;s Grow Together</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </Reveal>

          {/* Right Branded Studio Plate (5 cols) */}
          <Reveal delay={0.1} className="lg:col-span-5 rounded-[24px] bg-[#060608] border border-gold-400/30 p-7 sm:p-8 shadow-card flex flex-col justify-between space-y-5 relative overflow-hidden">
            <img
              src={`${baseUrl}logo-emblem-new.png`}
              alt=""
              aria-hidden="true"
              className="absolute -bottom-6 -right-4 w-36 h-auto opacity-[0.07] pointer-events-none select-none"
            />

            <div className="relative flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-semibold">
                  BRANDSPECTIVE HQ
                </div>
                <div className="text-lg font-semibold text-white mt-0.5">
                  Dehradun, Uttarakhand
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-gold-950/90 border border-gold-400/30 flex items-center justify-center text-gold-300">
                <MapPin className="w-5 h-5" />
              </div>
            </div>

            <div className="relative grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#000000] border border-white/10 text-xs font-mono">
              <div>
                <span className="text-ink-400 block text-[10px]">COORDINATES</span>
                <span className="text-gold-200 font-semibold">30.31° N, 78.03° E</span>
              </div>
              <div>
                <span className="text-ink-400 block text-[10px]">TIME ZONE</span>
                <span className="text-gold-200 font-semibold">IST (UTC +5:30)</span>
              </div>
            </div>

            <div className="relative space-y-2.5 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-white/[0.08]">
                <span className="text-ink-400">Focus</span>
                <span className="font-semibold text-white">Performance &amp; Quick Commerce</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/[0.08]">
                <span className="text-ink-400">Coverage</span>
                <span className="font-semibold text-white">Pan-India &amp; Global</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-ink-400">Approach</span>
                <span className="font-semibold text-gold-300">Creativity + Strategy + ROI</span>
              </div>
            </div>

            <div className="relative p-4 rounded-xl bg-gold-950/40 border border-gold-400/25 text-xs text-ink-200 leading-relaxed font-editorial italic">
              &ldquo;We combine creativity, strategy and digital expertise to turn business goals into measurable growth.&rdquo;
            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
};
