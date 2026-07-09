/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Category, AppSettings, AppView } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface ProductCategoriesProps {
  categories: Category[];
  settings: AppSettings;
  setView: (view: AppView) => void;
  setSelectedCategory: (catId: string) => void;
}

export default function ProductCategories({
  categories,
  settings,
  setView,
  setSelectedCategory,
}: ProductCategoriesProps) {
  const t = TRANSLATIONS[settings.language];

  const handleCategoryClick = (catId: string) => {
    setSelectedCategory(catId);
    setView('products');
  };

  return (
    <div className="min-h-screen py-16 bg-transparent">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4AF37] block mb-3">
          Our Collections
        </span>
        <h1 className={`text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4 ${
          settings.theme === 'dark' ? 'text-white' : 'text-gray-950'
        }`}>
          Gourmet Spice Categories
        </h1>
        <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto mb-6" />
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-gray-400 leading-relaxed">
          Select an artisanal classification to explore individual single-estate crops, premium toasted blends, dried organic herbs, or limited-edition wooden humidor gift boxes.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              onClick={() => handleCategoryClick(cat.id)}
              className={`rounded-2xl overflow-hidden cursor-pointer relative group flex flex-col justify-between h-[340px] shadow-xl transition-all duration-300 ${
                settings.theme === 'dark'
                  ? 'bg-glass border border-white/5 hover:border-[#D4AF37]/40'
                  : 'bg-glass-light border border-white/40 hover:shadow-2xl'
              }`}
            >
              {/* Image with subtle fade */}
              <div className="absolute inset-0 z-0">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.4] group-hover:brightness-[0.25]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              </div>

              {/* Decorative category badge */}
              <div className="relative z-10 p-6 self-start">
                <span className="p-2 rounded-lg bg-[#D4AF37]/20 backdrop-blur-md border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-serif inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Harvest Category</span>
                </span>
              </div>

              {/* Text specifications */}
              <div className="relative z-10 p-8 text-white flex flex-col">
                <h3 className="font-serif text-2xl font-bold tracking-wide group-hover:text-[#D4AF37] transition-all">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-300 font-sans mt-3 line-clamp-3 leading-relaxed">
                  {cat.description}
                </p>
                
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#D4AF37] mt-6 group-hover:text-white transition-all">
                  <span>Browse Vault</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
