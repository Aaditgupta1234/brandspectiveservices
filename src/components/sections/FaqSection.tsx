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
      className="py-16 sm:py-24 bg-cream-100 text-espresso-950 border-y border-cream-400/50"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal className="text-center space-y-2 pb-10">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold text-espresso-950 tracking-[-0.025em] leading-[1.1]">
            Quick{' '}
            <span className="font-editorial-italic font-normal text-gold-700">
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
                    ? 'bg-cream-50 border-gold-600 shadow-cream-card'
                    : 'bg-cream-200/70 border-cream-400/70 hover:border-gold-500'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left focus-ring rounded-2xl"
                >
                  <span className="text-sm sm:text-base font-semibold text-espresso-950">
                    <span className="text-gold-700 font-mono mr-2.5">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {faq.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-espresso-950 text-gold-300'
                        : 'bg-cream-50 text-espresso-950 border border-cream-400'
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
                      <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-espresso-700 leading-relaxed border-t border-cream-400/50">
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
