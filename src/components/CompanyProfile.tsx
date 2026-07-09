/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Eye, ShieldCheck, Heart, Award, Globe, History, Sparkles } from 'lucide-react';
import { CompanyDetails, Certification, AppSettings } from '../types';
import { COMPANY_DETAILS as SEED_COMPANY_DETAILS, CERTIFICATIONS as SEED_CERTIFICATIONS } from '../data/defaultProducts';

interface CompanyProfileProps {
  settings: AppSettings;
}

export default function CompanyProfile({ settings }: CompanyProfileProps) {
  const details = SEED_COMPANY_DETAILS;
  const certs = SEED_CERTIFICATIONS;

  const valueIcons = [
    <Award className="w-6 h-6 text-[#D4AF37]" />,
    <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />,
    <Heart className="w-6 h-6 text-[#D4AF37]" />,
    <Sparkles className="w-6 h-6 text-[#D4AF37]" />
  ];

  return (
    <div className="min-h-screen py-16 bg-transparent">
      
      {/* 1. Header Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4AF37] block mb-3">
          Our Heritage
        </span>
        <h1 className={`text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-6 ${
          settings.theme === 'dark' ? 'text-white' : 'text-gray-950'
        }`}>
          The Spirit of Ceyvana Spices
        </h1>
        <div className="w-24 h-[2px] bg-[#D4AF37] mx-auto mb-8" />
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-gray-400 leading-relaxed">
          Tracing back to the misty valleys of ancient Sri Lanka, Ceyvana is a sovereign testament to ancestral agricultural dignity and uncompromised culinary purity.
        </p>
      </div>

      {/* 2. Mission & Vision Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className={`p-8 rounded-2xl border flex flex-col justify-between shadow-xl transition-all duration-300 ${
            settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
          }`}>
            <div>
              <div className="p-3 bg-[#D4AF37]/15 rounded-xl w-fit mb-6 text-[#D4AF37]">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-bold tracking-wide mb-4">Our Vision</h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                {details.vision}
              </p>
            </div>
            <div className="h-1 bg-gradient-to-r from-[#D4AF37] to-transparent w-full mt-8 rounded-full" />
          </div>

          <div className={`p-8 rounded-2xl border flex flex-col justify-between shadow-xl transition-all duration-300 ${
            settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
          }`}>
            <div>
              <div className="p-3 bg-[#D4AF37]/15 rounded-xl w-fit mb-6 text-[#D4AF37]">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-bold tracking-wide mb-4">Our Mission</h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                {details.mission}
              </p>
            </div>
            <div className="h-1 bg-gradient-to-r from-[#D4AF37] to-transparent w-full mt-8 rounded-full" />
          </div>

        </div>
      </div>

      {/* 3. Detailed History Essay */}
      <div className={`py-20 border-y transition-all duration-300 ${
        settings.theme === 'dark' ? 'bg-glass/20 border-white/5' : 'bg-glass-light/50 border-white/40 shadow-sm'
      }`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <History className="w-8 h-8 text-[#D4AF37] mx-auto mb-6" />
          <h2 className="font-serif text-3xl font-bold tracking-tight mb-6">Our Deep Rooted History</h2>
          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed text-left whitespace-pre-line">
            {details.history}
          </p>
          <div className={`mt-12 p-8 rounded-xl border border-dashed text-left ${
            settings.theme === 'dark' ? 'border-[#D4AF37]/35 bg-[#1B4332]/10' : 'border-[#AA7C11]/35 bg-[#AA7C11]/5'
          }`}>
            <h4 className="font-serif text-lg font-bold text-[#D4AF37] mb-2">Our Quality Commitment</h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              {details.qualityCommitment}
            </p>
          </div>
        </div>
      </div>

      {/* 4. Core Values Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4AF37] block mb-3">
            Guiding Principles
          </span>
          <h2 className="text-3xl font-serif font-bold tracking-tight">Our Core Values</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {details.coreValues.map((val, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border text-center flex flex-col items-center transition-all duration-300 shadow-lg hover:-translate-y-1 ${
                settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
              }`}
            >
              <div className="p-3 bg-[#1B4332]/20 rounded-full mb-5">
                {valueIcons[idx] || <Award className="w-6 h-6 text-[#D4AF37]" />}
              </div>
              <h4 className="font-serif text-base font-bold tracking-tight mb-2">
                {val.title}
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Chronological Timeline */}
      <div className={`py-20 border-y transition-all duration-300 ${
        settings.theme === 'dark' ? 'bg-glass/10 border-white/5' : 'bg-glass-light/30 border-white/40 shadow-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4AF37] block mb-3">
              Journey
            </span>
            <h2 className="text-3xl font-serif font-bold tracking-tight">Milestones Timeline</h2>
          </div>

          <div className="relative border-l border-[#D4AF37]/30 max-w-3xl mx-auto pl-8 space-y-12">
            {details.timeline.map((item, idx) => (
              <div key={idx} className="relative">
                <span className={`absolute -left-[41px] top-1.5 w-6 h-6 rounded-full border-2 border-[#D4AF37] flex items-center justify-center text-[10px] text-[#D4AF37] font-bold ${
                  settings.theme === 'dark' ? 'bg-[#04100C]' : 'bg-white'
                }`}>
                  •
                </span>
                <span className="text-sm font-mono font-bold text-[#D4AF37] block mb-1">
                  {item.year}
                </span>
                <h4 className={`text-lg font-serif font-bold tracking-tight mb-2 ${
                  settings.theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  {item.title}
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6. Premium Photo Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4AF37] block mb-3">
            In Action
          </span>
          <h2 className="text-3xl font-serif font-bold tracking-tight">Estate & Harvest Gallery</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {details.gallery.map((g, idx) => (
            <div key={idx} className="group relative h-[300px] overflow-hidden rounded-2xl border border-[#1B4332]/10 cursor-pointer">
              <img
                src={g.url}
                alt={g.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.7] group-hover:brightness-[0.4]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-x-5 bottom-5 text-white transform translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <h5 className="font-serif text-lg font-semibold tracking-tight">{g.title}</h5>
                <p className="text-[10px] text-[#D4AF37] uppercase font-mono tracking-widest mt-1">Ceyvana Private Estate</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
