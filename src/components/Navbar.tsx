/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, Globe, Moon, Sun, Heart, Sparkles, Sliders, Shield } from 'lucide-react';
import { AppView, AppSettings } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
}

export default function Navbar({
  currentView,
  setView,
  settings,
  updateSettings,
  favoritesCount,
  onOpenFavorites,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const t = TRANSLATIONS[settings.language];

  const navItems: { id: AppView; label: string; icon?: any }[] = [
    { id: 'home', label: t.home },
    { id: 'categories', label: t.categories },
    { id: 'products', label: t.products },
    { id: 'sommelier', label: t.sommelier, icon: Sparkles },
    { id: 'company', label: t.company },
    { id: 'contact', label: t.contact },
  ];

  const toggleTheme = () => {
    updateSettings({ theme: settings.theme === 'light' ? 'dark' : 'light' });
  };

  const handleLanguageChange = (lang: 'en' | 'si' | 'ta' | 'de') => {
    updateSettings({ language: lang });
    setLangDropdownOpen(false);
  };

  const handleNavClick = (view: AppView) => {
    setView(view);
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-all duration-300 ${
      settings.theme === 'dark'
        ? 'bg-glass border-white/5 text-white'
        : 'bg-glass-light border-white/45 text-[#1E293B]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo Branding */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setView('home')}>
            <span className="font-serif text-2xl font-bold tracking-[0.25em] text-[#D4AF37]">
              {t.brand}
            </span>
            <span className={`hidden sm:inline-block text-[10px] font-sans font-medium tracking-widest uppercase ml-3 py-1 px-2 border rounded-full ${
              settings.theme === 'dark' 
                ? 'border-[#D4AF37]/35 text-[#D4AF37] bg-[#1B4332]/20' 
                : 'border-[#AA7C11]/30 text-[#AA7C11] bg-[#F8F9FA]'
            }`}>
              {t.tagline}
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex space-x-8">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`relative font-sans text-xs uppercase tracking-wider font-semibold py-2 cursor-pointer transition-colors hover:text-[#D4AF37] flex items-center gap-1 ${
                    isActive ? 'text-[#D4AF37]' : settings.theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}
                >
                  {item.icon && <item.icon className="w-3.5 h-3.5" />}
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Controls Cluster */}
          <div className="hidden lg:flex items-center space-x-6">
            
            {/* Wishlist Button */}
            <button
              onClick={onOpenFavorites}
              className={`relative p-2.5 rounded-full border transition-all duration-300 hover:scale-105 cursor-pointer flex items-center justify-center ${
                settings.theme === 'dark'
                  ? 'border-[#1B4332]/50 hover:bg-[#1B4332]/35 text-red-400'
                  : 'border-[#E2E8F0] hover:bg-gray-100 text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-current' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 flex items-center justify-center px-1 text-[10px] font-bold text-white bg-[#D4AF37] border-2 border-white rounded-full">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Language dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className={`p-2.5 rounded-full border transition-all duration-300 cursor-pointer flex items-center justify-center gap-1 ${
                  settings.theme === 'dark'
                    ? 'border-[#1B4332]/50 hover:bg-[#1B4332]/35 text-gray-300 hover:text-white'
                    : 'border-[#E2E8F0] hover:bg-gray-100 text-gray-600 hover:text-gray-800'
                }`}
              >
                <Globe className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">{settings.language}</span>
              </button>

              {langDropdownOpen && (
                <div className={`absolute right-0 mt-2 w-40 rounded-xl shadow-2xl border overflow-hidden backdrop-blur-2xl transition-all ${
                  settings.theme === 'dark' ? 'bg-glass border-white/10 text-white' : 'bg-glass-light border-white/45 text-gray-800'
                }`}>
                  <button
                    onClick={() => handleLanguageChange('en')}
                    className={`w-full text-left px-4 py-2.5 text-xs tracking-wide transition-colors ${
                      settings.theme === 'dark' ? 'hover:bg-white/10 text-gray-100' : 'hover:bg-black/5 text-gray-700'
                    }`}
                  >
                    English (EN)
                  </button>
                  <button
                    onClick={() => handleLanguageChange('si')}
                    className={`w-full text-left px-4 py-2.5 text-xs tracking-wide transition-colors ${
                      settings.theme === 'dark' ? 'hover:bg-white/10 text-gray-100' : 'hover:bg-black/5 text-gray-700'
                    }`}
                  >
                    සිංහල (SI)
                  </button>
                  <button
                    onClick={() => handleLanguageChange('ta')}
                    className={`w-full text-left px-4 py-2.5 text-xs tracking-wide transition-colors ${
                      settings.theme === 'dark' ? 'hover:bg-white/10 text-gray-100' : 'hover:bg-black/5 text-gray-700'
                    }`}
                  >
                    தமிழ் (TA)
                  </button>
                  <button
                    onClick={() => handleLanguageChange('de')}
                    className={`w-full text-left px-4 py-2.5 text-xs tracking-wide transition-colors ${
                      settings.theme === 'dark' ? 'hover:bg-white/10 text-gray-100' : 'hover:bg-black/5 text-gray-700'
                    }`}
                  >
                    Deutsch (DE)
                  </button>
                </div>
              )}
            </div>

            {/* Dark Mode toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-full border transition-all duration-300 cursor-pointer flex items-center justify-center ${
                settings.theme === 'dark'
                  ? 'border-[#1B4332]/50 hover:bg-[#1B4332]/35 text-[#D4AF37]'
                  : 'border-[#E2E8F0] hover:bg-gray-100 text-gray-600'
              }`}
            >
              {settings.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Admin Portal shortcut button */}
            <button
              onClick={() => setView('admin')}
              className={`p-2.5 rounded-full border transition-all duration-300 cursor-pointer flex items-center justify-center ${
                currentView === 'admin'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] border-transparent text-black'
                  : settings.theme === 'dark'
                  ? 'border-[#1B4332]/50 hover:bg-[#1B4332]/35 text-gray-300'
                  : 'border-[#E2E8F0] hover:bg-gray-100 text-gray-600'
              }`}
              title={t.admin}
            >
              <Shield className="w-4 h-4" />
            </button>

            {/* Settings shortcut button */}
            <button
              onClick={() => setView('settings')}
              className={`p-2.5 rounded-full border transition-all duration-300 cursor-pointer flex items-center justify-center ${
                currentView === 'settings'
                  ? 'bg-[#1B4332]/30 border-[#D4AF37]/50 text-[#D4AF37]'
                  : settings.theme === 'dark'
                  ? 'border-[#1B4332]/50 hover:bg-[#1B4332]/35 text-gray-300'
                  : 'border-[#E2E8F0] hover:bg-gray-100 text-gray-600'
              }`}
              title={t.settings}
            >
              <Sliders className="w-4 h-4" />
            </button>

          </div>

          {/* Mobile Hamburguer Toggler */}
          <div className="flex lg:hidden items-center space-x-4">
            {/* Wishlist Shortcut */}
            <button
              onClick={onOpenFavorites}
              className="relative p-2 text-red-500"
            >
              <Heart className={`w-5 h-5 ${favoritesCount > 0 ? 'fill-current' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4 h-4 flex items-center justify-center px-1 text-[9px] font-bold text-white bg-[#D4AF37] rounded-full">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md hover:text-[#D4AF37]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={`lg:hidden px-4 pt-2 pb-6 space-y-3 border-t backdrop-blur-2xl transition-all duration-300 ${
          settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
        }`}>
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left font-sans text-xs uppercase tracking-widest font-bold py-3 px-4 rounded-xl flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#1B4332]/35 text-[#D4AF37]'
                    : settings.theme === 'dark'
                    ? 'hover:bg-[#1B4332]/10 text-gray-300'
                    : 'hover:bg-gray-50 text-gray-600'
                }`}
              >
                {item.icon && <item.icon className="w-3.5 h-3.5" />}
                <span>{item.label}</span>
              </button>
            );
          })}
          
          <div className="pt-4 border-t border-[#1B4332]/20 flex flex-wrap gap-4 items-center justify-between px-4">
            
            {/* Dark mode switcher */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-full border flex items-center justify-center gap-2 text-xs tracking-wider font-semibold ${
                settings.theme === 'dark' ? 'border-[#1B4332] text-[#D4AF37]' : 'border-gray-200'
              }`}
            >
              {settings.theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4" />
                  <span>Light Theme</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" />
                  <span>Dark Theme</span>
                </>
              )}
            </button>

            {/* Language Selector */}
            <div className="flex gap-2">
              {(['en', 'si', 'ta', 'de'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => handleLanguageChange(lang)}
                  className={`text-xs font-bold px-2 py-1.5 rounded-md border uppercase tracking-wider ${
                    settings.language === lang
                      ? 'bg-[#D4AF37] border-transparent text-black'
                      : 'border-gray-200'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* Quick shortcuts */}
            <div className="w-full flex justify-between gap-2 pt-2">
              <button
                onClick={() => handleNavClick('admin')}
                className="flex-1 flex items-center justify-center gap-2 text-xs py-2 border rounded-lg hover:text-[#D4AF37]"
              >
                <Shield className="w-4 h-4" />
                <span>Admin</span>
              </button>
              <button
                onClick={() => handleNavClick('settings')}
                className="flex-1 flex items-center justify-center gap-2 text-xs py-2 border rounded-lg hover:text-[#D4AF37]"
              >
                <Sliders className="w-4 h-4" />
                <span>Settings</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </nav>
  );
}
