import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { brandConfig } from '../../data/brandConfig';
import { ArrowRight, CheckCircle2, MessageCircle, Mail, MapPin, Clock, Send } from 'lucide-react';
import { Reveal } from '../brand/MotionPrimitives';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brand: '',
    service: 'Performance Marketing (Meta & Google)',
    monthlySpend: '₹1L – ₹5L per month',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const buildInquiryText = () => {
    return (
      `New Growth Inquiry - Brandspective Services\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Brand: ${formData.brand}\n` +
      `Service: ${formData.service}\n` +
      `Monthly Spend: ${formData.monthlySpend}\n` +
      `Details: ${formData.message || 'Looking to discuss brand scaling.'}`
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const waText = encodeURIComponent(buildInquiryText());
    window.open(
      `https://wa.me/${brandConfig.contact.whatsappNumber}?text=${waText}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const whatsappUrl = `https://wa.me/${brandConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    brandConfig.contact.whatsappMessage
  )}`;

  const mailtoInquiryUrl = `mailto:${brandConfig.contact.email}?subject=${encodeURIComponent(
    `Growth Inquiry — ${formData.brand || 'Brandspective'}`
  )}&body=${encodeURIComponent(buildInquiryText())}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#000000] border-b border-white/[0.08] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Context & Contact Metadata */}
          <Reveal className="lg:col-span-5 text-left space-y-8">
            <div className="space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                Let&apos;s Grow Together
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-[-0.025em] leading-[1.12]">
                Ready to Grow{' '}
                <span className="font-editorial-italic font-normal text-gold-gradient block sm:inline">
                  Your Brand?
                </span>
              </h2>
              <p className="text-sm sm:text-base text-ink-300 pt-1 leading-relaxed">
                Let&apos;s turn your business vision into a powerful digital presence across Meta, Google, Blinkit, Zepto, Instamart, Influencers, and WhatsApp.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <motion.a
                whileHover={{ x: 4 }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-xl bg-[#060608] border border-white/10 hover:border-emerald-500/45 hover:bg-emerald-950/20 transition-all duration-200 flex items-center justify-between shadow-subtle"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-semibold block">
                      FASTEST RESPONSE · WHATSAPP
                    </span>
                    <span className="text-sm font-semibold text-white">
                      Message the Leadership Team
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-400 transition-transform group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                whileHover={{ x: 4 }}
                href={`mailto:${brandConfig.contact.email}`}
                className="group p-5 rounded-xl bg-[#060608] border border-white/10 hover:border-gold-400/45 hover:bg-gold-950/20 transition-all duration-200 flex items-center justify-between shadow-subtle"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-950/90 border border-gold-400/30 flex items-center justify-center text-gold-300 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gold-400 font-semibold block">
                      OFFICIAL INQUIRIES
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {brandConfig.contact.email}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
              </motion.a>
            </div>

            <div className="p-6 rounded-xl bg-[#060608] border border-white/10 shadow-subtle space-y-3 text-xs text-ink-300">
              <div className="flex items-center gap-2 text-white font-semibold">
                <MapPin className="w-4 h-4 text-gold-400" />
                <span>Headquarters &amp; Studio</span>
              </div>
              <p className="leading-relaxed">
                Brandspective Services<br />
                Dehradun, Uttarakhand 248001, India
              </p>
              <div className="pt-2 border-t border-white/[0.08] flex items-center gap-2 text-[11px] font-mono text-ink-400">
                <Clock className="w-3.5 h-3.5 text-gold-400" />
                <span>Business hours: Mon – Sat, 9:30 AM – 6:30 PM IST</span>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Structured Inquiry Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#060608] border border-gold-400/20 shadow-card text-left">

              {submitted ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">
                    Inquiry Ready to Send
                  </h3>
                  <p className="text-sm text-ink-300 max-w-md mx-auto leading-relaxed">
                    Thank you, {formData.name || 'there'}. We opened WhatsApp with your structured brief for <strong className="text-white">{formData.brand}</strong>. Prefer email? Use the direct mail button below.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={mailtoInquiryUrl}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-xs shadow-gold-glow"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send via Email Instead</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2.5 rounded-full bg-[#000000] border border-white/15 text-xs font-mono uppercase tracking-wider text-gold-300 hover:border-gold-400/50"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">

                  <div className="border-b border-white/10 pb-4">
                    <h3 className="text-xl font-semibold text-white">
                      Project &amp; Brand Inquiry
                    </h3>
                    <p className="text-xs text-ink-300 pt-1">
                      Share details regarding your brand — connects directly with our senior team via WhatsApp.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-ink-200 mb-2">
                        Your Name <span className="text-gold-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-white/10 bg-[#000000] text-sm text-white placeholder-ink-500 focus:outline-none focus:ring-2 focus:ring-gold-400/25 focus:border-gold-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-ink-200 mb-2">
                        Work Email <span className="text-gold-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. rahul@brand.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-white/10 bg-[#000000] text-sm text-white placeholder-ink-500 focus:outline-none focus:ring-2 focus:ring-gold-400/25 focus:border-gold-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-ink-200 mb-2">
                        Brand / Company Name <span className="text-gold-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Acme Naturals"
                        value={formData.brand}
                        onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-white/10 bg-[#000000] text-sm text-white placeholder-ink-500 focus:outline-none focus:ring-2 focus:ring-gold-400/25 focus:border-gold-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-ink-200 mb-2">
                        Primary Area of Interest
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-white/10 bg-[#000000] text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold-400/25 focus:border-gold-400 transition-colors"
                      >
                        <option value="Performance Marketing (Meta & Google)">Performance Marketing (Meta &amp; Google)</option>
                        <option value="Quick Commerce Marketing (Blinkit, Zepto, Instamart)">Quick Commerce Marketing (Blinkit, Zepto, Instamart)</option>
                        <option value="Meta Ads Management">Meta Ads Management</option>
                        <option value="Google Ads Management">Google Ads Management</option>
                        <option value="Social Media & Lead Generation">Social Media &amp; Lead Generation</option>
                        <option value="Influencer & WhatsApp Marketing">Influencer &amp; WhatsApp Marketing</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink-200 mb-2">
                      Approximate Monthly Ad Budget
                    </label>
                    <select
                      value={formData.monthlySpend}
                      onChange={(e) => setFormData({ ...formData, monthlySpend: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-white/10 bg-[#000000] text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold-400/25 focus:border-gold-400 transition-colors"
                    >
                      <option value="< ₹1,00,000 / month">&lt; ₹1,00,000 / month (Early Stage)</option>
                      <option value="₹1L – ₹5L per month">₹1,00,000 – ₹5,00,000 / month (Growth)</option>
                      <option value="₹5L – ₹20L per month">₹5,00,000 – ₹20,00,000 / month (Scale)</option>
                      <option value="₹20L+ per month">₹20,00,000+ / month (Enterprise / Category Leader)</option>
                      <option value="Website / Creative Project Only">Website / Creative Project Only</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink-200 mb-2">
                      Current Growth Challenge / Goals
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your brand, your current ROAS or conversion bottlenecks, and what you aim to achieve over the next 90 days..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-white/10 bg-[#000000] text-sm text-white placeholder-ink-500 focus:outline-none focus:ring-2 focus:ring-gold-400/25 focus:border-gold-400 transition-colors resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-sheen w-full group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-gold-metallic text-obsidian-950 font-semibold text-base transition-all duration-200 shadow-gold-glow focus-ring"
                  >
                    <span>Send Inquiry via WhatsApp</span>
                    <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>

                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-ink-400 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      NDA protected.
                    </span>
                    <a href={mailtoInquiryUrl} className="text-gold-300 hover:text-gold-200 underline">
                      Or send via Email
                    </a>
                  </div>

                </form>
              )}

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
};
