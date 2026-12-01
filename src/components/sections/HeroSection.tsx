import React from 'react';
import { ArrowRight, Compass, ArrowUpRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenContact?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section
      id="hero"
      className="relative pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden bg-[#070709] border-b border-white/[0.08]"
    >
      {/* Background Subtle Architectural Grid & Warm Champagne Glow */}
      <div className="absolute inset-0 editorial-grid-pattern opacity-80 pointer-events-none" />
      <div
        className="absolute -top-40 right-0 w-[640px] h-[540px] pointer-events-none opacity-60"
        style={{
          background: 'radial-gradient(circle at 60% 35%, rgba(217, 180, 130, 0.14), rgba(182, 139, 86, 0.04) 45%, transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* Left Column: Editorial Typography & Narrative (Spans 7 Columns) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6 sm:space-y-8">

            {/* Concise Positioning Label */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#101016] border border-gold-400/30 shadow-subtle text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shadow-[0_0_8px_rgba(217,180,130,0.8)]" />
              <span>Performance Marketing Agency · Dehradun, India</span>
            </div>

            {/* Display Headline with Sans-Serif and Editorial Serif Interplay */}
            <h1 className="text-4xl sm:text-6xl lg:text-[62px] xl:text-[68px] font-semibold text-white tracking-[-0.03em] leading-[1.08]">
              Good brands deserve{' '}
              <span className="font-editorial-italic font-normal text-gold-gradient inline-block">
                better growth.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg lg:text-[19px] text-ink-200 font-normal leading-relaxed max-w-xl">
              We help ambitious brands scale through precision performance marketing, marketplace expertise, and conversion-engineered digital experiences built around unit economics.
            </p>

            {/* Primary & Secondary Action Group */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenContact}
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-lg bg-gold-metallic text-obsidian-950 font-semibold text-sm sm:text-base tracking-tight active:scale-[0.98] transition-all duration-200 shadow-gold-glow focus-ring"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-lg bg-[#101016] border border-white/15 text-ink-100 font-medium text-sm sm:text-base tracking-tight hover:bg-[#171720] hover:border-gold-400/45 active:scale-[0.98] transition-all duration-200 shadow-subtle focus-ring"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight className="w-4 h-4 text-gold-400 group-hover:text-gold-200 transition-colors" />
              </a>
            </div>

            {/* Credibility Snapshot Metadata */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3 sm:gap-5 text-[11px] sm:text-xs text-ink-300">
              <div className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-gold-400" />
                <span>Headquartered in Dehradun, Uttarakhand</span>
              </div>
              <div className="hidden sm:inline text-gold-600/60">·</div>
              <div>Amazon &amp; Flipkart Specialists</div>
              <div className="hidden sm:inline text-gold-600/60">·</div>
              <div>Quick Commerce Integration</div>
            </div>

          </div>

          {/* Right Column: Art-Directed Editorial Visual Composition (Spans 5 Columns) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">

            {/* Subtle Ambient Gold Rim Glow */}
            <div
              className="absolute -inset-2 rounded-3xl opacity-40 blur-2xl pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, rgba(238, 215, 173, 0.16), transparent 60%, rgba(182, 139, 86, 0.12))',
              }}
            />

            {/* Main Editorial Canvas Frame */}
            <div className="relative w-full max-w-[460px] lg:max-w-none bg-[#0E0E14] rounded-2xl border border-gold-400/25 p-6 sm:p-7 shadow-lifted">

              {/* Header Index Strip */}
              <div className="flex items-center justify-between pb-5 border-b border-white/10 text-[10px] font-mono uppercase tracking-[0.18em] text-ink-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  PERSPECTIVE / FRAME 01
                </span>
                <span className="text-gold-300/90">DEHRADUN · 30.31°N</span>
              </div>

              {/* Central Art-Directed Campaign Vignette */}
              <div className="my-5 relative rounded-xl overflow-hidden bg-gradient-to-br from-[#14141D] via-[#0F0F16] to-[#1A140D] border border-gold-400/20 p-6">

                {/* Subtle Emblem Watermark */}
                <img
                  src={`${baseUrl}logo-emblem-new.png`}
                  alt=""
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-2 w-28 h-auto opacity-[0.09] pointer-events-none select-none"
                />

                {/* Structural Graphic Elements */}
                <div className="relative flex items-center justify-between">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                    Growth Architecture
                  </div>
                  <div className="text-[10px] font-mono text-gold-200 bg-[#070709]/80 px-2.5 py-0.5 rounded border border-gold-400/30">
                    REF. Q1–Q4
                  </div>
                </div>

                {/* Layered Monograph Typography */}
                <div className="relative space-y-3 pt-4">
                  <div className="font-editorial text-2xl sm:text-3xl font-medium text-white leading-tight">
                    Where creative storytelling meets unit economics.
                  </div>
                  <div className="text-xs text-ink-300 font-sans leading-relaxed pt-1">
                    Structured media acquisition models designed for Indian consumer brands scaling past product-market fit.
                  </div>
                </div>

                {/* Editorial Data Pill Matrix */}
                <div className="relative grid grid-cols-2 gap-2.5 pt-5">
                  <div className="p-3.5 bg-[#09090D]/90 rounded-lg border border-white/10 hover:border-gold-400/35 transition-colors">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-gold-400">Pillar 01</div>
                    <div className="text-xs font-semibold text-white mt-0.5">Marketplace Scale</div>
                    <div className="text-[11px] text-ink-300 mt-0.5">Amazon &amp; Flipkart</div>
                  </div>
                  <div className="p-3.5 bg-[#09090D]/90 rounded-lg border border-white/10 hover:border-gold-400/35 transition-colors">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-gold-400">Pillar 02</div>
                    <div className="text-xs font-semibold text-white mt-0.5">Paid Acquisition</div>
                    <div className="text-[11px] text-ink-300 mt-0.5">Meta &amp; Google Ads</div>
                  </div>
                </div>

              </div>

              {/* Lower Editorial Footnote */}
              <div className="pt-2 flex items-center justify-between text-xs text-ink-300 font-sans">
                <span className="font-medium text-white">Brandspective Services</span>
                <span className="text-gold-600/60">|</span>
                <span>Commercial Rigor</span>
                <span className="text-gold-600/60">|</span>
                <span className="font-editorial-italic text-gold-300 text-sm">Craft &amp; Precision</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
