import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { brandConfig, ServiceItem } from '../../data/brandConfig';

interface ServicesSectionProps {
  onSelectService?: (serviceTitle?: string) => void;
}

type CategoryFilter = 'All' | 'Marketplace & Commerce' | 'Performance & Brand' | 'Digital Experience';

const filterOptions: CategoryFilter[] = [
  'All',
  'Marketplace & Commerce',
  'Performance & Brand',
  'Digital Experience',
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');
  const baseUrl = import.meta.env.BASE_URL;

  const allServices: ServiceItem[] = brandConfig.serviceGroups.flatMap((g) => g.services);
  const visibleServices =
    activeFilter === 'All'
      ? allServices
      : allServices.filter((s) => s.category === activeFilter);

  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-[#070709] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Left Sticky Column (sticks smoothly now that ancestors use overflow-x-clip) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 text-left space-y-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              What We Do
            </div>

            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.08]">
              Performance agency that&apos;s{' '}
              <span className="font-editorial-italic font-normal text-gold-gradient block pt-1">
                master of ROI.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-ink-300 leading-relaxed max-w-md">
              Marketplaces, paid media, and sub-second storefronts — engineered as one revenue engine.
            </p>

            {/* Interactive Category Filter Pills with layoutId spring */}
            <div className="flex flex-wrap gap-2 pt-1">
              {filterOptions.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-150 border ${
                      isActive
                        ? 'text-obsidian-950 border-transparent font-semibold'
                        : 'bg-[#101016] text-ink-200 border-white/10 hover:border-gold-400/40 hover:text-gold-200'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="serviceFilterPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-gold-metallic shadow-gold-glow -z-0"
                      />
                    )}
                    <span className="relative z-10">{option}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-1">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectService?.()}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm transition-all shadow-gold-glow focus-ring"
              >
                <span>Talk to us.</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </motion.button>
            </div>

            {/* Branded Visual Anchor Card inside Sticky Sidebar to keep left side visually rich */}
            <div className="hidden lg:block pt-3">
              <div className="relative rounded-2xl bg-gradient-to-br from-[#13131C] via-[#0E0E14] to-[#1A140C] border border-gold-400/25 p-5 overflow-hidden">
                <img
                  src={`${baseUrl}logo-emblem-new.png`}
                  alt=""
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-2 w-24 h-auto opacity-[0.12] pointer-events-none select-none"
                />
                <div className="text-[10px] font-mono uppercase tracking-widest text-gold-400">
                  BRANDSPECTIVE EDGE
                </div>
                <div className="text-sm font-semibold text-white mt-1.5">
                  {visibleServices.length} Active Growth {visibleServices.length === 1 ? 'Capability' : 'Capabilities'}
                </div>
                <p className="text-xs text-ink-300 mt-1 max-w-[260px]">
                  Every channel operates under one senior strategist tied to net contribution margin.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Animated Service Cards Grid */}
          <motion.div
            layout
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left"
          >
            <AnimatePresence mode="popLayout">
              {visibleServices.map((service, idx) => (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl bg-[#0D0D13] border border-white/15 hover:border-gold-400/55 p-6 flex flex-col justify-between transition-colors duration-200 hover:bg-[#111119] shadow-subtle"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-gold-400 font-semibold">
                        0{idx + 1} · {service.category.split(' ')[0]}
                      </span>
                      <span className="text-[10px] font-mono text-gold-200/75">
                        {service.tagline}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold text-white pt-4 group-hover:text-gold-200 transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-300 leading-relaxed pt-2">
                      {service.description}
                    </p>

                    {/* Deliverable Chips */}
                    <div className="pt-4 flex flex-wrap gap-1.5">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className="text-[10px] font-mono text-ink-200 bg-[#070709] px-2.5 py-1 rounded-full border border-white/10"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-5 border-t border-white/[0.08] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-gold-300/90">
                      {service.benefit}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectService?.(service.title)}
                      className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#161620] border border-gold-400/35 text-gold-300 text-xs font-medium hover:bg-gold-metallic hover:text-obsidian-950 hover:border-transparent transition-all"
                    >
                      <span>Know More</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
