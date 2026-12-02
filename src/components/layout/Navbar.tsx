import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { brandConfig } from '../../data/brandConfig';
import { BrandLogo } from '../brand/BrandLogo';

interface NavbarProps {
  onOpenContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href === '#contact' && onOpenContact) {
      onOpenContact();
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-2.5 bg-[#000000]/90 backdrop-blur-xl border-b border-gold-400/20 shadow-subtle'
          : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">

        {/* Brand Logo (Left) */}
        <a
          href="#hero"
          className="group flex items-center focus-ring rounded-lg py-0.5 pr-2 shrink-0"
          aria-label="Brandspective Services Home"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Centered Pill Navigation Capsule */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#08080A]/90 backdrop-blur-md border border-gold-400/25 shadow-card"
        >
          {brandConfig.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3.5 py-1.5 rounded-full text-[13px] font-medium text-ink-200 hover:text-gold-200 hover:bg-white/[0.06] transition-all duration-150 relative after:absolute after:bottom-1 after:left-3.5 after:right-3.5 after:h-[1.5px] after:bg-gold-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-center"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary Contact CTA Pill (Right) */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenContact}
            className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-xs sm:text-sm tracking-tight transition-all duration-200 focus-ring shadow-gold-glow"
          >
            <span>Talk to us.</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </motion.button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-full text-ink-100 bg-[#0A0A0C] hover:bg-obsidian-800 border border-gold-400/25 focus-ring transition-colors"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 text-gold-300" /> : <Menu className="w-5 h-5 text-gold-300" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[68px] z-50 bg-[#000000] border-t border-gold-400/20 flex flex-col justify-between p-6 sm:hidden overflow-y-auto">
          <div className="space-y-6 pt-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Brandspective Navigation
            </div>
            <nav className="flex flex-col space-y-4">
              {brandConfig.navigation.map((item) => (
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
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gold-metallic text-obsidian-950 font-semibold text-sm transition-all shadow-gold-glow"
            >
              <span>Talk to us.</span>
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
