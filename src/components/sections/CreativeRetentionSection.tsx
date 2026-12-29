import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, Star, MessageCircle, Heart, Share2, Send, CheckCheck, ArrowRight } from 'lucide-react';
import { Reveal } from '../brand/MotionPrimitives';

interface CreativeRetentionSectionProps {
  onOpenContact?: (service?: string) => void;
}

type PreviewMode = 'reel' | 'creator' | 'whatsapp';

export const CreativeRetentionSection: React.FC<CreativeRetentionSectionProps> = ({ onOpenContact }) => {
  const [mode, setMode] = useState<PreviewMode>('reel');

  const modes: { id: PreviewMode; label: string; service: string; icon: React.ReactNode; headline: string; desc: string; metrics: string[] }[] = [
    {
      id: 'reel',
      label: 'Instagram Reel Ad',
      service: 'Meta Ads Management',
      icon: <Instagram className="w-4 h-4" />,
      headline: 'Thumb-stopping creative built to convert cold traffic.',
      desc: 'We script 3-second visual hooks, problem-solution pacing, and clear offer CTAs tested weekly inside Meta Advantage+.',
      metrics: ['3-Sec Hook Retention', 'Dynamic Creative Testing', 'Direct Checkout CTA'],
    },
    {
      id: 'creator',
      label: 'Creator UGC Collab',
      service: 'Influencer Marketing',
      icon: <Star className="w-4 h-4" />,
      headline: 'Authentic creator endorsements tied to trackable sales.',
      desc: 'From creator matchmaking and detailed briefs to UTM links and paid ad whitelisting, every collab drives measurable trust.',
      metrics: ['Vetted Niche Creators', 'UTM & Code Attribution', 'Paid Ad Whitelisting'],
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp Retention Flow',
      service: 'WhatsApp Marketing',
      icon: <MessageCircle className="w-4 h-4" />,
      headline: 'Automated WhatsApp touchpoints that turn buyers into repeat customers.',
      desc: 'Recover abandoned carts, announce new drops, and re-engage past buyers directly in the chat app they check daily.',
      metrics: ['Cart Recovery Prompts', 'VIP Broadcast Drops', 'Automated Follow-ups'],
    },
  ];

  const active = modes.find((m) => m.id === mode) || modes[0];

  return (
    <section className="py-16 sm:py-24 bg-[#000000] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Left Controls & Copy (6 Cols) */}
          <Reveal className="lg:col-span-6 text-left space-y-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Creative &amp; Retention Preview
            </div>

            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.08]">
              Ads get the click.{' '}
              <span className="font-editorial-italic font-normal text-gold-gradient block sm:inline">
                Creative &amp; retention win LTV.
              </span>
            </h2>

            {/* Switcher Tabs */}
            <div className="flex flex-wrap gap-2 pt-1">
              {modes.map((m) => {
                const isActive = m.id === mode;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-colors border ${
                      isActive
                        ? 'text-obsidian-950 border-transparent font-semibold'
                        : 'bg-[#08080A] text-ink-200 border-white/10 hover:border-gold-400/40'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="creativeModePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-gold-metallic shadow-gold-glow"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {m.icon}
                      <span>{m.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Mode Narrative */}
            <div className="p-6 rounded-2xl bg-[#060608] border border-white/10 space-y-3">
              <h3 className="text-xl font-semibold text-white">{active.headline}</h3>
              <p className="text-sm text-ink-300 leading-relaxed">{active.desc}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {active.metrics.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#000000] border border-gold-400/25 text-[11px] font-mono text-gold-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenContact?.(active.service)}
              className="btn-sheen inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm shadow-gold-glow focus-ring"
            >
              <span>Launch {active.label}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Reveal>

          {/* Right Live Mockup Frame (6 Cols) */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[360px] rounded-[32px] bg-[#08080A] border-2 border-gold-400/35 p-4 shadow-lifted">
              <div className="mx-auto w-16 h-3 rounded-full bg-black border border-white/10 mb-3" />

              <AnimatePresence mode="wait">
                {mode === 'reel' && (
                  <motion.div
                    key="reel"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl bg-gradient-to-b from-[#17120A] via-[#0B0B0E] to-[#000000] border border-white/10 p-4 space-y-4 text-left min-h-[340px] flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-gold-metallic text-obsidian-950 flex items-center justify-center text-[10px] font-bold">B</span>
                        Brand Partner · Sponsored
                      </span>
                      <span className="text-[10px] font-mono text-gold-300">0:15 REEL</span>
                    </div>

                    <div className="p-4 rounded-xl bg-[#000000]/75 border border-gold-400/30 space-y-2 text-center my-auto">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-gold-300">
                        3-SECOND VISUAL HOOK
                      </div>
                      <div className="text-lg font-semibold text-white leading-snug">
                        &ldquo;Still overpaying for slow results? Switch in 10 mins.&rdquo;
                      </div>
                      <div className="inline-block px-4 py-1.5 rounded-full bg-gold-metallic text-obsidian-950 text-xs font-bold mt-2">
                        Shop Now →
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-ink-300 text-xs">
                      <span className="inline-flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-gold-300" /> High Saves</span>
                      <span className="inline-flex items-center gap-1"><Share2 className="w-3.5 h-3.5 text-gold-300" /> Low CPA</span>
                    </div>
                  </motion.div>
                )}

                {mode === 'creator' && (
                  <motion.div
                    key="creator"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl bg-gradient-to-b from-[#14110B] via-[#0A0A0D] to-[#000000] border border-white/10 p-4 space-y-4 text-left min-h-[340px] flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-gold-950 border border-gold-400/35 text-[10px] font-mono text-gold-300">
                        PAID PARTNERSHIP
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400">UTM TRACKED</span>
                    </div>

                    <div className="p-4 rounded-xl bg-[#000000]/80 border border-white/10 space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-gold-metallic text-obsidian-950 flex items-center justify-center font-bold text-xs">CR</div>
                        <div>
                          <div className="text-xs font-semibold text-white">Verified Niche Creator</div>
                          <div className="text-[10px] text-gold-300 font-mono">Whitelisted UGC Asset</div>
                        </div>
                      </div>
                      <p className="text-xs text-ink-200 italic leading-relaxed">
                        &ldquo;Honest 14-day review — arrived in 10 minutes via Blinkit and became part of my daily routine.&rdquo;
                      </p>
                      <div className="px-3 py-1.5 rounded-lg bg-[#0C0C0E] border border-gold-400/25 flex items-center justify-between text-[11px] font-mono">
                        <span className="text-ink-400">PROMO CODE</span>
                        <span className="text-gold-300 font-bold">BRAND15</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono text-gold-200">
                      <span>Creator Reach</span>
                      <span>+ Paid Amplification</span>
                    </div>
                  </motion.div>
                )}

                {mode === 'whatsapp' && (
                  <motion.div
                    key="whatsapp"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl bg-[#070B08] border border-emerald-500/25 p-4 space-y-3 text-left min-h-[340px] flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 text-[11px] font-bold">B</span>
                        <div>
                          <div className="text-xs font-semibold text-white">Your Brand VIP</div>
                          <div className="text-[10px] text-emerald-400">Official Business Account</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5 my-auto">
                      <div className="p-3 rounded-xl rounded-tl-xs bg-[#101812] border border-emerald-500/20 text-xs text-ink-100 space-y-1.5">
                        <p>Hey Aditi! Your favorites are back in stock — plus 15% off for VIP members today.</p>
                        <div className="flex items-center justify-end gap-1 text-[10px] text-emerald-400 font-mono">
                          <span>10:32 AM</span>
                          <CheckCheck className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      <div className="px-3 py-2 rounded-lg bg-gold-metallic text-obsidian-950 text-xs font-semibold text-center">
                        Claim VIP Offer Now →
                      </div>
                    </div>

                    <div className="flex items-center justify-between px-3 py-2 rounded-full bg-[#000000] border border-white/10 text-[11px] text-ink-400">
                      <span>Type a reply...</span>
                      <Send className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
