import React from 'react';
import { brandConfig } from '../../data/brandConfig';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface SelectedWorkSectionProps {
  onOpenContact?: () => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="work"
      className="py-24 sm:py-32 bg-[#070709] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10 text-left">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Selected Work &amp; Case Studies
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.12]">
              Selected work.{' '}
              <span className="font-editorial-italic font-normal text-gold-gradient block sm:inline">
                Thoughtful execution.
              </span>
            </h2>
            <p className="text-base text-ink-300 pt-1 leading-relaxed">
              Every project represents a commercial challenge solved through structured channel engineering, creative testing, and operational discipline.
            </p>
          </div>

          <div className="text-xs text-ink-300 max-w-xs space-y-1 md:text-right">
            <span className="font-mono uppercase tracking-wider text-[10px] text-gold-400 block">
              PORTFOLIO ARCHIVE · 2024–2026
            </span>
            <p>Case summaries reflect actual client engagements anonymized for confidentiality.</p>
          </div>
        </div>

        {/* Asymmetric Editorial Portfolio Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {brandConfig.projects.map((project, idx) => {
            const isWide = idx % 2 === 0;
            const colSpan = isWide ? 'lg:col-span-7' : 'lg:col-span-5';

            return (
              <div
                key={project.id}
                className={`${colSpan} group rounded-2xl bg-[#0E0E14] border border-white/[0.08] hover:border-gold-400/40 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-subtle text-left`}
              >
                <div>
                  {/* Top Bar: Category & Case Index */}
                  <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-gold-300 font-medium">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-ink-400">
                      CASE {`0${idx + 1}`}
                    </span>
                  </div>

                  {/* Editorial Plate / Visual Graphic Canvas */}
                  <div className="my-6 p-6 rounded-xl bg-gradient-to-br from-[#14141D] to-[#1A140D]/70 border border-white/10 relative overflow-hidden group-hover:border-gold-400/30 transition-colors">
                    <div className="flex items-center justify-between pb-4 border-b border-white/10 text-[10px] font-mono uppercase tracking-wider text-ink-400">
                      <span>ENGAGEMENT ARCHIVE</span>
                      <span className="text-gold-300 font-semibold">{project.clientPlaceholder}</span>
                    </div>

                    <div className="py-4 space-y-2">
                      <div className="text-[11px] font-mono text-ink-400">COMMERCIAL DIRECTIVE:</div>
                      <div className="font-editorial text-lg sm:text-xl text-ink-100 leading-snug">
                        &ldquo;{project.summary}&rdquo;
                      </div>
                    </div>

                    {/* Scope Chips inside plate */}
                    <div className="pt-4 flex flex-wrap gap-1.5 border-t border-white/10">
                      {project.scope.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded bg-[#070709] border border-white/10 text-[10px] font-mono text-ink-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl sm:text-2xl font-semibold text-white group-hover:text-gold-200 transition-colors">
                    {project.title}
                  </h3>

                  {/* Highlights Bullet List */}
                  <div className="mt-5 space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-ink-400">
                      Key Outcomes
                    </div>
                    {project.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-200">
                        <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Link / CTA */}
                <div className="pt-6 mt-6 border-t border-white/[0.08] flex items-center justify-between">
                  <span className="text-xs font-medium text-ink-400">
                    Interested in similar commercial results?
                  </span>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 hover:text-gold-200 transition-colors"
                  >
                    <span>Discuss Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
