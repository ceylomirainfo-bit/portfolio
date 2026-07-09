/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Soup, Utensils, GlassWater, Landmark, Timer, ChefHat, CheckCircle, Flame, ShieldAlert } from 'lucide-react';
import { Product, AppSettings } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface AISpiceSommelierProps {
  products: Product[];
  settings: AppSettings;
}

interface GeneratedRecipe {
  recipeName: string;
  aromaNotes: string;
  cookingTime: string;
  pairings: string[];
  steps: string[];
  tips: string;
}

export default function AISpiceSommelier({ products, settings }: AISpiceSommelierProps) {
  const t = TRANSLATIONS[settings.language];

  // User selections
  const [selectedSpice, setSelectedSpice] = useState(products[0]?.name || 'Ceyvana Alba Ceylon Cinnamon');
  const [customIngredient, setCustomIngredient] = useState('Organic Dark Chocolate');
  const [atmosphere, setAtmosphere] = useState('Royal Kandyan Banquet');

  // Interactive statuses
  const [loading, setLoading] = useState(false);
  const [loadingTextIdx, setLoadingTextIdx] = useState(0);
  const [recipe, setRecipe] = useState<GeneratedRecipe | null>(null);
  const [sensoryMode, setSensoryMode] = useState(false); // Indicates fallback simulation

  const loadingMessages = [
    'Summoning ancestral culinary algorithms...',
    'Toasting spice pods cryogenically...',
    'Blending aromatic volatile oils...',
    'Calibrating heat and seasoning dynamics...',
    'Matching flavor profiles against Sri Lankan tea grades...'
  ];

  const handleSummon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSpice || !customIngredient) return;

    setLoading(true);
    setRecipe(null);
    setSensoryMode(false);

    // Dynamic rotation of loading messages
    let msgInterval = setInterval(() => {
      setLoadingTextIdx((prev) => (prev + 1) % loadingMessages.length);
    }, 2000);

    try {
      const response = await fetch('/api/sommelier/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          spiceName: selectedSpice,
          ingredient: customIngredient,
          atmosphere,
          language: settings.language,
        }),
      });

      if (!response.ok) {
        throw new Error('API server returned error state.');
      }

      const data = await response.json();
      if (data.recipe) {
        setRecipe(data.recipe);
      } else {
        throw new Error('No recipe payload returned.');
      }
    } catch (err) {
      console.warn('Gemini API unreachable or missing. Initiating Ceyvana Sensory Local Backstop...');
      setSensoryMode(true);
      
      // Local premium recipe synthesis fallback
      setTimeout(() => {
        const fallbackRecipe: GeneratedRecipe = {
          recipeName: `Imperial ${customIngredient} infused with ${selectedSpice.replace('Ceyvana ', '')}`,
          aromaNotes: `An exquisite, rich, warm, complex scent profiles. Designed specifically to complement a ${atmosphere} vibe.`,
          cookingTime: '35 Minutes',
          pairings: [
            'Premium Golden Pekoe Ceylon Tea (Kandy Valley)',
            'Peated single-malt whiskey or aged dark rum',
            'Toasted sourdough crisps with natural sea salt'
          ],
          steps: [
            `Gently dry-roast your portion of ${selectedSpice} in a heavy-bottomed pan until aromatic release is detected.`,
            `Combine with your raw ${customIngredient} base, applying precise low heat to avoid scorching volatile oils.`,
            `Steep with traditional Ceylon aromatics for twelve minutes, filtering through clean organic muslin cloth.`,
            `Rest for five minutes in a warm environment before pouring into royal display vessels.`
          ],
          tips: 'Use cryogenic glass or pre-warmed porcelain to lock in the volatile essential oils.'
        };
        setRecipe(fallbackRecipe);
      }, 3000);
    } finally {
      clearInterval(msgInterval);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-16 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4AF37] block mb-3 font-mono">
            {t.sommelier}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            AI Spice Sommelier
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
            Harness Ceyvana's deep learning spice sommelier client to compose bespoke, luxury culinary matches, flavor notes, and recipe guides on-demand.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form settings column */}
          <div className="lg:col-span-5">
            <div className={`p-8 rounded-3xl shadow-2xl text-left transition-all duration-300 ${
              settings.theme === 'dark' ? 'bg-glass' : 'bg-glass-light border-white/40'
            }`}>
              
              <div className="flex gap-2 items-center text-[#D4AF37] mb-6">
                <ChefHat className="w-5 h-5" />
                <h3 className="font-serif text-lg font-bold">Flavor Parameters</h3>
              </div>

              <form onSubmit={handleSummon} className="space-y-6">
                
                {/* Spice Selector */}
                <div>
                  <label className="text-[10px] uppercase font-mono text-gray-400 block mb-2 font-bold">
                    Select Base Spice
                  </label>
                  <select
                    value={selectedSpice}
                    onChange={(e) => setSelectedSpice(e.target.value)}
                    className={`w-full p-3.5 rounded-xl border text-xs focus:outline-none cursor-pointer transition-all ${
                      settings.theme === 'dark'
                        ? 'bg-white/5 border-white/10 text-white focus:border-[#D4AF37] focus:bg-white/10'
                        : 'bg-white/60 border-white/45 text-gray-800 focus:border-[#AA7C11] focus:bg-white/90 shadow-sm'
                    }`}
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.name} className="bg-[#081c15] text-white">
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Raw Ingredient Matcher */}
                <div>
                  <label className="text-[10px] uppercase font-mono text-gray-400 block mb-2 font-bold">
                    Raw Ingredient / Dish to Match
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rack of lamb, Sea scallop, Matcha soufflé..."
                    value={customIngredient}
                    onChange={(e) => setCustomIngredient(e.target.value)}
                    className={`w-full p-3.5 rounded-xl border text-xs focus:outline-none transition-all ${
                      settings.theme === 'dark'
                        ? 'bg-white/5 border-white/10 text-white focus:border-[#D4AF37] focus:bg-white/10'
                        : 'bg-white/60 border-white/45 text-gray-800 focus:border-[#AA7C11] focus:bg-white/90 shadow-sm'
                    }`}
                  />
                  <span className="text-[9px] text-gray-400 mt-1.5 block">
                    Type any ingredient and the AI will analyze cellular culinary affinities.
                  </span>
                </div>

                {/* Vibe selection */}
                <div>
                  <label className="text-[10px] uppercase font-mono text-gray-400 block mb-2 font-bold">
                    Dining Atmosphere (Vibe)
                  </label>
                  <select
                    value={atmosphere}
                    onChange={(e) => setAtmosphere(e.target.value)}
                    className={`w-full p-3.5 rounded-xl border text-xs focus:outline-none cursor-pointer transition-all ${
                      settings.theme === 'dark'
                        ? 'bg-white/5 border-white/10 text-white focus:border-[#D4AF37] focus:bg-white/10'
                        : 'bg-white/60 border-white/45 text-gray-800 focus:border-[#AA7C11] focus:bg-white/90 shadow-sm'
                    }`}
                  >
                    <option value="Royal Kandyan Banquet" className="bg-[#081c15]">Royal Kandyan Banquet</option>
                    <option value="Atmospheric Candlelit Solo Dining" className="bg-[#081c15]">Atmospheric Candlelit Solo Dining</option>
                    <option value="Misty Tea Estate Verandah Breakfast" className="bg-[#081c15]">Misty Tea Estate Verandah Breakfast</option>
                    <option value="Avant-Garde Molecular Gastronomy" className="bg-[#081c15]">Avant-Garde Molecular Gastronomy</option>
                  </select>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] disabled:opacity-40 text-black text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Summon Sommelier Recipe</span>
                </button>

              </form>

            </div>
          </div>

          {/* Recipe result column */}
          <div className="lg:col-span-7">
            
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`p-12 rounded-3xl shadow-2xl text-center flex flex-col items-center justify-center min-h-[450px] transition-all duration-300 ${
                    settings.theme === 'dark' ? 'bg-glass border-white/5 text-white' : 'bg-glass-light border-white/45 text-gray-800'
                  }`}
                >
                  {/* Luxury Loading Animation */}
                  <div className="relative w-16 h-16 mb-8">
                    <div className="absolute inset-0 rounded-full border-4 border-[#1B4332]/10" />
                    <div className="absolute inset-0 rounded-full border-4 border-t-[#D4AF37] animate-spin" />
                    <Flame className="w-6 h-6 text-[#D4AF37] absolute inset-0 m-auto animate-pulse" />
                  </div>
                  
                  <h4 className="font-serif text-lg font-bold text-white mb-2">Analyzing Sensory Interlocking</h4>
                  <p className="text-xs text-[#D4AF37] font-mono animate-pulse">{loadingMessages[loadingTextIdx]}</p>
                </motion.div>
              )}

              {recipe && !loading && (
                <motion.div
                  key="recipe"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className={`p-8 sm:p-12 rounded-3xl shadow-2xl text-left transition-all duration-300 ${
                    settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
                  }`}
                >
                  {/* Fallback sensory alert */}
                  {sensoryMode && (
                    <div className="mb-6 p-3 bg-amber-950/40 border border-amber-900/40 rounded-xl flex items-start gap-2.5 text-xs text-amber-300">
                      <ShieldAlert className="w-4 h-4 flex-shrink-0 text-amber-400 mt-0.5" />
                      <div>
                        <strong>Local Sensory Simulation Backstop:</strong> Offline mode is currently managing flavor pairing maps. Enjoy this artisanal composition!
                      </div>
                    </div>
                  )}

                  {/* Recipe Header */}
                  <div className="border-b border-[#1B4332]/25 pb-6 mb-6 flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div>
                      <span className="p-1.5 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/30 text-[#D4AF37] text-[9px] font-mono tracking-widest uppercase font-bold mb-3 inline-block">
                        Sommelier Composition
                      </span>
                      <h2 className={`font-serif text-2xl sm:text-3xl font-bold tracking-tight ${
                        settings.theme === 'dark' ? 'text-white' : 'text-gray-950'
                      }`}>
                        {recipe.recipeName}
                      </h2>
                    </div>
                    
                    <div className="flex gap-1.5 items-center bg-[#1B4332]/20 border border-[#1B4332]/30 text-[#D4AF37] text-xs font-mono font-bold px-3 py-1.5 rounded-full">
                      <Timer className="w-3.5 h-3.5" />
                      <span>{recipe.cookingTime}</span>
                    </div>
                  </div>

                  {/* Aroma Profile Notes */}
                  <div className="mb-8">
                    <h4 className="text-[10px] uppercase font-mono text-gray-400 tracking-wider mb-2 font-bold flex items-center gap-1.5">
                      <Soup className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Volatile Aroma Profile</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-300 italic leading-relaxed pl-4 border-l-2 border-[#D4AF37]">
                      "{recipe.aromaNotes}"
                    </p>
                  </div>

                  {/* Cooking Instructions */}
                  <div className="mb-8">
                    <h4 className="text-[10px] uppercase font-mono text-gray-400 tracking-wider mb-4 font-bold flex items-center gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Step-by-Step Culinary Steps</span>
                    </h4>
                    <ol className="space-y-4">
                      {recipe.steps.map((step, idx) => (
                        <li key={idx} className="flex gap-3 text-xs text-gray-300 items-start">
                          <span className="w-5 h-5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Pairings Suggestions */}
                  <div className="mb-8 p-5 bg-[#1B4332]/10 border border-[#1B4332]/20 rounded-2xl">
                    <h4 className="text-[10px] uppercase font-mono text-[#D4AF37] tracking-wider mb-3 font-bold flex items-center gap-1.5">
                      <GlassWater className="w-3.5 h-3.5" />
                      <span>Elite Beverage & Cigar Pairings</span>
                    </h4>
                    <ul className="space-y-2.5 text-xs">
                      {recipe.pairings.map((pair, idx) => (
                        <li key={idx} className="flex gap-2 items-center text-gray-300">
                          <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>{pair}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Sommelier Tip */}
                  <div className="text-[10px] font-mono text-gray-400 mt-6 pt-6 border-t border-gray-200/10 uppercase flex justify-between items-center">
                    <span>Authorized by Ceyvana Gastronomy Lab</span>
                    <span className="text-[#D4AF37]">Enjoy Responsibly</span>
                  </div>

                </motion.div>
              )}

              {!recipe && !loading && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`p-12 rounded-3xl shadow-2xl text-center flex flex-col items-center justify-center min-h-[450px] transition-all duration-300 ${
                    settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
                  }`}
                >
                  <ChefHat className="w-12 h-12 text-gray-500 mb-4 animate-pulse" />
                  <h4 className="font-serif text-lg font-semibold text-gray-400">Await Summoning</h4>
                  <p className="text-xs text-gray-500 mt-2 max-w-sm leading-relaxed">
                    Set your custom flavor variables on the left, then summon the AI Sommelier to generate an elite, single-origin gastronomic menu instruction.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </div>
  );
}
