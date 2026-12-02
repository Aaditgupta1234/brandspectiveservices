import React from 'react';
import { motion } from 'framer-motion';
import { brandConfig } from '../../data/brandConfig';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../brand/MotionPrimitives';

interface SelectedWorkSectionProps {
  onOpenContact?: () => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ onOpenContact }) => {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section
      id="work"
      className="py-16 sm:py-24 bg-[#0B0B0F] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="rounded-[28px] bg-[#070709] border border-gold-400/20 p-6 sm:p-10 lg:p-12 shadow-card">

          {/* Header Bar */}
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-8 border-b border-white/10 text-left">
            <div className="space-y-2 max-w-xl">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                Selected Work
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.08]">
                Our Work.{' '}
                <span className="font-editorial-italic font-normal text-gold-gradient">
                  Proven scale.
                </span>
              </h2>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenContact}
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121218] border border-gold-400/35 text-gold-200 text-xs sm:text-sm font-medium hover:bg-gold-metallic hover:text-obsidian-950 hover:border-transparent transition-all w-fit"
            >
              <span>Discuss a case study</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
          </Reveal>

          {/* Horizontal Case Study Cards */}
          <div className="mt-8 space-y-5">
            {brandConfig.projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
                className="group rounded-2xl bg-[#0E0E14] border border-white/[0.08] hover:border-gold-400/45 p-6 sm:p-7 transition-colors duration-200 text-left"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

                  {/* Left: Crisp Narrative & Pills (7 Cols) */}
                  <div className="lg:col-span-7 space-y-3.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-gold-950/90 border border-gold-400/30 text-[10px] font-mono uppercase tracking-widest text-gold-300 font-semibold">
                        Case 0{idx + 1}
                      </span>
                      <span className="text-xs font-mono text-ink-400">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-semibold text-white group-hover:text-gold-200 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-ink-200 leading-relaxed max-w-xl">
                      {project.summary}
                    </p>

                    <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08]">
                      <div className="flex flex-wrap gap-1.5">
                        {project.scope.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-full bg-[#070709] border border-white/10 text-[10px] font-mono uppercase tracking-wider text-ink-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={onOpenContact}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 hover:text-gold-200 transition-colors"
                      >
                        <span>Know More</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>

                  {/* Right: Branded KPI Plate (5 Cols) */}
                  <div className="lg:col-span-5">
                    <div className="relative rounded-2xl bg-gradient-to-br from-[#161620] via-[#101017] to-[#1D150B] border border-gold-400/25 group-hover:border-gold-400/50 p-6 sm:p-7 overflow-hidden flex flex-col justify-between min-h-[180px] transition-colors">
                      <img
                        src={`${baseUrl}logo-emblem-new.png`}
                        alt=""
                        aria-hidden="true"
                        className="absolute -bottom-3 -right-2 w-24 h-auto opacity-[0.12] group-hover:opacity-[0.2] transition-opacity pointer-events-none select-none"
                      />

                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-ink-400">
                        <span>BRANDSPECTIVE CASE</span>
                        <span className="text-gold-300">{project.clientPlaceholder}</span>
                      </div>

                      <div className="py-4">
                        <div className="text-4xl sm:text-5xl font-semibold text-gold-gradient tracking-tight">
                          {project.headlineStat}
                        </div>
                        <div className="text-xs sm:text-sm text-ink-200 font-medium mt-1">
                          {project.statLabel}
                        </div>
                      </div>

                      <div className="text-[11px] font-mono text-gold-300/80">
                        {project.highlights[0]}
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
