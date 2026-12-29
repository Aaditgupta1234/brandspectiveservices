import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ArrowUpRight, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { Reveal } from '../brand/MotionPrimitives';

interface PlaybooksSectionProps {
  onOpenContact?: (service?: string) => void;
}

interface PlaybookItem {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  summary: string;
  service: string;
  takeaways: string[];
  body: string[];
}

const playbooks: PlaybookItem[] = [
  {
    id: 'quick-commerce-guide',
    tag: 'Quick Commerce',
    readTime: '3 Min Read',
    title: 'Winning Blinkit, Zepto & Instamart Without Burning Ad Budget',
    summary: 'How to align dark-store stock availability, SKU thumbnails, and top-of-search sponsored bids for 10-minute delivery velocity.',
    service: 'Quick Commerce Marketing',
    takeaways: [
      'Audit dark-store fill rates weekly before raising sponsored bids.',
      'Optimize first 40 characters of product titles for impulse mobile searches.',
      'Pair search ads with category banners during weekend & evening spikes.',
    ],
    body: [
      'Most consumer brands fail on Quick Commerce because they treat Blinkit, Zepto, and Swiggy Instamart like traditional e-commerce marketplaces. In 10-minute retail, stock availability varies dark store by dark store.',
      'Our playbook aligns daily ad spend strictly to high-inventory pin codes, upgrades packshot clarity at thumbnail scale, and captures top-of-search placement during peak evening and weekend buying windows.',
    ],
  },
  {
    id: 'meta-creative-cpa',
    tag: 'Performance Marketing',
    readTime: '4 Min Read',
    title: 'The 3-Hook Meta Reels Framework That Cuts Cost Per Acquisition',
    summary: 'Why media buying tweaks hit a ceiling—and how structured creative testing unlocks scalable Meta Ads ROAS.',
    service: 'Meta Ads Management',
    takeaways: [
      'Test 3 distinct opening hooks against the same core body video.',
      'Separate winning scale campaigns from high-velocity testing sandboxes.',
      'Route creator UGC whitelisting directly into Advantage+ retargeting.',
    ],
    body: [
      'Modern Meta algorithms do most of the micro-targeting automatically—which means your creative is now your targeting. Running one static image for weeks causes rapid frequency fatigue and rising CPA.',
      'We build weekly creative sprints testing problem-agitation, founder proof, and creator UGC hooks simultaneously, keeping winning ads scaling while retiring fatigued variations before ROAS dips.',
    ],
  },
  {
    id: 'whatsapp-ltv-loops',
    tag: 'Retention & Leads',
    readTime: '3 Min Read',
    title: 'Turning First-Time Buyers Into Repeat Revenue With WhatsApp',
    summary: 'Automated post-purchase touchpoints, abandoned cart nudges, and VIP drop broadcasts that compound customer lifetime value.',
    service: 'WhatsApp Marketing',
    takeaways: [
      'Send non-spammy restock & replenishment reminders timed to usage cycles.',
      'Qualify incoming paid leads via automated 2-step WhatsApp prompts.',
      'Segment VIP buyers for early access during festive & seasonal launches.',
    ],
    body: [
      'Acquiring a new customer is getting costlier every quarter. Brands that rely solely on cold Meta and Google clicks leave up to 30% of repeat revenue on the table.',
      'Structured WhatsApp engagement flows build direct conversational trust—helping you qualify leads faster, recover drop-offs, and turn one-time shoppers into loyal repeat buyers.',
    ],
  },
];

export const PlaybooksSection: React.FC<PlaybooksSectionProps> = ({ onOpenContact }) => {
  const [selectedPlaybook, setSelectedPlaybook] = useState<PlaybookItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPlaybook(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="playbooks"
      className="py-16 sm:py-24 bg-[#000000] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-white/10 text-left">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              <BookOpen className="w-3.5 h-3.5 text-gold-400" />
              <span>Growth Playbooks &amp; Insights</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.08]">
              Tactical guides from{' '}
              <span className="font-editorial-italic font-normal text-gold-gradient">
                our strategy desk.
              </span>
            </h2>
          </div>
          <span className="text-xs font-mono text-gold-300/80 uppercase tracking-wider">
            Click any card to read
          </span>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
          {playbooks.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedPlaybook(item)}
              className="group text-left rounded-2xl bg-[#070708] border border-white/[0.08] hover:border-gold-400/50 p-6 sm:p-7 flex flex-col justify-between transition-colors shadow-subtle focus-ring"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-gold-950/90 border border-gold-400/30 text-[10px] font-mono uppercase tracking-wider text-gold-300">
                    {item.tag}
                  </span>
                  <span className="text-[11px] font-mono text-ink-400">{item.readTime}</span>
                </div>

                <h3 className="text-xl font-semibold text-white group-hover:text-gold-200 transition-colors leading-snug pt-1">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-ink-300 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-white/[0.08] flex items-center justify-between text-xs font-semibold text-gold-300">
                <span>Read Playbook</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.button>
          ))}
        </div>

      </div>

      {/* Playbook Reader Modal */}
      <AnimatePresence>
        {selectedPlaybook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <div className="absolute inset-0" onClick={() => setSelectedPlaybook(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative z-10 w-full max-w-xl rounded-2xl bg-[#070708] border border-gold-400/35 p-6 sm:p-8 text-left text-white space-y-5 shadow-lifted max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedPlaybook(null)}
                className="absolute top-5 right-5 p-2 rounded-lg text-ink-400 hover:text-gold-200 hover:bg-white/5"
                aria-label="Close playbook"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1 pr-8">
                <div className="text-[10px] font-mono uppercase tracking-widest text-gold-400">
                  {selectedPlaybook.tag} · {selectedPlaybook.readTime}
                </div>
                <h3 className="text-2xl font-semibold text-white leading-snug">
                  {selectedPlaybook.title}
                </h3>
              </div>

              <div className="space-y-3 text-sm text-ink-200 leading-relaxed">
                {selectedPlaybook.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#000000] border border-white/10 space-y-2.5">
                <div className="text-[10px] font-mono uppercase tracking-widest text-gold-300">
                  KEY ACTION STEPS
                </div>
                {selectedPlaybook.takeaways.map((t) => (
                  <div key={t} className="flex items-start gap-2 text-xs text-ink-100">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  const srv = selectedPlaybook.service;
                  setSelectedPlaybook(null);
                  onOpenContact?.(srv);
                }}
                className="btn-sheen w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm shadow-gold-glow"
              >
                <span>Apply This Playbook to Your Brand</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
