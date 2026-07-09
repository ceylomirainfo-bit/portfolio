/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Search, Sparkles, Award, Globe, ShieldCheck, Heart, ShoppingBag, HeartHandshake } from 'lucide-react';
import { Product, Category, AppSettings, AppView } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface HomeDashboardProps {
  products: Product[];
  categories: Category[];
  settings: AppSettings;
  setView: (view: AppView) => void;
  setSelectedProductId: (id: string) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

export default function HomeDashboard({
  products,
  categories,
  settings,
  setView,
  setSelectedProductId,
  favorites,
  toggleFavorite,
}: HomeDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const t = TRANSLATIONS[settings.language];

  // Active hero slides
  const slides = [
    {
      title: 'The Golden Standard of Pure Ceylon Spices',
      subtitle: 'traceable. unblended. high-potency.',
      description: 'Hand-picked from protected high-altitude gardens and preserved in shadow dryhouses to seal active botanical essential oils.',
      bg: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=1200',
      action: 'categories' as AppView,
    },
    {
      title: 'Crafted for Connoisseurs & Michelin Kitchens',
      subtitle: 'alba cinnamon & knuckles cardamom',
      description: 'Double the volatile oils of standard bulk commodities. Exquisite flavor notes certified organic for sovereign health.',
      bg: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=1200',
      action: 'products' as AppView,
    },
    {
      title: 'Meet Your Custom AI Spice Sommelier',
      subtitle: 'culinary art powered by intelligence',
      description: 'Transform your daily ingredients into spectacular, spice-scented recipes designed by our virtual master chef.',
      bg: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&q=80&w=1200',
      action: 'sommelier' as AppView,
    }
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  const featured = products.filter((p) => p.isFeatured).slice(0, 3);

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setView('details');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setView('products');
    }
  };

  return (
    <div className="min-h-screen bg-transparent">
      
      {/* 1. Hero Luxury Slider */}
      <div className="relative h-[550px] overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src={slides[activeSlide].bg}
            alt="Estate"
            className="w-full h-full object-cover object-center transition-all duration-1000 scale-105 filter brightness-[0.3]"
          />
          <div className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${
            settings.theme === 'dark' ? 'from-[#062c1a]/95' : 'from-[#f2f6f3]/95'
          }`} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full">
          <div className="max-w-2xl">
            {/* Slide indicators */}
            <div className="flex gap-2.5 mb-6">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`w-10 h-1 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx ? 'bg-[#D4AF37]' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>

            <motion.p
              key={`sub-${activeSlide}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs tracking-[0.2em] font-sans font-bold text-[#D4AF37] uppercase mb-3"
            >
              {slides[activeSlide].subtitle}
            </motion.p>

            <motion.h2
              key={`title-${activeSlide}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl font-serif font-medium tracking-tight mb-5 leading-[1.15]"
            >
              {slides[activeSlide].title}
            </motion.h2>

            <motion.p
              key={`desc-${activeSlide}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xs sm:text-sm text-gray-300 font-sans leading-relaxed mb-8 max-w-lg"
            >
              {slides[activeSlide].description}
            </motion.p>

            <motion.button
              key={`btn-${activeSlide}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setView(slides[activeSlide].action)}
              className="flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all bg-[#D4AF37] hover:bg-[#C59B27] text-black shadow-lg cursor-pointer"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* 2. Interactive Global Search and Quick Tour */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className={`p-6 sm:p-8 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-6 items-center justify-between transition-all duration-300 ${
          settings.theme === 'dark' 
            ? 'bg-glass text-white' 
            : 'bg-glass-light text-gray-800 border-white/40'
        }`}>
          <div className="max-w-md w-full">
            <h3 className="font-serif text-lg font-semibold tracking-wide text-[#D4AF37]">
              {t.searchPlaceholder}
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              Trace any batch code or explore single-estate products in our library.
            </p>
          </div>
          
          <form onSubmit={handleSearchSubmit} className="flex w-full md:max-w-md items-center relative">
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full py-3.5 pl-5 pr-12 rounded-full border text-xs focus:outline-none transition-all ${
                settings.theme === 'dark'
                  ? 'bg-white/5 border-white/10 text-white focus:border-[#D4AF37] focus:bg-white/10'
                  : 'bg-white/65 border-white/45 focus:border-[#AA7C11] focus:bg-white/90'
              }`}
            />
            <button
              type="submit"
              className="absolute right-2 p-2.5 rounded-full bg-[#D4AF37] text-black hover:bg-[#C59B27] transition-all cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* 3. Featured Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4AF37] block mb-3">
            {t.featured}
          </span>
          <h2 className={`text-3xl font-serif font-bold tracking-tight mb-4 ${
            settings.theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            {t.featuredTitle}
          </h2>
          <p className="text-xs text-gray-400 leading-relaxed">
            {t.featuredSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((p) => {
            const isFav = favorites.includes(p.id);
            return (
              <motion.div
                key={p.id}
                whileHover={{ y: -6 }}
                className={`rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between group shadow-xl ${
                  settings.theme === 'dark'
                    ? 'bg-glass border border-white/5 hover:border-[#D4AF37]/40'
                    : 'bg-glass-light border border-white/50 hover:shadow-2xl'
                }`}
              >
                {/* Image block */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-black/75 text-[#D4AF37] text-[10px] uppercase font-bold tracking-widest py-1 px-3 rounded-full border border-[#D4AF37]/30">
                      Featured
                    </span>
                  </div>
                  
                  {/* Favorite button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(p.id);
                    }}
                    className={`absolute top-4 right-4 p-2 rounded-full border backdrop-blur-md transition-all cursor-pointer ${
                      isFav
                        ? 'bg-red-500/95 border-transparent text-white'
                        : 'bg-black/60 border-white/20 text-white hover:bg-black/80'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Content Block */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] tracking-widest font-mono text-[#D4AF37] uppercase block mb-2">
                      {p.origin.split(',')[0]}
                    </span>
                    <h3 className={`text-lg font-serif font-bold tracking-tight mb-3 transition-colors ${
                      settings.theme === 'dark' ? 'text-white group-hover:text-[#D4AF37]' : 'text-gray-900 group-hover:text-[#AA7C11]'
                    }`}>
                      {p.name}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-5">
                      {p.description}
                    </p>
                  </div>

                  <div className={`flex justify-between items-center pt-4 border-t ${
                    settings.theme === 'dark' ? 'border-white/10' : 'border-gray-200'
                  }`}>
                    <div>
                      <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-mono">
                        {p.weight.split(',')[0]} Pack
                      </span>
                      <span className="text-lg font-serif font-bold text-[#D4AF37]">
                        ${p.price.toFixed(2)}
                      </span>
                    </div>
                    
                    <button
                      onClick={() => handleProductClick(p.id)}
                      className="p-3.5 rounded-full bg-[#1B4332]/20 hover:bg-[#D4AF37] hover:text-black text-[#D4AF37] border border-[#D4AF37]/35 hover:border-transparent transition-all cursor-pointer flex items-center justify-center"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 4. Luxury Category Quick Tiles */}
      <div className={`py-20 border-y ${
        settings.theme === 'dark' ? 'bg-black/10 border-[#1B4332]/10' : 'bg-white/20 border-white/20'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4AF37] block mb-3">
                Collections
              </span>
              <h2 className={`text-2xl sm:text-3xl font-serif font-bold tracking-tight ${
                settings.theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                Explore Our Vault
              </h2>
            </div>
            <button
              onClick={() => setView('categories')}
              className="mt-4 md:mt-0 text-xs font-bold uppercase tracking-widest text-[#D4AF37] hover:text-[#AA7C11] flex items-center gap-1.5 cursor-pointer"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => setView('categories')}
                className={`relative h-[250px] rounded-2xl overflow-hidden shadow-lg group cursor-pointer border ${
                  settings.theme === 'dark' ? 'border-white/10' : 'border-white/40'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.4] group-hover:brightness-[0.3]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                
                <div className="absolute inset-x-5 bottom-5 text-white flex flex-col">
                  <h4 className="font-serif text-lg font-bold tracking-tight group-hover:text-[#D4AF37] transition-all">
                    {cat.name}
                  </h4>
                  <p className="text-[10px] text-gray-300 font-sans mt-2 line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-300">
                    {cat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Company Story Teaser */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-[#D4AF37]/50" />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-[#D4AF37]/50" />
            <img
              src="https://images.unsplash.com/photo-1514733670139-4d87a19bc157?auto=format&fit=crop&q=80&w=600"
              alt="Estates"
              className="w-full h-[400px] object-cover rounded-xl"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4AF37] block mb-3">
              Generational Heritage
            </span>
            <h2 className={`text-3xl font-serif font-bold tracking-tight mb-5 ${
              settings.theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              Ceyvana Estates & Family Collective
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
              Our roots go deep into Sri Lanka’s misty high-altitude hills. Recognizing that standard global traders mix and dilute pure Ceylon Spices, we founded a dedicated collective of single estate growers to process, sort, and roll the purest quills on earth. We believe in ethical fairtrade wages, bio-diverse farming, and 100% chemical-free soils.
            </p>
            <div className="flex gap-6 mb-8">
              <div className="flex items-start gap-2.5">
                <div className={`p-2.5 rounded-lg text-[#D4AF37] ${
                  settings.theme === 'dark' ? 'bg-white/5 border border-white/5' : 'bg-white/60 border border-white/40 shadow-sm'
                }`}>
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h5 className={`text-xs font-bold tracking-wide ${settings.theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                    Single Estate Source
                  </h5>
                  <p className="text-[10px] text-gray-400 mt-0.5">Unmixed traceable fields.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className={`p-2.5 rounded-lg text-[#D4AF37] ${
                  settings.theme === 'dark' ? 'bg-white/5 border border-white/5' : 'bg-white/60 border border-white/40 shadow-sm'
                }`}>
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h5 className={`text-xs font-bold tracking-wide ${settings.theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                    Fairtrade Wages
                  </h5>
                  <p className="text-[10px] text-gray-400 mt-0.5">A respected craft guild.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setView('company')}
              className="w-fit flex items-center gap-2.5 text-xs font-bold tracking-widest uppercase text-[#D4AF37] hover:text-[#AA7C11] cursor-pointer"
            >
              <span>Explore Our History</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 6. Certifications Banner */}
      <div className={`py-12 border-t backdrop-blur-sm ${
        settings.theme === 'dark' ? 'bg-black/15 border-white/5' : 'bg-white/45 border-white/20'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-mono block mb-6">
            Worldwide Organic & Quality Compliance
          </span>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-80 hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-2 text-gray-400 text-xs tracking-wider uppercase font-bold">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
              <span>USDA Organic</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-xs tracking-wider uppercase font-bold">
              <Award className="w-5 h-5 text-[#D4AF37]" />
              <span>EU Bio-Organic</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-xs tracking-wider uppercase font-bold">
              <Globe className="w-5 h-5 text-[#D4AF37]" />
              <span>SGS ISO 22000</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-xs tracking-wider uppercase font-bold">
              <HeartHandshake className="w-5 h-5 text-[#D4AF37]" />
              <span>Fairtrade Cert</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
