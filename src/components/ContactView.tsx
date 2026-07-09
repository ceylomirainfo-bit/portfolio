/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, HelpCircle, CheckCircle, MessageSquare, ExternalLink, Globe } from 'lucide-react';
import { AppSettings } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CONTACT_DETAILS } from '../data/defaultProducts';

interface ContactViewProps {
  settings: AppSettings;
}

export default function ContactView({ settings }: ContactViewProps) {
  const t = TRANSLATIONS[settings.language];
  const contacts = CONTACT_DETAILS;

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Connoisseur Inquiry');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 4500);
  };

  return (
    <div className="min-h-screen py-16 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4AF37] block mb-3 font-mono">
            Direct Access
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Connect With Ceyvana
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
            Reach out to our private client desk for wholesale procurement, limited crop allocations, or bespoke culinary consultations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Forms and Interactive details */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Contact details list */}
            <div className={`p-8 rounded-3xl border text-left grid grid-cols-1 sm:grid-cols-3 gap-6 shadow-xl transition-all duration-300 ${
              settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
            }`}>
              
              <div className="flex flex-col items-start gap-3">
                <div className="p-3 rounded-xl bg-[#1B4332]/25 text-[#D4AF37]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-serif font-bold text-xs uppercase tracking-wide">Phone Desk</h5>
                  <p className="text-xs text-[#D4AF37] font-semibold mt-1">{contacts.phone}</p>
                  <a
                    href={`https://wa.me/${contacts.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-green-400 font-mono hover:underline mt-1 block flex items-center gap-1"
                  >
                    <span>WhatsApp Chat</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3">
                <div className="p-3 rounded-xl bg-[#1B4332]/25 text-[#D4AF37]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-serif font-bold text-xs uppercase tracking-wide">Email Portal</h5>
                  <a href={`mailto:${contacts.email}`} className="text-xs text-[#D4AF37] font-semibold hover:underline mt-1 block break-all">
                    {contacts.email}
                  </a>
                  <p className="text-[10px] text-gray-500 mt-1">Guaranteed response in 12h.</p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3">
                <div className="p-3 rounded-xl bg-[#1B4332]/25 text-[#D4AF37]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-serif font-bold text-xs uppercase tracking-wide">Headquarters</h5>
                  <p className="text-[10px] text-gray-400 leading-relaxed mt-1">{contacts.address}</p>
                </div>
              </div>

            </div>

            {/* Interactive Form block */}
            <div className={`p-8 rounded-3xl border text-left relative overflow-hidden shadow-2xl transition-all duration-300 ${
              settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
            }`}>
              
              <h3 className="font-serif text-xl font-bold mb-6">Send a Sovereign Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-mono text-gray-400 block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Chef Marcus"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full p-3 rounded-xl border text-xs focus:outline-none transition-all ${
                        settings.theme === 'dark'
                          ? 'bg-white/5 border-white/10 text-white focus:border-[#D4AF37] focus:bg-white/10'
                          : 'bg-white/60 border-white/45 text-gray-800 focus:border-[#AA7C11] focus:bg-white/90 shadow-sm'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-mono text-gray-400 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. marcus@restaurant.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full p-3 rounded-xl border text-xs focus:outline-none transition-all ${
                        settings.theme === 'dark'
                          ? 'bg-white/5 border-white/10 text-white focus:border-[#D4AF37] focus:bg-white/10'
                          : 'bg-white/60 border-white/45 text-gray-800 focus:border-[#AA7C11] focus:bg-white/90 shadow-sm'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-mono text-gray-400 block mb-1">Subject of Inquiry</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`w-full p-3 rounded-xl border text-xs focus:outline-none transition-all ${
                      settings.theme === 'dark'
                        ? 'bg-white/5 border-white/10 text-white focus:border-[#D4AF37] focus:bg-white/10'
                        : 'bg-white/60 border-white/45 text-gray-800 focus:border-[#AA7C11] focus:bg-white/90 shadow-sm'
                    }`}
                  >
                    <option value="General Connoisseur Inquiry" className="bg-[#081c15]">General Connoisseur Inquiry</option>
                    <option value="Wholesale & Restaurant Supplies" className="bg-[#081c15]">Wholesale & Restaurant Supplies</option>
                    <option value="Single Estate Allocation Claim" className="bg-[#081c15]">Single Estate Allocation Claim</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-mono text-gray-400 block mb-1">Message Detail</label>
                  <textarea
                    required
                    placeholder="Enter the parameters of your spice request..."
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`w-full p-4 rounded-xl border text-xs focus:outline-none transition-all ${
                      settings.theme === 'dark'
                        ? 'bg-white/5 border-white/10 text-white focus:border-[#D4AF37] focus:bg-white/10'
                        : 'bg-white/60 border-white/45 text-gray-800 focus:border-[#AA7C11] focus:bg-white/90 shadow-sm'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Inquiry</span>
                </button>

              </form>

              {/* Success Notification */}
              <AnimatePresence>
                {formSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-10 ${
                      settings.theme === 'dark' ? 'bg-[#081C15]' : 'bg-white/95'
                    }`}
                  >
                    <CheckCircle className="w-12 h-12 text-[#D4AF37] mb-4 animate-bounce" />
                    <h4 className="font-serif text-xl font-bold text-white mb-2">Inquiry Successfully Registered</h4>
                    <p className="text-xs text-gray-300 max-w-sm leading-relaxed">
                      {t.successMessage} A private Ceyvana culinary representative has been notified and will contact your desk.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

          {/* Right Side: Beautiful Vector Map of Sri Lanka with marked Estates */}
          <div className="lg:col-span-5 space-y-6">
            <div className={`p-8 rounded-3xl border text-center shadow-xl transition-all duration-300 ${
              settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
            }`}>
              <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400 block mb-4">
                interactive physical map
              </span>
              <h4 className="font-serif text-lg font-bold mb-6">Ceyvana Highland Estates</h4>
              
              {/* Elegant Sri Lanka Map Canvas */}
              <div className={`relative w-full aspect-[4/5] rounded-2xl border p-6 flex flex-col items-center justify-center overflow-hidden shadow-inner ${
                settings.theme === 'dark' ? 'bg-[#030C09]/75 border-[#1B4332]/30' : 'bg-white/40 border-gray-200'
              }`}>
                {/* Simulated map silhouette using SVG */}
                <svg viewBox="0 0 200 250" className="w-full h-full text-[#1B4332]/60 filter drop-shadow-[0_0_15px_rgba(45,106,79,0.3)]">
                  {/* Outer Sri Lanka outline shape simplified */}
                  <path
                    d="M 100 20 Q 95 30, 92 42 T 94 65 T 90 95 T 84 115 T 78 135 T 80 160 T 90 190 T 110 215 T 125 225 T 132 232 T 138 234 Q 134 220, 131 205 T 128 175 T 124 150 T 122 130 T 128 110 T 124 90 T 120 70 T 115 50 T 100 20 Z"
                    fill="currentColor"
                    stroke="#D4AF37"
                    strokeWidth="0.75"
                    strokeDasharray="1 1"
                  />
                  {/* Southern Highlands estate bubble indicator */}
                  <g className="cursor-pointer group">
                    <circle cx="106" cy="155" r="4.5" fill="#D4AF37" className="animate-ping" />
                    <circle cx="106" cy="155" r="3.5" fill="#AA7C11" />
                    <text x="115" y="158" fill="#D4AF37" fontSize="7" fontWeight="bold" fontFamily="monospace">Kandy (HQ)</text>
                  </g>
                  
                  {/* Matara Southern estate indicator */}
                  <g className="cursor-pointer group">
                    <circle cx="114" cy="205" r="3.5" fill="#D4AF37" />
                    <text x="122" y="208" fill="#FFFFFF" fontSize="6" fontFamily="monospace">Matara Estate</text>
                  </g>

                  {/* Knuckles Northern range estate indicator */}
                  <g className="cursor-pointer group">
                    <circle cx="104" cy="115" r="3.5" fill="#D4AF37" />
                    <text x="112" y="118" fill="#FFFFFF" fontSize="6" fontFamily="monospace">Knuckles Range</text>
                  </g>
                </svg>

                <div className="absolute bottom-4 inset-x-4 flex justify-between text-left">
                  <div className="text-[9px] font-mono text-gray-400">
                    <div>Latitude: 7.2906° N</div>
                    <div>Longitude: 80.6337° E</div>
                  </div>
                  <div className="text-[9px] font-mono text-[#D4AF37] text-right uppercase tracking-wider font-bold">
                    CEYLON HIGHLANDS
                  </div>
                </div>
              </div>

              {/* Social profiles row */}
              <div className="mt-8 pt-6 border-t border-gray-200/10 flex justify-center gap-6">
                <a href={contacts.socials.facebook} target="_blank" rel="noreferrer" className="text-xs font-mono tracking-widest hover:text-[#D4AF37]">FACEBOOK</a>
                <a href={contacts.socials.instagram} target="_blank" rel="noreferrer" className="text-xs font-mono tracking-widest hover:text-[#D4AF37]">INSTAGRAM</a>
                <a href={contacts.socials.linkedin} target="_blank" rel="noreferrer" className="text-xs font-mono tracking-widest hover:text-[#D4AF37]">LINKEDIN</a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
