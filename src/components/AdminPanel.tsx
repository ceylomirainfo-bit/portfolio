/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, KeyRound, AlertTriangle, Trash2, Edit, Copy, Plus, FileSpreadsheet, Download, RefreshCw, Upload, CheckCircle, BarChart3, Database } from 'lucide-react';
import { Product, Category, AppSettings } from '../types';
import { DEFAULT_CATEGORIES, DEFAULT_PRODUCTS } from '../data/defaultProducts';

interface AdminPanelProps {
  products: Product[];
  setProducts: (prods: Product[]) => void;
  categories: Category[];
  setCategories: (cats: Category[]) => void;
  settings: AppSettings;
}

export default function AdminPanel({
  products,
  setProducts,
  categories,
  setCategories,
  settings,
}: AdminPanelProps) {
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');

  // CRUD & Management state
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'categories' | 'database'>('analytics');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [showAddProdModal, setShowAddProdModal] = useState(false);
  const [showAddCatModal, setShowAddCatModal] = useState(false);
  const [importJsonText, setImportJsonText] = useState('');
  const [dbStatusMsg, setDbStatusMsg] = useState('');

  // Form states for new product
  const [prodForm, setProdForm] = useState<Partial<Product>>({
    name: '',
    category: categories[0]?.id || '',
    description: '',
    ingredients: '',
    origin: 'Matale, Sri Lanka',
    weight: '100g, 250g',
    variants: ['Whole', 'Powdered'],
    price: 15.00,
    sku: 'CEY-NEW-001',
    stock: 100,
    shelfLife: '24 Months',
    storageInstructions: 'Store airtight in a cool, dry sanctuary.',
    certifications: ['USDA Organic', 'Fairtrade'],
    isFeatured: false,
    specifications: { 'Grade': 'A', 'Moisture': '<12%' },
    healthBenefits: ['Antioxidant properties'],
    cookingUses: ['Gourmet seasoning'],
    images: ['https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=600']
  });

  // Form states for new category
  const [catForm, setCatForm] = useState<Partial<Category>>({
    name: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=600'
  });

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Master premium passcode
    if (passcode === 'CEYVANA2026') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid Master Passcode. Please trace credentials or use: CEYVANA2026');
    }
  };

  // Analytics helper calculations
  const totalValuation = products.reduce((acc, curr) => acc + (curr.price * curr.stock), 0);
  const totalStockCount = products.reduce((acc, curr) => acc + curr.stock, 0);
  const lowStockItems = products.filter((p) => p.stock < 30);

  // CRUD operations
  const handleAddProduct = () => {
    const newId = `p-${Date.now()}`;
    const productToAdd: Product = {
      ...(prodForm as Product),
      id: newId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updated = [productToAdd, ...products];
    setProducts(updated);
    localStorage.setItem('ceyvana_products', JSON.stringify(updated));
    setShowAddProdModal(false);
    setDbStatusMsg('Product added successfully!');
    setTimeout(() => setDbStatusMsg(''), 3000);
  };

  const handleSaveEditProduct = () => {
    if (!editingProduct) return;
    const updatedProds = products.map((p) => {
      if (p.id === editingProduct.id) {
        return {
          ...editingProduct,
          updatedAt: new Date().toISOString()
        };
      }
      return p;
    });
    setProducts(updatedProds);
    localStorage.setItem('ceyvana_products', JSON.stringify(updatedProds));
    setEditingProduct(null);
    setDbStatusMsg('Product changes saved successfully.');
    setTimeout(() => setDbStatusMsg(''), 3000);
  };

  const handleDeleteProduct = (id: string) => {
    if (!window.confirm('Are you absolutely sure you want to delete this exquisite crop?')) return;
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    localStorage.setItem('ceyvana_products', JSON.stringify(updated));
    setDbStatusMsg('Product deleted successfully.');
    setTimeout(() => setDbStatusMsg(''), 3000);
  };

  const handleDuplicateProduct = (p: Product) => {
    const dup: Product = {
      ...p,
      id: `p-${Date.now()}`,
      name: `${p.name} - Duplicate`,
      sku: `${p.sku}-DUP`,
      stock: p.stock,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updated = [dup, ...products];
    setProducts(updated);
    localStorage.setItem('ceyvana_products', JSON.stringify(updated));
    setDbStatusMsg(`Duplicated ${p.name} successfully.`);
    setTimeout(() => setDbStatusMsg(''), 3000);
  };

  // Category CRUD
  const handleAddCategory = () => {
    const newId = `cat-${Date.now()}`;
    const catToAdd: Category = {
      ...(catForm as Category),
      id: newId
    };
    const updated = [...categories, catToAdd];
    setCategories(updated);
    localStorage.setItem('ceyvana_categories', JSON.stringify(updated));
    setShowAddCatModal(false);
    setDbStatusMsg('Category added successfully.');
    setTimeout(() => setDbStatusMsg(''), 3000);
  };

  const handleSaveEditCategory = () => {
    if (!editingCategory) return;
    const updatedCats = categories.map((c) => (c.id === editingCategory.id ? editingCategory : c));
    setCategories(updatedCats);
    localStorage.setItem('ceyvana_categories', JSON.stringify(updatedCats));
    setEditingCategory(null);
    setDbStatusMsg('Category saved.');
    setTimeout(() => setDbStatusMsg(''), 3000);
  };

  const handleDeleteCategory = (id: string) => {
    if (!window.confirm('Are you sure? Products assigned to this category will become unassigned.')) return;
    const updated = categories.filter((c) => c.id !== id);
    setCategories(updated);
    localStorage.setItem('ceyvana_categories', JSON.stringify(updated));
    setDbStatusMsg('Category deleted.');
    setTimeout(() => setDbStatusMsg(''), 3000);
  };

  // Backup & Import
  const handleDownloadBackup = () => {
    const backupObj = {
      products,
      categories,
      version: '1.0.0',
      timestamp: new Date().toISOString()
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupObj, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', `ceyvana_portfolio_backup_${Date.now()}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
  };

  const handleImportBackup = () => {
    try {
      const parsed = JSON.parse(importJsonText);
      if (parsed.products && Array.isArray(parsed.products) && parsed.categories && Array.isArray(parsed.categories)) {
        setProducts(parsed.products);
        setCategories(parsed.categories);
        localStorage.setItem('ceyvana_products', JSON.stringify(parsed.products));
        localStorage.setItem('ceyvana_categories', JSON.stringify(parsed.categories));
        setImportJsonText('');
        setDbStatusMsg('Backup imported successfully! Database overridden.');
        setTimeout(() => setDbStatusMsg(''), 4000);
      } else {
        alert('Invalid schema! The JSON must contain products and categories arrays.');
      }
    } catch (err: any) {
      alert('Failed to parse JSON backup: ' + err.message);
    }
  };

  const handleResetDefaults = () => {
    if (!window.confirm('Are you sure you want to reset all products and categories back to factory seed defaults? All custom edits will be lost.')) return;
    setProducts(DEFAULT_PRODUCTS);
    setCategories(DEFAULT_CATEGORIES);
    localStorage.setItem('ceyvana_products', JSON.stringify(DEFAULT_PRODUCTS));
    localStorage.setItem('ceyvana_categories', JSON.stringify(DEFAULT_CATEGORIES));
    setDbStatusMsg('Restored default Ceylon Spices catalog.');
    setTimeout(() => setDbStatusMsg(''), 4000);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center py-16 bg-transparent">
        <div className={`p-8 sm:p-12 rounded-3xl border max-w-md w-full text-center shadow-2xl transition-all duration-300 ${
          settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
        }`}>
          <div className="p-4 bg-[#D4AF37]/15 rounded-full w-fit mx-auto mb-6 text-[#D4AF37]">
            <Shield className="w-10 h-10 animate-pulse" />
          </div>
          <h2 className="font-serif text-2xl font-bold mb-2">Admin Gatekeeper</h2>
          <p className="text-xs text-gray-400 mb-8 leading-relaxed">
            Enter the authorized administrator passcode to manage spice specifications, add single estate categories, and execute inventory JSON syncs.
          </p>

          <form onSubmit={handleAuth} className="space-y-4">
            <div className="relative">
              <input
                type="password"
                placeholder="Admin Passcode..."
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className={`w-full py-3 pl-11 pr-4 rounded-xl border text-xs focus:outline-none transition-all ${
                  settings.theme === 'dark'
                    ? 'bg-white/5 border-white/10 text-white focus:border-[#D4AF37]'
                    : 'bg-white/60 border-white/45 text-gray-800 focus:border-[#AA7C11]'
                }`}
              />
              <KeyRound className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-3.5" />
            </div>

            {authError && (
              <div className="text-[10px] text-red-400 font-semibold text-left leading-relaxed flex gap-1.5 items-start mt-2">
                <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black text-xs tracking-widest font-bold uppercase transition-all shadow-md hover:shadow-lg cursor-pointer"
            >
              Unlock Portal
            </button>
          </form>

          <div className="text-[10px] font-mono text-gray-400 mt-8">
            Default Passcode: <span className="text-[#D4AF37] font-bold select-all">CEYVANA2026</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Admin Header with database status alerts */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] font-bold block mb-1">
              Sovereign Console
            </span>
            <h1 className="font-serif text-3xl font-bold tracking-tight">Administrative Control Panel</h1>
          </div>
          
          <div className="flex items-center gap-3">
            {dbStatusMsg && (
              <div className="text-xs bg-[#1B4332]/50 border border-[#D4AF37]/50 text-white py-2 px-4 rounded-xl flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
                <span>{dbStatusMsg}</span>
              </div>
            )}
            <button
              onClick={handleResetDefaults}
              className="px-4 py-2 bg-red-950/40 text-red-400 border border-red-900/50 hover:bg-red-900 hover:text-white transition-all text-xs font-bold rounded-lg cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset defaults</span>
            </button>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-4 border-b border-[#1B4332]/25 mb-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`pb-3 text-xs uppercase tracking-widest font-bold flex items-center gap-2 cursor-pointer ${
              activeTab === 'analytics' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]' : 'text-gray-400'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Dashboard Analytics</span>
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`pb-3 text-xs uppercase tracking-widest font-bold flex items-center gap-2 cursor-pointer ${
              activeTab === 'products' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]' : 'text-gray-400'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Manage Products ({products.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className={`pb-3 text-xs uppercase tracking-widest font-bold flex items-center gap-2 cursor-pointer ${
              activeTab === 'categories' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]' : 'text-gray-400'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Manage Categories ({categories.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('database')}
            className={`pb-3 text-xs uppercase tracking-widest font-bold flex items-center gap-2 cursor-pointer ${
              activeTab === 'database' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]' : 'text-gray-400'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Backup & JSON Sync</span>
          </button>
        </div>

        {/* Tab 1: Dashboard Analytics */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className={`p-6 rounded-2xl border shadow-lg transition-all duration-300 ${settings.theme === 'dark' ? 'bg-glass border-white/5 text-white' : 'bg-glass-light border-white/45 text-gray-800'}`}>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono block">Estimated Valuation</span>
                <span className="text-3xl font-serif font-bold text-[#D4AF37] block mt-1">${totalValuation.toLocaleString()}</span>
                <p className="text-[10px] text-gray-500 mt-2">Based on current pricing and stock counts.</p>
              </div>

              <div className={`p-6 rounded-2xl border shadow-lg transition-all duration-300 ${settings.theme === 'dark' ? 'bg-glass border-white/5 text-white' : 'bg-glass-light border-white/45 text-gray-800'}`}>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono block">Total Spice Stock</span>
                <span className={`text-3xl font-serif font-bold block mt-1 ${settings.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{totalStockCount.toLocaleString()} units</span>
                <p className="text-[10px] text-gray-500 mt-2">In high-altitude climate dryhouses.</p>
              </div>

              <div className={`p-6 rounded-2xl border shadow-lg transition-all duration-300 ${settings.theme === 'dark' ? 'bg-glass border-white/5 text-white' : 'bg-glass-light border-white/45 text-gray-800'}`}>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono block">Featured Harvests</span>
                <span className={`text-3xl font-serif font-bold block mt-1 ${settings.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{products.filter((p) => p.isFeatured).length} Spices</span>
                <p className="text-[10px] text-gray-500 mt-2">Visible on Ceyvana main carousel.</p>
              </div>

              <div className={`p-6 rounded-2xl border shadow-lg transition-all duration-300 ${settings.theme === 'dark' ? 'bg-glass border-white/5 text-white' : 'bg-glass-light border-white/45 text-gray-800'}`}>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono block">Low Stock Warns</span>
                <span className={`text-3xl font-serif font-bold block mt-1 ${lowStockItems.length > 0 ? 'text-amber-500' : 'text-green-400'}`}>
                  {lowStockItems.length} Alarms
                </span>
                <p className="text-[10px] text-gray-500 mt-2">Inventory below 30 units.</p>
              </div>

            </div>

            {/* Low stock table alerts */}
            {lowStockItems.length > 0 && (
              <div className={`p-6 rounded-2xl border ${
                settings.theme === 'dark' ? 'bg-[#0D241C] border-amber-900/50' : 'bg-amber-50/70 border-amber-200'
              }`}>
                <div className="flex gap-2 items-center mb-4 text-amber-500">
                  <AlertTriangle className="w-5 h-5" />
                  <h3 className="font-bold text-xs uppercase tracking-widest font-mono">Restock Warnings Triggered</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-gray-200/20 text-gray-400 uppercase">
                        <th className="pb-2">Spice Name</th>
                        <th className="pb-2">SKU</th>
                        <th className="pb-2">Category</th>
                        <th className="pb-2">Remaining Stock</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lowStockItems.map((p) => (
                        <tr key={p.id} className="border-b border-gray-200/10">
                          <td className="py-2.5 font-bold">{p.name}</td>
                          <td className="py-2.5 font-mono text-gray-400">{p.sku}</td>
                          <td className="py-2.5">{p.category}</td>
                          <td className="py-2.5 text-amber-500 font-bold">{p.stock} Left</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Manage Products */}
        {activeTab === 'products' && (
          <div className="space-y-6 text-left">
            <div className="flex justify-between items-center">
              <h3 className="font-serif text-xl font-bold">Spices Database</h3>
              <button
                onClick={() => setShowAddProdModal(true)}
                className="px-4 py-2 bg-[#D4AF37] text-black hover:bg-white text-xs font-bold uppercase rounded-lg cursor-pointer flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Spice</span>
              </button>
            </div>

            {/* Product Table */}
            <div className={`rounded-2xl border overflow-hidden shadow-2xl transition-all duration-300 ${
              settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
            }`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className={`border-b uppercase font-mono text-gray-400 ${settings.theme === 'dark' ? 'bg-black/20' : 'bg-gray-50'}`}>
                      <th className="p-4">Crop Name</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">SKU</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Stock</th>
                      <th className="p-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/10">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <img src={p.images[0]} alt={p.name} className="w-9 h-9 object-cover rounded-lg border border-[#1B4332]/20" />
                          <div>
                            <span className="font-bold block text-sm">{p.name}</span>
                            <span className="text-[10px] text-gray-400 block font-mono">{p.origin.split(',')[0]}</span>
                          </div>
                        </td>
                        <td className="p-4 font-semibold text-gray-400">
                          {categories.find((c) => c.id === p.category)?.name || p.category}
                        </td>
                        <td className="p-4 font-mono text-gray-400">{p.sku}</td>
                        <td className="p-4 font-bold text-[#D4AF37]">${p.price.toFixed(2)}</td>
                        <td className="p-4">
                          <span className={`font-bold ${
                            p.stock < 30
                              ? 'text-amber-500'
                              : settings.theme === 'dark' ? 'text-gray-200' : 'text-gray-750'
                          }`}>
                            {p.stock} units
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => setEditingProduct(p)}
                              className="p-2 border rounded-lg hover:text-[#D4AF37] hover:border-[#D4AF37]/50"
                              title="Edit specifications"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDuplicateProduct(p)}
                              className="p-2 border rounded-lg hover:text-green-400 hover:border-green-400/50"
                              title="Duplicate Crop"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-2 border rounded-lg text-red-500 hover:bg-red-500/10 hover:border-red-500/40"
                              title="Delete Crop"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Manage Categories */}
        {activeTab === 'categories' && (
          <div className="space-y-6 text-left">
            <div className="flex justify-between items-center">
              <h3 className="font-serif text-xl font-bold">Single Estate Vault Classifications</h3>
              <button
                onClick={() => setShowAddCatModal(true)}
                className="px-4 py-2 bg-[#D4AF37] text-black hover:bg-white text-xs font-bold uppercase rounded-lg cursor-pointer flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Category</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className={`p-6 rounded-2xl border flex gap-4 justify-between items-start shadow-xl transition-all duration-300 ${
                    settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'
                  }`}
                >
                  <div className="flex gap-4">
                    <img src={cat.image} alt={cat.name} className="w-16 h-16 object-cover rounded-xl" />
                    <div>
                      <h4 className="font-serif text-lg font-bold">{cat.name}</h4>
                      <p className="text-xs text-gray-400 mt-1 line-clamp-2 leading-relaxed">{cat.description}</p>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <button
                      onClick={() => setEditingCategory(cat)}
                      className="p-2 border rounded-lg hover:text-[#D4AF37]"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(cat.id)}
                      className="p-2 border rounded-lg text-red-500 hover:bg-red-500/10 hover:border-transparent"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Database Sync & JSON backup */}
        {activeTab === 'database' && (
          <div className="space-y-8 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Backups trigger */}
              <div className={`p-8 rounded-2xl border shadow-xl transition-all duration-300 ${settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'}`}>
                <div className="p-3 bg-[#D4AF37]/15 rounded-xl w-fit mb-6 text-[#D4AF37]">
                  <Download className="w-6 h-6 animate-pulse" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">Export Local Catalog Backup</h3>
                <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                  Download all custom edits, duplicated crops, stock values, and category matrices as a physical `.json` backup file for storage.
                </p>
                <button
                  onClick={handleDownloadBackup}
                  className="px-6 py-3 bg-[#D4AF37] hover:bg-white text-black text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer flex items-center gap-2 shadow"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Backup File (JSON)</span>
                </button>
              </div>

              {/* Import sync trigger */}
              <div className={`p-8 rounded-2xl border shadow-xl transition-all duration-300 ${settings.theme === 'dark' ? 'bg-glass border-white/5' : 'bg-glass-light border-white/45'}`}>
                <div className="p-3 bg-green-500/15 rounded-xl w-fit mb-6 text-green-400">
                  <Upload className="w-6 h-6 animate-bounce" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">Import & Sync JSON Catalog</h3>
                <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                  Paste the content of a previously exported Ceyvana backup JSON file below to override the local database catalog instantly.
                </p>

                <textarea
                  placeholder="Paste JSON content here..."
                  rows={4}
                  value={importJsonText}
                  onChange={(e) => setImportJsonText(e.target.value)}
                  className={`w-full p-4 rounded-xl border text-xs font-mono mb-4 focus:outline-none transition-all ${
                    settings.theme === 'dark'
                      ? 'bg-white/5 border-white/10 text-white focus:border-[#D4AF37] focus:bg-white/10'
                      : 'bg-white/60 border-white/45 text-gray-800 focus:border-[#AA7C11] focus:bg-white/95'
                  }`}
                />

                <button
                  onClick={handleImportBackup}
                  disabled={!importJsonText.trim()}
                  className="px-6 py-3 bg-[#1B4332] border border-[#D4AF37]/50 text-white disabled:opacity-40 hover:bg-[#D4AF37] hover:text-black transition-all text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  <span>Over-write Local Database</span>
                </button>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* Editing product dialog */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4">
          <div className={`p-8 rounded-3xl border max-w-xl w-full text-left max-h-[90vh] overflow-y-auto ${
            settings.theme === 'dark' ? 'bg-[#081c15] border-[#1B4332]' : 'bg-white border-gray-200 shadow-xl'
          }`}>
            <h3 className="font-serif text-2xl font-bold mb-4">Edit Product Specifications</h3>
            
            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-gray-400 uppercase tracking-wide block mb-1">Product Name</label>
                <input
                  type="text"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full p-3 border rounded-lg bg-transparent text-white border-gray-200/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-gray-400 uppercase tracking-wide block mb-1">Price (USD)</label>
                  <input
                    type="number"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                    className="w-full p-3 border rounded-lg bg-transparent text-white border-gray-200/20"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-400 uppercase tracking-wide block mb-1">Available Stock</label>
                  <input
                    type="number"
                    value={editingProduct.stock}
                    onChange={(e) => setEditingProduct({ ...editingProduct, stock: parseInt(e.target.value) || 0 })}
                    className="w-full p-3 border rounded-lg bg-transparent text-white border-gray-200/20"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-gray-400 uppercase tracking-wide block mb-1">Ingredients</label>
                <textarea
                  value={editingProduct.ingredients}
                  onChange={(e) => setEditingProduct({ ...editingProduct, ingredients: e.target.value })}
                  rows={2}
                  className="w-full p-3 border rounded-lg bg-transparent text-white border-gray-200/20"
                />
              </div>

              <div>
                <label className="font-bold text-gray-400 uppercase tracking-wide block mb-1">Description</label>
                <textarea
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  rows={3}
                  className="w-full p-3 border rounded-lg bg-transparent text-white border-gray-200/20"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSaveEditProduct}
                className="flex-1 py-3 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer"
              >
                Save Changes
              </button>
              <button
                onClick={() => setEditingProduct(null)}
                className="flex-1 py-3 border border-gray-300 text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddProdModal && (
        <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4">
          <div className={`p-8 rounded-3xl border max-w-xl w-full text-left max-h-[90vh] overflow-y-auto ${
            settings.theme === 'dark' ? 'bg-[#081c15] border-[#1B4332]' : 'bg-white border-gray-200'
          }`}>
            <h3 className="font-serif text-2xl font-bold mb-4">Add Premium Ceylon Crop</h3>
            
            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-gray-400 block mb-1">Crop Name</label>
                <input
                  type="text"
                  placeholder="e.g. Ceyvana Golden Turmeric"
                  value={prodForm.name}
                  onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                  className="w-full p-3 border rounded-lg bg-transparent border-gray-200/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-gray-400 block mb-1">Price ($)</label>
                  <input
                    type="number"
                    value={prodForm.price}
                    onChange={(e) => setProdForm({ ...prodForm, price: parseFloat(e.target.value) || 0 })}
                    className="w-full p-3 border rounded-lg bg-transparent border-gray-200/20"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-400 block mb-1">Stock</label>
                  <input
                    type="number"
                    value={prodForm.stock}
                    onChange={(e) => setProdForm({ ...prodForm, stock: parseInt(e.target.value) || 0 })}
                    className="w-full p-3 border rounded-lg bg-transparent border-gray-200/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-gray-400 block mb-1">SKU Code</label>
                  <input
                    type="text"
                    value={prodForm.sku}
                    onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })}
                    className="w-full p-3 border rounded-lg bg-transparent border-gray-200/20"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-400 block mb-1">Category</label>
                  <select
                    value={prodForm.category}
                    onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                    className="w-full p-3 border rounded-lg bg-[#081c15] text-white border-gray-200/20"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-gray-400 block mb-1">Description</label>
                <textarea
                  placeholder="Tell the story of this single origin harvest..."
                  value={prodForm.description}
                  onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
                  rows={3}
                  className="w-full p-3 border rounded-lg bg-transparent border-gray-200/20"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleAddProduct}
                className="flex-1 py-3 bg-[#D4AF37] text-black text-xs font-bold uppercase rounded-xl cursor-pointer"
              >
                Incorporate Spice
              </button>
              <button
                onClick={() => setShowAddProdModal(false)}
                className="flex-1 py-3 border border-gray-300 text-xs font-bold uppercase rounded-xl cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
