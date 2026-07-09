/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, SlidersHorizontal, ArrowUpDown, ChevronRight, X, AlertCircle } from 'lucide-react';
import { Product, Category, AppSettings, AppView } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface ProductListProps {
  products: Product[];
  categories: Category[];
  settings: AppSettings;
  setView: (view: AppView) => void;
  setSelectedProductId: (id: string) => void;
  selectedCategory: string;
  setSelectedCategory: (catId: string) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

export default function ProductList({
  products,
  categories,
  settings,
  setView,
  setSelectedProductId,
  selectedCategory,
  setSelectedCategory,
  favorites,
  toggleFavorite,
}: ProductListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name-asc'>('featured');
  const [showFilters, setShowFilters] = useState(false);

  const t = TRANSLATIONS[settings.language];

  // Filter and Search logic combined
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategory && selectedCategory !== 'all' && p.category !== selectedCategory) {
          return false;
        }
        // Search query filter
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          return (
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.origin.toLowerCase().includes(query) ||
            p.sku.toLowerCase().includes(query)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
        // default 'featured': featured first, then standard
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return 0;
      });
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setView('details');
  };

  return (
    <div className="min-h-screen py-12 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="mb-10 text-center md:text-left">
          <span className="text-[10px] uppercase font-mono font-bold tracking-[0.25em] text-[#D4AF37] block mb-2">
            Catalog
          </span>
          <h1 className={`text-3xl font-serif font-bold tracking-tight ${
            settings.theme === 'dark' ? 'text-white' : 'text-gray-950'
          }`}>
            Ceyvana Master Spice Collection
          </h1>
          <p className="text-xs text-gray-400 mt-1 max-w-xl">
            A comprehensive listing of single-estate, unblended luxury crops and bespoke aromatic blends.
          </p>
        </div>

        {/* Filters and Controls Bar */}
        <div className={`p-4 rounded-xl shadow-2xl flex flex-col md:flex-row gap-4 items-center justify-between transition-all duration-300 ${
          settings.theme === 'dark' ? 'bg-glass text-white' : 'bg-glass-light text-gray-800 border-white/40'
        }`}>
          {/* Search form */}
          <div className="relative w-full md:max-w-sm">
            <input
              type="text"
              placeholder="Search spices, origin, grade..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full py-2.5 pl-10 pr-4 rounded-lg border text-xs focus:outline-none focus:ring-1 transition-all ${
                settings.theme === 'dark'
                  ? 'bg-white/5 border-white/10 text-white focus:border-[#D4AF37] focus:ring-[#D4AF37] focus:bg-white/10'
                  : 'bg-white/60 border-white/45 focus:border-[#AA7C11] focus:ring-[#AA7C11] focus:bg-white/90'
              }`}
            />
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Filter Controls */}
          <div className="flex w-full md:w-auto items-center justify-end gap-3 flex-wrap">
            
            {/* Sorting Dropdown */}
            <div className={`flex items-center gap-1.5 border px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer select-none transition-colors ${
              settings.theme === 'dark' ? 'border-white/10 text-white' : 'border-white/40 text-gray-700 bg-white/45'
            }`}>
              <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-xs font-semibold focus:outline-none border-none pr-2 cursor-pointer"
              >
                <option value="featured" className="bg-[#081c15] text-white">Sort: Featured First</option>
                <option value="price-asc" className="bg-[#081c15] text-white">Sort: Price Low to High</option>
                <option value="price-desc" className="bg-[#081c15] text-white">Sort: Price High to Low</option>
                <option value="name-asc" className="bg-[#081c15] text-white">Sort: Name A-Z</option>
              </select>
            </div>

            {/* Category Filter Chips Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-3 py-2 border rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                showFilters
                  ? 'bg-[#1B4332]/40 text-[#D4AF37] border-[#D4AF37]/50'
                  : settings.theme === 'dark'
                    ? 'border-white/10 text-gray-300 hover:text-[#D4AF37]'
                    : 'border-white/40 text-gray-600 hover:text-[#D4AF37] bg-white/45'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filter Categories</span>
            </button>

          </div>
        </div>

        {/* Category Selection Carousel (if filters open) */}
        <AnimatePresence>
          {(showFilters || selectedCategory !== 'all') && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-8"
            >
              <div className="flex flex-wrap gap-2.5 pb-4">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-[#D4AF37] border-transparent text-black shadow-md'
                      : settings.theme === 'dark'
                        ? 'border-white/10 text-gray-400 hover:border-[#D4AF37]/50 bg-white/5'
                        : 'border-white/40 text-gray-500 hover:border-[#D4AF37]/50 bg-white/45 shadow-sm'
                  }`}
                >
                  All Vault
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-[#D4AF37] border-transparent text-black shadow-md'
                        : settings.theme === 'dark'
                          ? 'border-white/10 text-gray-400 hover:border-[#D4AF37]/50 bg-white/5'
                          : 'border-white/40 text-gray-500 hover:border-[#D4AF37]/50 bg-white/45 shadow-sm'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((p) => {
              const isFav = favorites.includes(p.id);
              return (
                <motion.div
                  key={p.id}
                  layout
                  whileHover={{ y: -5 }}
                  onClick={() => handleProductClick(p.id)}
                  className={`rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between group cursor-pointer shadow-xl ${
                    settings.theme === 'dark'
                      ? 'bg-glass border border-white/5 hover:border-[#D4AF37]/40'
                      : 'bg-glass-light border border-white/40 hover:shadow-2xl'
                  }`}
                >
                  {/* Photo area */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-900">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Floating pill tags */}
                    <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                      {p.isFeatured && (
                        <span className="bg-[#D4AF37] text-black text-[9px] uppercase font-bold tracking-widest py-0.5 px-2.5 rounded-full border border-white/20">
                          Featured
                        </span>
                      )}
                      {p.specifications['Grade'] && (
                        <span className="bg-black/75 text-white text-[9px] uppercase font-bold tracking-widest py-0.5 px-2.5 rounded-full border border-white/10">
                          {p.specifications['Grade']}
                        </span>
                      )}
                    </div>

                    {/* Favorite shortcut */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(p.id);
                      }}
                      className={`absolute top-4 right-4 p-2 rounded-full border backdrop-blur-md transition-all cursor-pointer ${
                        isFav
                          ? 'bg-red-500 border-transparent text-white scale-110'
                          : 'bg-black/60 border-white/20 text-white hover:bg-black/80'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Body description content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] tracking-widest font-mono text-[#D4AF37] uppercase block mb-1.5">
                        {p.origin.split(',')[0]}
                      </span>
                      <h3 className={`text-base font-serif font-bold tracking-tight mb-2 transition-colors ${
                        settings.theme === 'dark' ? 'text-white group-hover:text-[#D4AF37]' : 'text-gray-950 group-hover:text-[#AA7C11]'
                      }`}>
                        {p.name}
                      </h3>
                      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-4">
                        {p.description}
                      </p>
                    </div>

                    <div className={`flex justify-between items-center pt-4 border-t mt-2 ${
                      settings.theme === 'dark' ? 'border-white/10' : 'border-gray-200'
                    }`}>
                      <div>
                        <span className="text-[9px] text-gray-400 uppercase tracking-widest font-mono block">
                          SKU: {p.sku}
                        </span>
                        <span className="text-base font-serif font-bold text-[#D4AF37]">
                          ${p.price.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-[10px] tracking-wider font-bold text-[#D4AF37] uppercase group-hover:text-white transition-all">
                        <span>Detail Card</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-24 rounded-2xl border border-dashed border-gray-300 max-w-md mx-auto">
            <AlertCircle className="w-10 h-10 text-gray-400 mx-auto mb-4 animate-bounce" />
            <h3 className="font-serif text-lg font-semibold text-gray-400">No Spices Found</h3>
            <p className="text-xs text-gray-400 mt-1 px-8">
              We couldn't find any spices matching your current query. Try resetting your filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-6 px-5 py-2.5 bg-[#D4AF37] text-black text-xs font-bold uppercase rounded-lg hover:bg-white transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
