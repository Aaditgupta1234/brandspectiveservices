import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { brandConfig } from '../../data/brandConfig';
import { Reveal } from '../brand/MotionPrimitives';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 bg-[#030304] border-b border-white/[0.08]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal className="text-center space-y-2 pb-10">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.1]">
            Quick{' '}
            <span className="font-editorial-italic font-normal text-gold-gradient">
              answers.
            </span>
          </h2>
        </Reveal>

        <div className="space-y-3 text-left">
          {brandConfig.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'bg-[#0A0A0C] border-gold-400/45 shadow-subtle'
                    : 'bg-[#060608] border-white/[0.08] hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left focus-ring rounded-2xl"
                >
                  <span className="text-sm sm:text-base font-semibold text-white">
                    <span className="text-gold-400 font-mono mr-2.5">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {faq.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                      isOpen
                        ? 'bg-gold-metallic text-obsidian-950 border-transparent'
                        : 'bg-[#000000] text-gold-300 border-gold-400/25'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-ink-300 leading-relaxed border-t border-white/[0.06]">
                        <div className="pt-3">{faq.answer}</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
