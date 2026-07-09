/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Category, CompanyDetails, Certification, ContactDetails } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'cat-spices',
    name: 'Single Estate Spices',
    description: 'Unblended, single-origin spices harvested from sustainable family farms across Sri Lanka.',
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'cat-blends',
    name: 'Artisanal Spice Blends',
    description: 'Exclusive recipes curated by master spice roasters, combining traditional secrets with contemporary tastes.',
    image: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'cat-herbs',
    name: 'Organic Herbals & Infusions',
    description: 'Hand-picked herbal leaves and flowers dried in climate-controlled facilities to preserve volatile oils.',
    image: 'https://images.unsplash.com/photo-1514733670139-4d87a19bc157?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'cat-gifts',
    name: 'Luxury Collector Sets',
    description: 'Bespoke spice humidor sets, hand-crafted wooden caskets, and bespoke gift boxes designed for connoisseurs.',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&q=80&w=600',
  }
];

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'p-cinnamon-alba',
    name: 'Ceyvana Alba Ceylon Cinnamon',
    category: 'cat-spices',
    description: 'The highest premium grade of pure Ceylon Cinnamon (Cinnamomum verlanicum).alba features extremely thin quills, hand-scraped and carefully rolled by multi-generational artisans. Known for its highly complex, sweet, and delicate flavor profile with citrus and floral undertones.',
    ingredients: '100% Organic Alba Grade Ceylon Cinnamon',
    origin: 'Southern Province, Sri Lanka (Matara Estate)',
    weight: '50g, 100g, 250g',
    variants: ['Alba Quills', 'Micro-ground Powder'],
    price: 34.00,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1509358740172-6401c2936b5c?auto=format&fit=crop&q=80&w=600'
    ],
    barcode: 'CEY-CIN-ALB-100',
    qrCode: 'https://ceyvana.com/products/cinnamon-alba',
    sku: 'CEY-CIN-ALB-100',
    stock: 145,
    shelfLife: '24 Months',
    storageInstructions: 'Store in a cool, dry place away from direct sunlight in an airtight container.',
    certifications: ['USDA Organic', 'EU Organic', 'Fairtrade', 'ISO 22000'],
    isFeatured: true,
    createdAt: '2026-01-10T12:00:00Z',
    updatedAt: '2026-06-01T15:30:00Z',
    specifications: {
      'Grade': 'Alba (Premium Supreme)',
      'Moisture Content': '11.4%',
      'Volatile Oil Content': '2.1% v/w',
      'Coumarin Level': '<0.004% (Ultra Safe)',
      'Aroma': 'Exquisite, Sweet-woodsy, Cinnamon-aldehyde'
    },
    healthBenefits: [
      'Rich in high-potency antioxidants protecting body cells from oxidative damage',
      'Naturally assists in stabilizing blood sugar and improves insulin sensitivity',
      'Possesses powerful natural anti-inflammatory and microbial property defenses'
    ],
    cookingUses: [
      'Grate over morning espresso or luxury hot chocolates for warm, fragrant depth',
      'Include a whole quillet in delicate slow-cook lamb tagines or cardamom basmati rices',
      'Enhance poached pears, spiced apple crumbles, and traditional French pastries'
    ]
  },
  {
    id: 'p-cardamom-green',
    name: 'Ceyvana Knuckles Range Green Cardamom',
    category: 'cat-spices',
    description: 'Harvested from our single estates located in the high-altitude, cloud-forested Knuckles Mountain Range of Sri Lanka. Hand-picked at peak maturity and shadow-dried to retain an intense, vibrant green hue and maximum camphoraceous sweetness.',
    ingredients: '100% Whole Green Cardamom Pods',
    origin: 'Matale Highlands, Sri Lanka (Knuckles Valley)',
    weight: '40g, 80g, 200g',
    variants: ['Jumbo Pods', 'Cracked Seeds'],
    price: 28.50,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1544601283-825a57cca57e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1599940824419-7ec794a32f91?auto=format&fit=crop&q=80&w=600'
    ],
    barcode: 'CEY-CAR-KNU-080',
    qrCode: 'https://ceyvana.com/products/cardamom-green',
    sku: 'CEY-CAR-KNU-080',
    stock: 92,
    shelfLife: '18 Months',
    storageInstructions: 'Store in an airtight ceramic or violet-glass jar to preserve the volatile essential oils.',
    certifications: ['USDA Organic', 'EU Organic', 'Fairtrade'],
    isFeatured: true,
    createdAt: '2026-01-15T14:30:00Z',
    updatedAt: '2026-05-20T09:15:00Z',
    specifications: {
      'Pod Size': '8mm - 10mm (Jumbo Elite)',
      'Moisture Content': '9.8%',
      'Volatile Oil Content': '4.8% v/w (Extra High)',
      'Color Grade': 'Deep Emerald Green',
      'Processing': 'Shadow Temperature-controlled Drying'
    },
    healthBenefits: [
      'Supports healthy digestion, alleviating bloating and naturally soothing acidity',
      'Enhances oral hygiene, acting as a natural breath purifier and antiseptic',
      'Helps detoxify the kidneys and promotes healthy blood pressure cycles'
    ],
    cookingUses: [
      'Crush whole pods slightly to infuse premium botanical gin, teas, or wellness infusions',
      'Ground fresh for gourmet Scandinavian cardamom buns or rich Indian kheer desserts',
      'Toss whole pods into spicy wild mushroom broths and rich coconut curries'
    ]
  },
  {
    id: 'p-cloves-handpicked',
    name: 'Ceyvana Crimson Hill Dried Cloves',
    category: 'cat-spices',
    description: 'Sourced from spice woodlands situated on Sri Lanka’s lush Crimson Hills, these cloves are entirely hand-harvested when they are bright pink and before they bloom. Sundried with meticulous attention to preserve their large flower-buds and dense volatile oil pockets.',
    ingredients: '100% Hand-Picked Sri Lankan Cloves',
    origin: 'Kandy, Sri Lanka (Crimson Hills)',
    weight: '50g, 100g',
    variants: ['Whole Buds'],
    price: 19.00,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=600'
    ],
    barcode: 'CEY-CLV-KAN-100',
    qrCode: 'https://ceyvana.com/products/cloves-handpicked',
    sku: 'CEY-CLV-KAN-100',
    stock: 120,
    shelfLife: '24 Months',
    storageInstructions: 'Keep in dry, dark surroundings, tightly sealed to prevent moisture ingress.',
    certifications: ['USDA Organic', 'ISO 22000'],
    isFeatured: false,
    createdAt: '2026-02-01T11:00:00Z',
    updatedAt: '2026-06-10T14:20:00Z',
    specifications: {
      'Oil Content': '19.5% Eugenol-dense (World Leading)',
      'Grade': 'Hand-picked Selection No.1',
      'Head Completeness': '>98% Complete Cloves',
      'Moisture': '10.5%'
    },
    healthBenefits: [
      'Improves liver cell function and lowers high-density inflammatory markers',
      'Historically revered for localized pain relief and severe toothache remedy',
      'Incredibly high ORAC rating for anti-aging skin defense mechanisms'
    ],
    cookingUses: [
      'Stud baked glazed ham or rich roasted squashes with cloves for savory clove-warmth',
      'Stir a few whole cloves into classic mulled wine or spiced cider batches',
      'An essential element when preparing authentic Biryani rice and stock reductions'
    ]
  },
  {
    id: 'p-pepper-black',
    name: 'Ceyvana High-Piperine Black Pepper',
    category: 'cat-spices',
    description: 'Ceylon Black Pepper is celebrated globally for its unmatched heat and medicinal value. Our pepper has a piperine concentration exceeding 7%, which is double the average found in ordinary peppers. Cold-milled or kept whole, it releases a robust, woody flavor backed by a hot citrus kick.',
    ingredients: '100% Premium Whole Black Peppercorns',
    origin: 'Sabargamuwa, Sri Lanka',
    weight: '80g, 150g, 400g',
    variants: ['Tellicherry-grade Whole', 'Coarse Cracked'],
    price: 16.50,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1514733670139-4d87a19bc157?auto=format&fit=crop&q=80&w=600'
    ],
    barcode: 'CEY-PEP-SAB-150',
    qrCode: 'https://ceyvana.com/products/pepper-black',
    sku: 'CEY-PEP-SAB-150',
    stock: 210,
    shelfLife: '36 Months',
    storageInstructions: 'Grind fresh on demand inside ceramic millheads for optimal aromatic release.',
    certifications: ['USDA Organic', 'EU Organic', 'Fairtrade', 'HACCP'],
    isFeatured: true,
    createdAt: '2026-02-10T10:45:00Z',
    updatedAt: '2026-07-02T16:10:00Z',
    specifications: {
      'Piperine Level': '7.4% (Ultra High Pungency)',
      'Density': '570 g/l (Heavy Bold)',
      'Moisture': '11.0%',
      'Color': 'Deep Charcoal Black'
    },
    healthBenefits: [
      'Boosts nutrient absorption (especially curcumin from Turmeric) up to 2000%',
      'Acts as a strong fat-burning metabolic stimulator and thermogenic agent',
      'Enhances cognitive brain function and sharpens nervous system responsiveness'
    ],
    cookingUses: [
      'Coarsely crack over prime seared wagyu steaks or wild grilled salmon fillets',
      'Add whole corn berries to spiced brining liquids, broths, and pickling recipes',
      'Freshly ground for gourmet Italian Cacio e Pepe or French au poivre sauces'
    ]
  },
  {
    id: 'p-blend-royal',
    name: 'Ceyvana Royal Jaffna Curry Powder',
    category: 'cat-blends',
    description: 'An exquisite heirloom family blend originating from Northern Sri Lanka. Formulated using 14 premium single-estate dry-roasted spices, including toasted coriander, sweet fennel, green cardamom, crimson cloves, and sundried red chillies. Complex, full-bodied spice heat with savory richness.',
    ingredients: 'Coriander, Cumin, Fennel, Cardamom, Cloves, Alba Cinnamon, Black Pepper, Red Chilli, Curry Leaves, Pandan Leaves, Turmeric, Mustard, Fenugreek, Ginger',
    origin: 'Northern Province, Sri Lanka (Jaffna Heritage)',
    weight: '100g, 250g',
    variants: ['Traditional Dry Roasted', 'Mild Aromatic'],
    price: 24.00,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=600'
    ],
    barcode: 'CEY-BLE-JAF-100',
    qrCode: 'https://ceyvana.com/products/blend-royal',
    sku: 'CEY-BLE-JAF-100',
    stock: 75,
    shelfLife: '12 Months',
    storageInstructions: 'Maintain sealed inside double-gasket tin canisters to safeguard roasted top notes.',
    certifications: ['USDA Organic', 'EU Organic', 'HACCP'],
    isFeatured: true,
    createdAt: '2026-03-01T09:00:00Z',
    updatedAt: '2026-07-01T12:00:00Z',
    specifications: {
      'Ingredients': '14 Organic Spices (No Salt/MSG/Preservatives)',
      'Roast Level': 'Dark Artisan Roast (Deep Brown)',
      'Particle Size': 'Superfine Sifted'
    },
    healthBenefits: [
      'A powerful anti-inflammatory combination acting holistically on the gut',
      'Stimulates complete gastrointestinal enzyme secretion and nutrient transport',
      'Thermogenic elements support healthy immunity pathways and blood purity'
    ],
    cookingUses: [
      'An absolute necessity for Sri Lankan Jaffna Crab Curries or rich beef briskets',
      'Rub into young squashes or sweet potatoes roasted with organic coconut oil',
      'Sprinkle a pinch into slow-cooked dahl, lentil stews, or roasted chickpeas'
    ]
  },
  {
    id: 'p-gift-connoisseur',
    name: 'Ceyvana Imperial Spice Humidor Casket',
    category: 'cat-gifts',
    description: 'An ultimate collector’s masterpiece. Custom handcrafted from solid sustainably-sourced Ceylon Teak wood, lined with premium food-safe gold-plated airtight glass canisters. Features our four crown jewel spices: Alba Cinnamon, Green Cardamom, Dried Cloves, and High-Piperine Pepper, complete with a solid brass spice grinder spoon.',
    ingredients: 'Four Premium Spices (Cinnamon Alba, Jumbo Green Cardamom, Hand-picked Cloves, Tellicherry Black Pepper)',
    origin: 'Crafted in Colombo / Spices from Southern Highlands, Sri Lanka',
    weight: '4 x 50g Glass Canisters',
    variants: ['Standard Teak', 'Polished Ebony Limited Edition'],
    price: 185.00,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1544601283-825a57cca57e?auto=format&fit=crop&q=80&w=600'
    ],
    barcode: 'CEY-GIF-IMP-HUM',
    qrCode: 'https://ceyvana.com/products/gift-connoisseur',
    sku: 'CEY-GIF-IMP-HUM',
    stock: 18,
    shelfLife: '24 Months (Spices Refillable)',
    storageInstructions: 'Keep wood box polished with natural beeswax; glass vessels are dishwasher safe.',
    certifications: ['USDA Organic', 'Fairtrade', 'Handcrafted Artisan Certificate'],
    isFeatured: true,
    createdAt: '2026-04-10T16:00:00Z',
    updatedAt: '2026-06-25T11:45:00Z',
    specifications: {
      'Cabinetry Material': 'Salvaged Ceylon Teak and Solid Brass Fitments',
      'Vessel Lids': 'Double-gasket Vacuum Gold Finish',
      'Dimensions': '32cm x 15cm x 10cm',
      'Serial Number': 'Individually Engraved (e.g. CEY-2026-001)'
    },
    healthBenefits: [
      'Combines a complete spectrum of premium aromatic wellness benefits in one humidor',
      'Promotes psychological peace and kitchen joy through luxury sensory indulgence',
      'Provides high-potency organic defense elements from certified farms'
    ],
    cookingUses: [
      'The ultimate kitchen focal point and luxury culinary display piece for hosts',
      'An incredibly thoughtful heirloom gift for executive chefs or epicureans',
      'Refills are available on our private member portal'
    ]
  }
];

export const COMPANY_DETAILS: CompanyDetails = {
  vision: 'To establish Sri Lanka’s heritage spices as the pinnacle of luxury gastronomy globally, while preserving ancestral farming secrets and nurturing high-altitude ecosystems.',
  mission: 'To sustainably cultivate, ethically source, and masterfully craft the finest, single-estate organic spices, delivering uncompromised quality from Southern quills to the kitchens of Michelin-starred chefs.',
  history: 'Founded in the hills of Kandy, CEYVANA began as a collective of family-owned organic spice estates. Recognizing that industrial global spice traders commoditized and degraded the true value of Ceylon Cinnamon and Cardamom, we decided to separate ourselves. We built private climate-controlled dryhouses, invested in fairtrade wages, and curated specialized sorting lines, taking back our ancestral agricultural pride to deliver untampered, high-potency luxury spices direct to culinary collectors.',
  coreValues: [
    { title: 'Single Estate Purity', desc: 'We never mix crops. Every jar is traceable to its singular, high-altitude field of harvest.' },
    { title: 'Fairtrade Craftsmanship', desc: 'Our scrapers, pickers, and roasters are highly respected artisans paid 40% above fair wages.' },
    { title: 'Eco-Regeneration', desc: 'No synthetic fertilizers, pesticides, or chemicals are used. We utilize biodynamic composting.' },
    { title: ' Michelin-Grade Quality', desc: 'From quill thinness to piperine density, our standards match the highest expectations of executive chefs.' }
  ],
  qualityCommitment: 'Our laboratory conducts strict testing for volatile oil density, moisture content, microbiology, and pesticide residues. Every single batch is issued an individual tracking certificate of purity, confirming zero irradiation, zero synthetics, and 100% compliance with international luxury standards.',
  exportMarkets: ['United States', 'Germany', 'Japan', 'United Kingdom', 'France', 'Australia', 'Switzerland', 'United Arab Emirates'],
  timeline: [
    { year: '2019', title: 'The Collective Genesis', desc: 'Nine generational family spice farms in Kandy and Matara merge, creating Ceyvana.' },
    { year: '2021', title: 'Bio-Climate Dryhouses', desc: 'Built the first climate-controlled shadow-drying facility in Matale to prevent UV oil degradation.' },
    { year: '2023', title: 'USDA & EU Organic Certification', desc: 'Achieved full organic status for all single estates, setting the gold standard for pure soil.' },
    { year: '2025', title: 'Michelin Partnership', desc: 'Appointed as the official spice house for twelve multi-Michelin-starred dining groups across Europe.' },
    { year: '2026', title: 'The Digital Portfolio Launch', desc: 'Unveiling our high-end responsive portfolio client, giving global buyers direct digital access to limited harvest catalogs.' }
  ],
  gallery: [
    { url: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&q=80&w=800', title: 'Golden Cinnamon Peeling' },
    { url: 'https://images.unsplash.com/photo-1544601283-825a57cca57e?auto=format&fit=crop&q=80&w=800', title: 'Harvesting Emerald Cardamom' },
    { url: 'https://images.unsplash.com/photo-1514733670139-4d87a19bc157?auto=format&fit=crop&q=80&w=800', title: 'Climate-Controlled Sorting' },
    { url: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=800', title: 'Artisanal Roasting Oven' }
  ]
};

export const CONTACT_DETAILS: ContactDetails = {
  phone: '+94 81 223 4567',
  whatsapp: '+94 77 123 4567',
  email: 'connoisseur@ceyvana.com',
  website: 'https://ceyvana.com',
  address: 'Ceyvana Estates HQ, 18 Royal Palace Gardens, Kandy, Sri Lanka',
  socials: {
    facebook: 'https://facebook.com/ceyvana.spices',
    instagram: 'https://instagram.com/ceyvana.spices',
    linkedin: 'https://linkedin.com/company/ceyvana',
    tiktok: 'https://tiktok.com/@ceyvana.spices'
  }
};

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-usda',
    name: 'USDA National Organic Program',
    authority: 'United States Department of Agriculture',
    year: '2023',
    description: 'Certifies that our farming, soil management, and processing techniques are 100% organic, containing zero synthetic chemicals or genetically modified organisms.',
    icon: 'ShieldCheck'
  },
  {
    id: 'cert-eu',
    name: 'European Union Organic Certificate',
    authority: 'EU Control System for Organic Farming',
    year: '2023',
    description: 'Guarantees that Ceyvana spices meet the strict environmental and animal welfare regulations of the European Union, facilitating direct premium export access.',
    icon: 'Award'
  },
  {
    id: 'cert-iso',
    name: 'ISO 22000:2018 Food Safety',
    authority: 'SGS International Certification Services',
    year: '2024',
    description: 'The highest standard for international food hazard analysis and control. Confirms that our cleaning, sorting, grading, and sealing steps operate at hospital-clean levels.',
    icon: 'Globe'
  },
  {
    id: 'cert-fair',
    name: 'World Fair Trade Standard',
    authority: 'Fairtrade International',
    year: '2022',
    description: 'Ensures that 100% of our farmers and processing artisans work under safe, clean conditions with high guaranteed wages and local infrastructure development support.',
    icon: 'UserCheck'
  }
];
