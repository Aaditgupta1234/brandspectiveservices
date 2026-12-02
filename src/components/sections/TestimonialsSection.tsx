import React from 'react';
import { motion } from 'framer-motion';
import { Quote, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../brand/MotionPrimitives';

interface TestimonialsSectionProps {
  onOpenContact?: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenContact }) => {
  const testimonials = [
    {
      quote: "They restructured our Amazon campaigns around true contribution margins and slashed wasted ad spend within weeks.",
      category: "D2C Nutrition",
      role: "Founder & CEO",
      channel: "Amazon & Quick Commerce"
    },
    {
      quote: "Direct access to senior strategists changes everything — creative testing and bid shifts happen in real time.",
      category: "D2C Apparel",
      role: "Head of Growth",
      channel: "Meta Ads & Shopify"
    },
    {
      quote: "Their Big Billion Days pacing mapped stock directly to bids — our strongest festive sell-through with protected ROAS.",
      category: "Home & Kitchen",
      role: "Commercial Director",
      channel: "Flipkart PLA"
    }
  ];

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 bg-[#070709] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 text-left">
          <div className="space-y-2 max-w-xl">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Client Perspectives
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.1]">
              What founders{' '}
              <span className="font-editorial-italic font-normal text-gold-gradient">
                say about us.
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="text-xs font-semibold text-gold-300 hover:text-gold-200 whitespace-nowrap inline-flex items-center gap-1 w-fit"
          >
            <span>Request Reference Call</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="p-7 rounded-2xl bg-[#0E0E14] border border-white/[0.08] flex flex-col justify-between hover:border-gold-400/45 transition-colors shadow-subtle"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                  <div className="w-8 h-8 rounded-full bg-gold-950/90 border border-gold-400/30 flex items-center justify-center text-gold-300">
                    <Quote className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-ink-400">
                    {item.channel}
                  </span>
                </div>

                <p className="font-editorial text-lg text-ink-100 leading-relaxed pt-5">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-white/[0.08] flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-white">{item.role}</div>
                  <div className="text-xs text-gold-300/80 font-mono">{item.category}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
