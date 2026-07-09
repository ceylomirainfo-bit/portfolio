/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';

interface SplashProps {
  onEnter: () => void;
  language: 'en' | 'si' | 'ta' | 'de';
}

export default function Splash({ onEnter, language }: SplashProps) {
  const t = TRANSLATIONS[language];

  return (
    <div className="relative min-h-screen bg-[#062c1a] flex flex-col items-center justify-center overflow-hidden font-sans select-none">
      {/* Background Texture Layer */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-15 bg-dot-pattern" />

      {/* Premium Ambient Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#1B4332] rounded-full blur-[120px] opacity-40 animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#2D6A4F] rounded-full blur-[120px] opacity-30 animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />

      {/* Decorative Gold Circular Lines */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
        <div className="w-[300px] h-[300px] border border-dashed border-[#D4AF37] rounded-full animate-[spin_60s_linear_infinite]" />
        <div className="absolute w-[450px] h-[450px] border border-solid border-[#D4AF37] rounded-full animate-[spin_120s_linear_infinite_reverse]" />
        <div className="absolute w-[600px] h-[600px] border border-dashed border-[#D4AF37] rounded-full animate-[spin_180s_linear_infinite]" />
      </div>

      {/* Centered Brand Casket Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="z-10 flex flex-col items-center max-w-lg px-8 py-16 text-center bg-glass border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(212,175,55,0.15)] mx-4"
      >
        {/* Animated Brand Emblem */}
        <motion.div
          initial={{ rotate: -15, scale: 0.8, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1, type: 'spring' }}
          className="p-5 mb-6 rounded-full border border-[#D4AF37]/40 bg-[#1B4332]/40 shadow-[0_0_20px_rgba(212,175,55,0.15)] text-[#D4AF37] relative"
        >
          <Sparkles className="w-10 h-10 animate-pulse" />
          <div className="absolute inset-0 rounded-full border border-dashed border-[#D4AF37]/50 animate-ping" style={{ animationDuration: '3s' }} />
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          initial={{ letterSpacing: '0.1em', opacity: 0 }}
          animate={{ letterSpacing: '0.25em', opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-4xl md:text-5xl font-bold tracking-[0.25em] text-white font-serif mb-3 text-shadow shadow-[#D4AF37]/20"
        >
          {t.brand}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-sm font-medium tracking-widest text-[#D4AF37] font-sans uppercase mb-8"
        >
          {t.tagline}
        </motion.p>

        {/* Divider line */}
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent mb-8" />

        {/* Description intro */}
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 0.75, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-xs text-gray-300 font-sans tracking-wide leading-relaxed mb-10 max-w-sm"
        >
          {t.welcomeSub}
        </motion.p>

        {/* Action Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={onEnter}
          className="group relative flex items-center justify-center gap-3 px-8 py-4 overflow-hidden rounded-full font-medium tracking-wider text-sm transition-all bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black shadow-[0_4px_20px_rgba(212,175,55,0.3)] hover:shadow-[0_4px_30px_rgba(212,175,55,0.55)] cursor-pointer"
        >
          <span>{t.enter}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </motion.button>
      </motion.div>

      {/* Elegant Footer credits */}
      <div className="absolute bottom-6 z-10 text-[10px] tracking-widest text-[#D4AF37]/50 uppercase font-mono">
        © 2026 Ceyvana Estates • Pure Single-Origin Ceylon
      </div>
    </div>
  );
}
