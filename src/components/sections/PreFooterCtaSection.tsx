import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BrandDivider, Reveal } from '../brand/MotionPrimitives';
import { brandConfig } from '../../data/brandConfig';

interface PreFooterCtaSectionProps {
  onOpenContact?: () => void;
}

export const PreFooterCtaSection: React.FC<PreFooterCtaSectionProps> = ({ onOpenContact }) => {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section className="py-16 sm:py-20 bg-[#030304] border-b border-white/[0.08] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="relative rounded-[28px] bg-gradient-to-br from-[#140E07] via-[#060608] to-[#08080A] border border-gold-400/35 p-8 sm:p-14 text-center overflow-hidden shadow-lifted">

          <motion.div
            animate={{ opacity: [0.45, 0.8, 0.45] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[240px] pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(217, 180, 130, 0.22), transparent 70%)',
            }}
          />

          <img
            src={`${baseUrl}logo-emblem-new.png`}
            alt=""
            aria-hidden="true"
            className="mx-auto w-12 h-auto mb-4 opacity-90"
          />

          <div className="mb-4">
            <BrandDivider label="BRANDSPECTIVE SERVICES" />
          </div>

          <div className="relative max-w-3xl mx-auto space-y-5">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-[-0.03em] leading-[1.08]">
              {brandConfig.cta.headline}{' '}
              <span className="font-editorial-italic font-normal text-gold-gradient block sm:inline">
                {brandConfig.cta.headlineAccent}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-ink-200 max-w-lg mx-auto">
              {brandConfig.cta.subtext}
            </p>

            <div className="pt-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenContact}
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm sm:text-base transition-all shadow-gold-glow focus-ring"
              >
                <span>{brandConfig.cta.buttonText}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </div>
          </div>

        </Reveal>
      </div>
    </section>
  );
};
