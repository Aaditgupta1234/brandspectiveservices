import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';

interface NavbarProps {
  onOpenContact?: () => void;
}

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Quick Commerce', href: '#quick-commerce' },
  { label: 'Our Work', href: '#work' },
  { label: 'Contact Us', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#hero');
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-spy active section tracking
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveHref(`#${id}`);
            }
          });
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#000000]/92 backdrop-blur-xl border-b border-gold-400/15 shadow-subtle'
          : 'py-4 sm:py-5 bg-[#000000]/80 backdrop-blur-sm border-b border-white/[0.04]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">

        {/* Brand Logo (Left) */}
        <a
          href="#hero"
          onClick={() => handleNavClick('#hero')}
          className="group flex items-center focus-ring rounded-lg py-0.5 pr-2 shrink-0"
          aria-label="Brandspective Services Home"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Clean Open Inline Links with Sliding Gold Indicator */}
        <nav
          aria-label="Main Navigation"
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden lg:flex items-center gap-7"
        >
          {navLinks.map((item) => {
            const isHighlighted = hoveredHref ? hoveredHref === item.href : activeHref === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                onClick={() => handleNavClick(item.href)}
                className={`text-[13.5px] font-medium py-1.5 relative transition-colors duration-150 ${
                  isHighlighted ? 'text-gold-200' : 'text-ink-200 hover:text-gold-200'
                }`}
              >
                {item.label}
                {isHighlighted && (
                  <motion.span
                    layoutId="navGoldUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Primary Contact CTA Pill (Right) */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenContact}
            className="btn-sheen group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-xs sm:text-sm tracking-tight transition-all duration-200 focus-ring shadow-gold-glow"
          >
            <span>Let&apos;s Grow Together</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </motion.button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-full text-ink-100 bg-[#0A0A0C] hover:bg-[#141418] border border-gold-400/25 focus-ring transition-colors"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 text-gold-300" /> : <Menu className="w-5 h-5 text-gold-300" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[68px] z-50 bg-[#000000] border-t border-gold-400/20 flex flex-col justify-between p-6 lg:hidden overflow-y-auto">
          <div className="space-y-6 pt-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Navigation
            </div>
            <nav className="flex flex-col space-y-4">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="text-2xl font-serif font-medium text-ink-50 hover:text-gold-300 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4 pt-8 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenContact?.();
              }}
              className="btn-sheen w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm transition-all shadow-gold-glow"
            >
              <span>Let&apos;s Grow Together</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="text-center text-xs text-ink-400">
              Dehradun, Uttarakhand, India
            </div>
          </div>
        </div>
      )}
    </motion.header>
  );
};
