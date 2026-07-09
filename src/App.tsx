/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AppView, AppSettings, Product, Category } from './types';
import { DEFAULT_PRODUCTS, DEFAULT_CATEGORIES } from './data/defaultProducts';

// Import Views & Elements
import Splash from './components/Splash';
import Navbar from './components/Navbar';
import HomeDashboard from './components/HomeDashboard';
import ProductCategories from './components/ProductCategories';
import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import AISpiceSommelier from './components/AISpiceSommelier';
import CompanyProfile from './components/CompanyProfile';
import AdminPanel from './components/AdminPanel';
import ContactView from './components/ContactView';
import SettingsView from './components/SettingsView';

import { TRANSLATIONS } from './data/translations';

export default function App() {
  // 1. Initial State Core Load (offline first)
  const [view, setView] = useState<AppView>('splash');
  
  const [products, setProducts] = useState<Product[]>(() => {
    const local = localStorage.getItem('ceyvana_products');
    return local ? JSON.parse(local) : DEFAULT_PRODUCTS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const local = localStorage.getItem('ceyvana_categories');
    return local ? JSON.parse(local) : DEFAULT_CATEGORIES;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const local = localStorage.getItem('ceyvana_settings');
    if (local) return JSON.parse(local);
    return {
      theme: 'dark',
      language: 'en',
      currency: 'USD',
      notificationsEnabled: true
    };
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const local = localStorage.getItem('ceyvana_favorites');
    return local ? JSON.parse(local) : [];
  });

  const [selectedProductId, setSelectedProductId] = useState<string>(products[0]?.id || '');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Sync settings/favorites back to local cache
  useEffect(() => {
    localStorage.setItem('ceyvana_settings', JSON.stringify(settings));
    // Apply visual dark theme class directly to document body
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#062c1a';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#f2f6f3';
    }
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('ceyvana_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const toggleFavorite = (prodId: string) => {
    setFavorites((prev) =>
      prev.includes(prodId) ? prev.filter((id) => id !== prodId) : [...prev, prodId]
    );
  };

  // Helper dictionary localization
  const t = TRANSLATIONS[settings.language];

  // Render correct nested routing matching View state
  const renderViewContent = () => {
    const activeProduct = products.find((p) => p.id === selectedProductId) || products[0];

    switch (view) {
      case 'home':
        return (
          <HomeDashboard
            products={products}
            categories={categories}
            settings={settings}
            setView={setView}
            setSelectedProductId={setSelectedProductId}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
      case 'categories':
        return (
          <ProductCategories
            categories={categories}
            settings={settings}
            setView={setView}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'products':
        return (
          <ProductList
            products={products}
            categories={categories}
            settings={settings}
            setView={setView}
            setSelectedProductId={setSelectedProductId}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
      case 'details':
        if (!activeProduct) return <div>No Product Loaded</div>;
        return (
          <ProductDetails
            product={activeProduct}
            settings={settings}
            setView={setView}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
      case 'sommelier':
        return <AISpiceSommelier products={products} settings={settings} />;
      case 'company':
        return <CompanyProfile settings={settings} />;
      case 'admin':
        return (
          <AdminPanel
            products={products}
            setProducts={setProducts}
            categories={categories}
            setCategories={setCategories}
            settings={settings}
          />
        );
      case 'contact':
        return <ContactView settings={settings} />;
      case 'settings':
        return <SettingsView settings={settings} updateSettings={updateSettings} />;
      default:
        return <div>Unknown sensory state.</div>;
    }
  };

  // If we are on introducing screen, avoid Navbar elements
  if (view === 'splash') {
    return <Splash onEnter={() => setView('home')} language={settings.language} />;
  }

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 relative ${
      settings.theme === 'dark' ? 'bg-[#062c1a] text-white' : 'bg-[#f2f6f3] text-gray-800'
    }`}>
      {/* Background Texture Layer */}
      <div className={`absolute inset-0 pointer-events-none z-0 opacity-15 ${
        settings.theme === 'dark' ? 'bg-dot-pattern' : 'bg-dot-pattern-light'
      }`} />

      {/* 1. Global navigation navigation bar */}
      <Navbar
        currentView={view}
        setView={setView}
        settings={settings}
        updateSettings={updateSettings}
        favoritesCount={favorites.length}
        onOpenFavorites={() => {
          setSelectedCategory('all');
          setView('products');
        }}
      />

      {/* 2. Main content container */}
      <main className="flex-1 relative z-10">
        {renderViewContent()}
      </main>

      {/* 3. Luxury Global Footer */}
      <footer className={`py-12 border-t text-center relative z-10 ${
        settings.theme === 'dark' ? 'bg-[#030d0a] border-[#1B4332]/25' : 'bg-gray-100 border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-serif text-xl font-bold tracking-[0.2em] text-[#D4AF37] mb-2">{t.brand}</h3>
          <p className="text-[10px] uppercase font-bold tracking-[0.25em] text-gray-500 mb-6">{t.tagline}</p>
          
          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-6" />

          <p className="text-[10px] text-gray-500 max-w-md mx-auto leading-relaxed">
            Cultivated in volcanic soil. Cryogenically protected. Authorized with premium chemical assays by Ceyvana Spice Quality Labs, Kandy Valley.
          </p>

          <p className="text-[9px] text-gray-500 font-mono mt-8">
            © 2026 Ceyvana Spices. All rights reserved. Premium digital product portfolio.
          </p>
        </div>
      </footer>
    </div>
  );
}
