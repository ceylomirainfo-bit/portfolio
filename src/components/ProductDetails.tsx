/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Heart, Share2, Printer, Download, QrCode, Barcode as BarcodeIcon, ShieldAlert, BadgeCheck, ClipboardCheck } from 'lucide-react';
import { Product, AppSettings, AppView } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { generateBarcodeSVG, generateQRCodeSVG } from '../utils/qrBarcode';

interface ProductDetailsProps {
  product: Product;
  settings: AppSettings;
  setView: (view: AppView) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

export default function ProductDetails({
  product,
  settings,
  setView,
  favorites,
  toggleFavorite,
}: ProductDetailsProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'specs' | 'health' | 'cooking'>('specs');
  const [showShareDrawer, setShowShareDrawer] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showPdfModal, setShowPdfModal] = useState(false);

  const t = TRANSLATIONS[settings.language];
  const isFav = favorites.includes(product.id);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    const fakeUrl = `${window.location.origin}/spices/portfolio?id=${product.id}`;
    navigator.clipboard.writeText(fakeUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // HTML SVG embeddings
  const barcodeSVG = generateBarcodeSVG(product.sku, settings.theme === 'dark' ? '#D4AF37' : '#081C15');
  const qrCodeSVG = generateQRCodeSVG(`${product.name} | SKU: ${product.sku} | Grade: Alba`, settings.theme === 'dark' ? '#D4AF37' : '#081C15');

  return (
    <div className="min-h-screen py-12 print:py-0 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation back and quick actions */}
        <div className="flex justify-between items-center mb-8 print:hidden">
          <button
            onClick={() => setView('products')}
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#D4AF37] hover:text-white transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backToProducts}</span>
          </button>

          <div className="flex gap-3">
            {/* Toggle Favorite */}
            <button
              onClick={() => toggleFavorite(product.id)}
              className={`p-2.5 rounded-full border cursor-pointer transition-all ${
                isFav ? 'bg-red-500 border-transparent text-white' : 'hover:bg-gray-200 text-gray-400'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
            </button>

            {/* Share action */}
            <button
              onClick={() => setShowShareDrawer(true)}
              className="p-2.5 rounded-full border hover:bg-gray-200 text-gray-400 transition-all cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>

            {/* Print action */}
            <button
              onClick={handlePrint}
              className="p-2.5 rounded-full border hover:bg-gray-200 text-gray-400 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PRINT ONLY HEADER */}
        <div className="hidden print:block text-center mb-8 border-b border-gray-300 pb-6 text-black">
          <h1 className="text-3xl font-serif font-bold tracking-[0.2em]">{t.brand}</h1>
          <p className="text-xs uppercase tracking-widest font-bold text-gray-500 mt-1">{t.tagline}</p>
        </div>

        {/* Main Details Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Image Carousel with thumbnails */}
          <div className="lg:col-span-6 print:col-span-12">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-900 border border-[#1B4332]/25 mb-4">
              <img
                src={product.images[activeImageIdx]}
                alt={product.name}
                className="w-full h-full object-cover transition-all"
              />
            </div>
            
            {/* Thumbnail dots */}
            <div className="flex gap-3 print:hidden">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative w-20 aspect-[4/3] rounded-lg overflow-hidden border cursor-pointer transition-all ${
                    activeImageIdx === idx ? 'border-[#D4AF37] scale-105 shadow-md' : 'border-gray-300/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Descriptions & Details */}
          <div className="lg:col-span-6 print:col-span-12 text-left">
            <span className="text-xs tracking-[0.2em] font-mono text-[#D4AF37] uppercase block mb-2 font-bold">
              {product.origin}
            </span>
            <h2 className={`text-2xl sm:text-4xl font-serif font-bold tracking-tight mb-4 ${
              settings.theme === 'dark' ? 'text-white' : 'text-gray-950'
            }`}>
              {product.name}
            </h2>

            {/* Ingredients callout */}
            <div className={`p-4 rounded-xl shadow-lg border mb-6 text-xs leading-relaxed transition-all duration-300 ${
              settings.theme === 'dark' ? 'bg-glass border-white/5 text-gray-200' : 'bg-glass-light border-white/45 text-gray-700'
            }`}>
              <span className="font-bold block text-[#D4AF37] uppercase tracking-wider mb-1">
                {t.ingredients}
              </span>
              <p>{product.ingredients}</p>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Quick Metadata parameters */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="border-b border-[#1B4332]/20 pb-2">
                <span className="text-[10px] uppercase font-mono text-gray-400 block">{t.price}</span>
                <span className="text-lg font-serif font-bold text-[#D4AF37]">${product.price.toFixed(2)}</span>
              </div>
              <div className="border-b border-[#1B4332]/20 pb-2">
                <span className="text-[10px] uppercase font-mono text-gray-400 block">{t.weight}</span>
                <span className="text-xs font-semibold">{product.weight}</span>
              </div>
              <div className="border-b border-[#1B4332]/20 pb-2">
                <span className="text-[10px] uppercase font-mono text-gray-400 block">Shelf Life</span>
                <span className="text-xs font-semibold">{product.shelfLife}</span>
              </div>
              <div className="border-b border-[#1B4332]/20 pb-2">
                <span className="text-[10px] uppercase font-mono text-gray-400 block">Stock Status</span>
                <span className="text-xs font-semibold text-green-400">{product.stock} Units Available</span>
              </div>
            </div>

            {/* Interactive Specs / Health / Cooking Tabs */}
            <div className="border-b border-[#1B4332]/20 mb-6 flex gap-4 print:hidden">
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-2.5 text-xs uppercase font-bold tracking-widest cursor-pointer transition-colors relative ${
                  activeTab === 'specs' ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-white'
                }`}
              >
                <span>Specifications</span>
                {activeTab === 'specs' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D4AF37]" />}
              </button>
              <button
                onClick={() => setActiveTab('health')}
                className={`pb-2.5 text-xs uppercase font-bold tracking-widest cursor-pointer transition-colors relative ${
                  activeTab === 'health' ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-white'
                }`}
              >
                <span>{t.healthBenefits}</span>
                {activeTab === 'health' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D4AF37]" />}
              </button>
              <button
                onClick={() => setActiveTab('cooking')}
                className={`pb-2.5 text-xs uppercase font-bold tracking-widest cursor-pointer transition-colors relative ${
                  activeTab === 'cooking' ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-white'
                }`}
              >
                <span>Culinary Uses</span>
                {activeTab === 'cooking' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D4AF37]" />}
              </button>
            </div>

            {/* Tab content view */}
            <div className="mb-10 min-h-[140px]">
              {activeTab === 'specs' && (
                <div className="space-y-2 text-xs">
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-gray-200/40">
                      <span className="font-bold text-gray-400 uppercase tracking-wide">{key}</span>
                      <span className="font-medium text-right">{val}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'health' && (
                <ul className="space-y-3.5 text-xs text-gray-400 list-disc pl-4 leading-relaxed">
                  {product.healthBenefits.map((b, idx) => (
                    <li key={idx} className="marker:text-[#D4AF37]">{b}</li>
                  ))}
                </ul>
              )}

              {activeTab === 'cooking' && (
                <ul className="space-y-3.5 text-xs text-gray-400 list-disc pl-4 leading-relaxed">
                  {product.cookingUses.map((u, idx) => (
                    <li key={idx} className="marker:text-[#D4AF37]">{u}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* PRINT-ONLY SPECS BLOCK */}
            <div className="hidden print:block text-black text-xs space-y-4">
              <h3 className="font-serif text-lg font-bold border-b pb-1 mb-2">{t.specifications}</h3>
              {Object.entries(product.specifications).map(([key, val]) => (
                <div key={key} className="flex justify-between py-1 border-b">
                  <span className="font-bold text-gray-500 uppercase">{key}</span>
                  <span>{val}</span>
                </div>
              ))}
            </div>

            {/* QR/Barcode traceability blocks */}
            <div className={`flex flex-col sm:flex-row gap-6 mt-8 p-6 rounded-2xl shadow-xl border justify-around items-center print:border-none print:bg-transparent transition-all duration-300 ${
              settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/40'
            }`}>
              
              <div className="flex flex-col items-center gap-2">
                <span className="text-[9px] uppercase tracking-widest font-mono text-gray-400 flex items-center gap-1">
                  <BarcodeIcon className="w-3.5 h-3.5" />
                  <span>{t.barcode}</span>
                </span>
                <div className="w-48 h-14" dangerouslySetInnerHTML={{ __html: barcodeSVG }} />
              </div>

              <div className="flex flex-col items-center gap-2">
                <span className="text-[9px] uppercase tracking-widest font-mono text-gray-400 flex items-center gap-1">
                  <QrCode className="w-3.5 h-3.5" />
                  <span>{t.qrCode}</span>
                </span>
                <div className="w-20 h-20 bg-white p-1 rounded-lg" dangerouslySetInnerHTML={{ __html: qrCodeSVG }} />
              </div>

            </div>

            {/* Download datasheet button */}
            <button
              onClick={() => setShowPdfModal(true)}
              className="w-full mt-6 py-4 rounded-xl border border-dashed border-[#D4AF37] text-xs font-bold tracking-widest uppercase hover:bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center gap-2.5 cursor-pointer print:hidden"
            >
              <Download className="w-4 h-4 animate-bounce" />
              <span>{t.downloadPdf}</span>
            </button>

          </div>
        </div>

      </div>

      {/* 1. Share Drawer Dialog */}
      <AnimatePresence>
        {showShareDrawer && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-end justify-center print:hidden">
            {/* Backdrop Closer */}
            <div className="absolute inset-0" onClick={() => setShowShareDrawer(false)} />
            
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="relative z-10 w-full max-w-lg bg-[#0F3625] text-white p-8 rounded-t-3xl border-t border-[#D4AF37]/35 text-center"
            >
              <h3 className="font-serif text-xl font-bold text-[#D4AF37] mb-2">{t.share}</h3>
              <p className="text-xs text-gray-300 mb-6">Send this premium crop sheet to executive buyers or connoisseurs.</p>
              
              <div className="space-y-3">
                <button
                  onClick={handleCopyLink}
                  className="w-full py-3.5 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2"
                >
                  {copiedLink ? <ClipboardCheck className="w-4 h-4 text-green-400" /> : <ClipboardCheck className="w-4 h-4" />}
                  <span>{copiedLink ? 'Copied link!' : 'Copy Portfolio Link'}</span>
                </button>

                <a
                  href={`https://wa.me/?text=Check%20out%20the%20premium%20Ceyvana%20${encodeURIComponent(product.name)}!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#25D366] text-black font-bold text-xs tracking-widest uppercase rounded-xl flex items-center justify-center gap-2"
                >
                  <span>Share on WhatsApp</span>
                </a>

                <button
                  onClick={() => setShowShareDrawer(false)}
                  className="w-full py-3.5 bg-transparent border border-white/20 text-xs font-bold tracking-widest uppercase rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. PDF Technical Datasheet Simulator Overlay */}
      <AnimatePresence>
        {showPdfModal && (
          <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 print:hidden">
            {/* Backdrop Close */}
            <div className="absolute inset-0" onClick={() => setShowPdfModal(false)} />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative z-10 bg-white text-black p-8 sm:p-12 max-w-3xl w-full rounded-2xl shadow-2xl border border-[#D4AF37]/40 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowPdfModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full border bg-gray-100 hover:bg-gray-200"
              >
                <Printer className="w-4 h-4" />
              </button>

              {/* Watermark Logo */}
              <div className="border-4 border-[#D4AF37]/35 p-6 rounded-lg relative overflow-hidden bg-gradient-to-br from-white via-yellow-50/10 to-white">
                
                {/* PDF Header logo */}
                <div className="flex justify-between items-start border-b-2 border-[#D4AF37]/50 pb-6 mb-6">
                  <div>
                    <h4 className="text-2xl font-serif font-bold tracking-[0.25em] text-[#081C15]">{t.brand}</h4>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mt-1">{t.tagline}</p>
                    <p className="text-[9px] font-mono text-gray-400 mt-0.5">Est. Kandy, Sri Lanka</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-[#081C15] text-white text-[9px] font-bold tracking-widest py-1 px-3 rounded-full uppercase border">
                      OFFICIAL DATASHEET
                    </span>
                    <p className="text-[9px] font-mono text-gray-400 mt-2">Document ID: CEY-SPEC-{product.sku}</p>
                    <p className="text-[9px] font-mono text-gray-400">Date Issued: July 2026</p>
                  </div>
                </div>

                {/* Main Content Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-[#D4AF37] font-mono block">Product Designation</span>
                    <h3 className="text-xl font-serif font-bold text-[#081C15] mb-3">{product.name}</h3>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-4">{product.description}</p>
                    
                    <div className="space-y-1.5 text-[11px]">
                      <div><strong>Country of Origin:</strong> Sri Lanka (Ceylon)</div>
                      <div><strong>Estate of Harvest:</strong> {product.origin.split(',')[1] || 'Ceyvana Single Estates'}</div>
                      <div><strong>Primary Ingredient:</strong> {product.ingredients}</div>
                      <div><strong>SKU Reference:</strong> {product.sku}</div>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] uppercase font-bold text-[#D4AF37] font-mono block mb-2">Batch Specifications</span>
                    <div className="space-y-1 border-t border-gray-200 pt-2 text-[11px]">
                      {Object.entries(product.specifications).map(([key, val]) => (
                        <div key={key} className="flex justify-between py-1 border-b border-gray-100">
                          <span className="font-bold text-gray-500 uppercase text-[9px]">{key}</span>
                          <span>{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Analytical validation badge */}
                <div className="p-4 rounded-xl bg-[#081C15]/5 border border-[#D4AF37]/30 flex items-start gap-3 mb-8">
                  <BadgeCheck className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
                  <div>
                    <h5 className="text-xs font-bold text-[#081C15]">Aromatic & Chemical Purity Verification</h5>
                    <p className="text-[10px] text-gray-500 leading-relaxed mt-0.5">
                      This batch is chemically certified to match unblended single-origin parameters. Safe-guarded by cryogenic isolation, containing zero heavy metal residues or artificial additions.
                    </p>
                  </div>
                </div>

                {/* Footer Barcode */}
                <div className="flex justify-between items-end border-t border-gray-200 pt-6">
                  <div className="w-40 h-10" dangerouslySetInnerHTML={{ __html: generateBarcodeSVG(product.sku, '#000000') }} />
                  <div className="w-14 h-14 bg-white border p-0.5" dangerouslySetInnerHTML={{ __html: generateQRCodeSVG(product.sku, '#000000') }} />
                  <div className="text-right text-[8px] font-mono text-gray-400">
                    <div>Authorized by Ceyvana Quality Labs</div>
                    <div>© 2026 Ceyvana Ceylon Spices. All rights reserved.</div>
                  </div>
                </div>

              </div>

              {/* Action row */}
              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => window.print()}
                  className="flex-1 py-3.5 bg-[#081C15] text-white hover:bg-black font-bold text-xs tracking-widest uppercase rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Document</span>
                </button>
                <button
                  onClick={() => setShowPdfModal(false)}
                  className="flex-1 py-3.5 bg-transparent border border-gray-300 hover:bg-gray-50 text-gray-600 font-bold text-xs tracking-widest uppercase rounded-xl cursor-pointer"
                >
                  Close Preview
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
