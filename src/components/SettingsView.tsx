/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sliders, Sun, Moon, Globe, DollarSign, Bell, Shield, Info, FileText } from 'lucide-react';
import { AppSettings } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface SettingsViewProps {
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
}

export default function SettingsView({ settings, updateSettings }: SettingsViewProps) {
  const t = TRANSLATIONS[settings.language];

  return (
    <div className="min-h-screen py-16 bg-transparent">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="p-3 bg-[#D4AF37]/15 rounded-xl w-fit mx-auto mb-4 text-[#D4AF37]">
            <Sliders className="w-8 h-8" />
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight">System Preferences</h1>
          <p className="text-xs text-gray-400 mt-1">Configure your localized view settings, active currencies, and push notification triggers.</p>
        </div>

        <div className={`rounded-3xl border overflow-hidden divide-y divide-gray-200/10 shadow-2xl transition-all duration-300 ${
          settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
        }`}>
          
          {/* Visual Theme */}
          <div className="p-6 sm:p-8 flex items-center justify-between">
            <div className="flex gap-4 items-start text-left">
              <div className="p-2 rounded-lg bg-[#1B4332]/25 text-[#D4AF37] mt-1">
                {settings.theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </div>
              <div>
                <h4 className="font-bold text-sm">Visual Theme Mode</h4>
                <p className="text-xs text-gray-400 mt-0.5">Adjust the color scheme of the catalog to prevent ocular fatigue.</p>
              </div>
            </div>

            <button
              onClick={() => updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                settings.theme === 'dark' ? 'bg-[#D4AF37]' : 'bg-gray-300'
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-black transition-transform ${
                settings.theme === 'dark' ? 'translate-x-6 bg-black' : 'translate-x-1 bg-white'
              }`} />
            </button>
          </div>

          {/* Regional Language */}
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex gap-4 items-start text-left">
              <div className="p-2 rounded-lg bg-[#1B4332]/25 text-[#D4AF37] mt-1">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Localized Language</h4>
                <p className="text-xs text-gray-400 mt-0.5">Select your primary dialect to read spice compositions.</p>
              </div>
            </div>

            <div className="flex gap-1.5 self-start sm:self-center">
              {(['en', 'si', 'ta', 'de'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => updateSettings({ language: lang })}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                    settings.language === lang
                      ? 'bg-[#D4AF37] border-transparent text-black shadow'
                      : settings.theme === 'dark'
                        ? 'border-white/10 text-gray-400 hover:border-white/20 bg-white/5'
                        : 'border-white/45 text-gray-600 hover:border-gray-400 bg-white/25'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Currency Display */}
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex gap-4 items-start text-left">
              <div className="p-2 rounded-lg bg-[#1B4332]/25 text-[#D4AF37] mt-1">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Preferred Currency</h4>
                <p className="text-xs text-gray-400 mt-0.5">Toggle default currency symbol. Value is converted against mock base.</p>
              </div>
            </div>

            <div className="flex gap-1.5 self-start sm:self-center">
              {(['USD', 'EUR', 'GBP', 'LKR'] as const).map((curr) => (
                <button
                  key={curr}
                  onClick={() => updateSettings({ currency: curr })}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                    settings.currency === curr
                      ? 'bg-[#D4AF37] border-transparent text-black shadow'
                      : settings.theme === 'dark'
                        ? 'border-white/10 text-gray-400 hover:border-white/20 bg-white/5'
                        : 'border-white/45 text-gray-600 hover:border-gray-400 bg-white/25'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>

          {/* Push Notifications Toggle */}
          <div className="p-6 sm:p-8 flex items-center justify-between">
            <div className="flex gap-4 items-start text-left">
              <div className="p-2 rounded-lg bg-[#1B4332]/25 text-[#D4AF37] mt-1">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">{t.notifications}</h4>
                <p className="text-xs text-gray-400 mt-0.5">Receive alerts regarding scarce limited-harvest stock arrivals.</p>
              </div>
            </div>

            <button
              onClick={() => updateSettings({ notificationsEnabled: !settings.notificationsEnabled })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                settings.notificationsEnabled ? 'bg-[#D4AF37]' : 'bg-gray-300'
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-black transition-transform ${
                settings.notificationsEnabled ? 'translate-x-6 bg-black' : 'translate-x-1 bg-white'
              }`} />
            </button>
          </div>

        </div>

        {/* Informational Legal Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          
          <div className={`p-6 rounded-2xl border text-left shadow-xl transition-all duration-300 ${
            settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
          }`}>
            <div className="flex gap-2 items-center text-[#D4AF37] mb-3">
              <Shield className="w-4 h-4" />
              <h5 className="font-serif font-bold text-xs uppercase tracking-wider">Privacy Policy</h5>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              We encrypt and persist all your catalog configurations, bookmarks, and bespoke chef recipe interactions completely in local offline sandbox storages. Your data is never shared.
            </p>
          </div>

          <div className={`p-6 rounded-2xl border text-left shadow-xl transition-all duration-300 ${
            settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
          }`}>
            <div className="flex gap-2 items-center text-[#D4AF37] mb-3">
              <FileText className="w-4 h-4" />
              <h5 className="font-serif font-bold text-xs uppercase tracking-wider">Terms of Gastronomy</h5>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Our trace-and-grade datasheets are published purely for informational culinary exploration. Single-origin harvest metrics are subject to natural climate deviations.
            </p>
          </div>

        </div>

        <div className="text-center mt-12 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
          Ceyvana Client Portal • Version 1.0.1 (Stable Build)
        </div>

      </div>
    </div>
  );
}
