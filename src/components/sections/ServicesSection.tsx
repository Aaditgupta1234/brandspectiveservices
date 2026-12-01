import React from 'react';
import { ArrowUpRight, Check, ShoppingCart, Zap, Globe } from 'lucide-react';
import { brandConfig } from '../../data/brandConfig';

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const marketplaceGroup = brandConfig.serviceGroups.find(g => g.groupName === 'Marketplace & Commerce');
  const performanceGroup = brandConfig.serviceGroups.find(g => g.groupName === 'Performance & Brand');
  const digitalGroup = brandConfig.serviceGroups.find(g => g.groupName === 'Digital Experience');

  return (
    <section
      id="services"
      className="py-24 sm:py-32 bg-[#070709] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-2xl text-left space-y-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
            Service Architecture
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.12]">
            Three specialized practices.{' '}
            <span className="font-editorial-italic font-normal text-gold-gradient block sm:inline">
              One unified commercial focus.
            </span>
          </h2>
          <p className="text-base text-ink-300 pt-2 leading-relaxed">
            We do not operate in isolated marketing silos. Our services are structured to capture existing demand on marketplaces, generate profitable new intent through paid media, and convert buyers on high-speed storefronts.
          </p>
        </div>

        {/* Group 01: Marketplace & Commerce */}
        <div className="mt-16 pt-12 border-t border-white/10 text-left">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 pb-8">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gold-950/90 border border-gold-400/30 flex items-center justify-center text-gold-300">
                <ShoppingCart className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-gold-400 font-semibold">
                  Practice 01
                </span>
                <h3 className="text-2xl font-semibold text-white">Marketplace &amp; Commerce</h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-ink-300 max-w-md">
              {marketplaceGroup?.leadText}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marketplaceGroup?.services.map((service, index) => (
              <div
                key={service.id}
                className="p-6 sm:p-7 rounded-2xl bg-[#0E0E14] border border-white/[0.08] flex flex-col justify-between hover:border-gold-400/40 transition-colors shadow-subtle text-left group"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] text-[10px] font-mono text-ink-400 uppercase tracking-wider">
                    <span>0{index + 1} / MARKETPLACE</span>
                    <button
                      type="button"
                      onClick={() => onSelectService?.(service.title)}
                      className="text-gold-300 hover:text-gold-200 hover:underline flex items-center gap-0.5 font-sans font-medium text-xs"
                    >
                      Enquire <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h4 className="text-xl font-semibold text-white pt-4 group-hover:text-gold-200 transition-colors">
                    {service.title}
                  </h4>
                  <div className="text-xs font-editorial-italic text-gold-300/80 pt-1">
                    {service.tagline}
                  </div>
                  <p className="text-xs sm:text-sm text-ink-300 leading-relaxed pt-3">
                    {service.description}
                  </p>

                  {/* Key Deliverables */}
                  <div className="pt-5 space-y-2">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-ink-400 font-semibold">
                      Key Deliverables
                    </div>
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-xs text-ink-200">
                        <Check className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer Commercial Benefit */}
                <div className="mt-6 pt-4 border-t border-white/[0.08] bg-[#14141D] -mx-6 -mb-6 sm:-mx-7 sm:-mb-7 p-4 sm:p-5 rounded-b-2xl">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold-400 font-semibold">
                    Commercial Impact
                  </div>
                  <div className="text-xs font-medium text-ink-100 mt-1">
                    {service.benefit}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Group 02: Performance & Brand */}
        <div className="mt-20 pt-12 border-t border-white/10 text-left">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 pb-8">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gold-950/90 border border-gold-400/30 flex items-center justify-center text-gold-300">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-gold-400 font-semibold">
                  Practice 02
                </span>
                <h3 className="text-2xl font-semibold text-white">Performance &amp; Brand</h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-ink-300 max-w-md">
              {performanceGroup?.leadText}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {performanceGroup?.services.map((service, index) => (
              <div
                key={service.id}
                className="p-6 sm:p-7 rounded-2xl bg-[#0E0E14] border border-white/[0.08] flex flex-col justify-between hover:border-gold-400/40 transition-colors shadow-subtle text-left group"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] text-[10px] font-mono text-ink-400 uppercase tracking-wider">
                    <span>0{index + 1} / PERFORMANCE</span>
                    <button
                      type="button"
                      onClick={() => onSelectService?.(service.title)}
                      className="text-gold-300 hover:text-gold-200 hover:underline flex items-center gap-0.5 font-sans font-medium text-xs"
                    >
                      Enquire <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h4 className="text-xl font-semibold text-white pt-4 group-hover:text-gold-200 transition-colors">
                    {service.title}
                  </h4>
                  <div className="text-xs font-editorial-italic text-gold-300/80 pt-1">
                    {service.tagline}
                  </div>
                  <p className="text-xs sm:text-sm text-ink-300 leading-relaxed pt-3">
                    {service.description}
                  </p>

                  {/* Key Deliverables */}
                  <div className="pt-5 space-y-2">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-ink-400 font-semibold">
                      Key Deliverables
                    </div>
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-xs text-ink-200">
                        <Check className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer Commercial Benefit */}
                <div className="mt-6 pt-4 border-t border-white/[0.08] bg-[#14141D] -mx-6 -mb-6 sm:-mx-7 sm:-mb-7 p-4 sm:p-5 rounded-b-2xl">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gold-400 font-semibold">
                    Commercial Impact
                  </div>
                  <div className="text-xs font-medium text-ink-100 mt-1">
                    {service.benefit}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Group 03: Digital Experience (Featured Showcase) */}
        <div className="mt-20 pt-12 border-t border-white/10 text-left">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 pb-8">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gold-950/90 border border-gold-400/30 flex items-center justify-center text-gold-300">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-gold-400 font-semibold">
                  Practice 03
                </span>
                <h3 className="text-2xl font-semibold text-white">Digital Experience</h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-ink-300 max-w-md">
              {digitalGroup?.leadText}
            </p>
          </div>

          {/* Featured Wide Card for Website Development */}
          {digitalGroup?.services.map((service) => (
            <div
              key={service.id}
              className="p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-[#13131B] via-[#0E0E14] to-[#1A140D] border border-gold-400/25 shadow-card"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-gold-300 bg-[#070709] px-3 py-1 rounded border border-gold-400/30">
                    E-Commerce Web Architecture
                  </span>
                  <h4 className="text-2xl sm:text-3xl font-semibold text-white">
                    {service.title}
                  </h4>
                  <div className="text-sm font-editorial-italic text-gold-300/90">
                    {service.tagline}
                  </div>
                  <p className="text-sm text-ink-300 leading-relaxed max-w-xl">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-xs text-ink-200">
                        <Check className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#09090D] p-6 sm:p-7 rounded-xl border border-white/10 space-y-4">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-semibold">
                    Conversion-Engineered Specifications
                  </div>
                  <div className="space-y-3 text-xs text-ink-300">
                    <div className="flex justify-between pb-2 border-b border-white/[0.08]">
                      <span className="text-ink-400">Target Mobile Speed</span>
                      <span className="font-semibold text-white">&lt; 1.0s LCP</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-white/[0.08]">
                      <span className="text-ink-400">Platform Specialism</span>
                      <span className="font-semibold text-white">Shopify / Headless Next.js</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-white/[0.08]">
                      <span className="text-ink-400">Payment Gateways</span>
                      <span className="font-semibold text-white">Razorpay, Cashfree, UPI &amp; COD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-400">Core Metric</span>
                      <span className="font-semibold text-gold-300">Checkout Velocity</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService?.(service.title)}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-gold-metallic text-obsidian-950 font-semibold text-xs transition-all shadow-gold-glow"
                  >
                    <span>Request Web Architecture Audit</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
