import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring, animate } from 'framer-motion';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-gradient-to-r from-[#B68B56] via-[#FAF0DF] to-[#D9B482] pointer-events-none"
    />
  );
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 22,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface CountUpMetricProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export const CountUpMetric: React.FC<CountUpMetricProps> = ({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export const BrandDivider: React.FC<{ label?: string }> = ({ label = 'BRANDSPECTIVE SERVICES' }) => {
  const baseUrl = import.meta.env.BASE_URL;
  return (
    <div className="flex items-center justify-center gap-4 py-2 opacity-80">
      <div className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-gold-400/60" />
      <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.26em] text-gold-300">
        <img
          src={`${baseUrl}logo-emblem-new.png`}
          alt=""
          aria-hidden="true"
          className="h-3.5 w-auto object-contain"
        />
        <span>{label}</span>
      </div>
      <div className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-gold-400/60" />
    </div>
  );
};
