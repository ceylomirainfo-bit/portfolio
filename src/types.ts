/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  ingredients: string;
  origin: string;
  weight: string; // e.g., "100g, 250g, 500g"
  variants: string[]; // e.g., ["Whole", "Powdered", "Coarse"]
  price: number;
  currency: string; // e.g., "USD", "EUR", "LKR"
  images: string[]; // Image URLs or Base64 data
  barcode: string;
  qrCode: string;
  sku: string;
  stock: number;
  shelfLife: string;
  storageInstructions: string;
  certifications: string[]; // e.g., ["USDA Organic", "Fairtrade", "ISO 22000"]
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
  specifications: { [key: string]: string }; // e.g., "Grade": "Alba", "Moisture": "<12%"
  healthBenefits: string[];
  cookingUses: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface CompanyDetails {
  vision: string;
  mission: string;
  history: string;
  coreValues: { title: string; desc: string }[];
  qualityCommitment: string;
  exportMarkets: string[];
  timeline: { year: string; title: string; desc: string }[];
  gallery: { url: string; title: string }[];
}

export interface ContactDetails {
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  address: string;
  socials: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    tiktok?: string;
    twitter?: string;
  };
}

export interface Certification {
  id: string;
  name: string;
  authority: string;
  year: string;
  description: string;
  icon: string;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  language: 'en' | 'si' | 'ta' | 'de';
  currency: 'USD' | 'EUR' | 'GBP' | 'LKR';
  notificationsEnabled: boolean;
}

export type AppView =
  | 'splash'
  | 'home'
  | 'categories'
  | 'products'
  | 'details'
  | 'company'
  | 'settings'
  | 'contact'
  | 'admin'
  | 'sommelier';
