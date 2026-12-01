import React from 'react';
import { MapPin, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onOpenContact?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-[#070709] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left">

          {/* Left Column: Narrative (Spans 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Agency Heritage &amp; Stance
            </div>

            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.14]">
              Grounded in Dehradun.{' '}
              <span className="font-editorial-italic font-normal text-gold-gradient block sm:inline">
                Scaling brands across India.
              </span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-ink-200 font-normal leading-relaxed">
              <p>
                Brandspective Services was founded with a clear thesis: ambitious e-commerce brands and growing businesses do not need bloated agency layers or decorative awards decks. They need commercial partners who treat every advertising rupee with the fiduciary rigor of an internal founder.
              </p>
              <p>
                Operating from Dehradun, Uttarakhand, our studio combines the clarity of deep focused work with real-time fluency in the rapidly evolving Indian retail ecosystem — from high-stakes marketplace algorithms on Amazon and Flipkart to hyper-local quick commerce on Blinkit and Zepto.
              </p>
              <p>
                We intentionally keep our client roster selective. This guarantees that your business is managed directly by experienced operators who understand contribution margins, inventory pacing, and creative velocity.
              </p>
            </div>

            {/* Core Capability Checklist */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-ink-200">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Full-Funnel Commerce Strategy</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Amazon &amp; Flipkart Advertising</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Quick Commerce Media Sync</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Sub-Second Custom Storefronts</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gold-metallic text-obsidian-950 font-semibold text-sm transition-all shadow-gold-glow focus-ring"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right Column: Studio Artifact / Regional Monograph Plate (Spans 5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl bg-[#0E0E14] border border-gold-400/25 p-8 shadow-card space-y-6">

              {/* Studio Identifier Card */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="space-y-0.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-semibold">
                    STUDIO LOCATION
                  </div>
                  <div className="text-lg font-semibold text-white">
                    Dehradun, Uttarakhand
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-gold-950/90 border border-gold-400/30 flex items-center justify-center text-gold-300">
                  <MapPin className="w-5 h-5" />
                </div>
              </div>

              {/* Geographical Coordinates & Region */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#070709] border border-white/10 text-xs font-mono">
                <div>
                  <span className="text-ink-400 block text-[10px]">COORDINATES</span>
                  <span className="text-gold-200 font-semibold">30.3165° N, 78.0322° E</span>
                </div>
                <div>
                  <span className="text-ink-400 block text-[10px]">TIME ZONE</span>
                  <span className="text-gold-200 font-semibold">IST (UTC +5:30)</span>
                </div>
              </div>

              {/* Studio Operating Metrics */}
              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center text-sm py-2 border-b border-white/[0.08]">
                  <span className="text-ink-400">Practice Focus</span>
                  <span className="font-semibold text-white">Performance &amp; Marketplaces</span>
                </div>
                <div className="flex justify-between items-center text-sm py-2 border-b border-white/[0.08]">
                  <span className="text-ink-400">Service Coverage</span>
                  <span className="font-semibold text-white">Pan-India &amp; Global Exporters</span>
                </div>
                <div className="flex justify-between items-center text-sm py-2 border-b border-white/[0.08]">
                  <span className="text-ink-400">Accountability Model</span>
                  <span className="font-semibold text-white">Dedicated Growth Operators</span>
                </div>
                <div className="flex justify-between items-center text-sm py-2">
                  <span className="text-ink-400">Client Threshold</span>
                  <span className="font-semibold text-gold-300">Selective Roster (Capped)</span>
                </div>
              </div>

              {/* Stance Quote Callout */}
              <div className="p-4 rounded-xl bg-gold-950/40 border border-gold-400/25 text-xs text-ink-200 leading-relaxed font-editorial italic">
                &ldquo;We deliberately chose Dehradun for its clarity of focus. High-performance work requires uninterrupted focus, strategic conviction, and rapid iteration.&rdquo;
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
