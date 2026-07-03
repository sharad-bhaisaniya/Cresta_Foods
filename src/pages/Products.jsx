import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Import local product images
import whiteOnionFlakes from '../assets/images/white_onion_flakes.png';
import whiteOnionPowder from '../assets/images/white_onion_powder.png';
import whiteKibbledOnion from '../assets/images/white_kibbled_onion.png';
import whiteOnionChopped from '../assets/images/white_onion_chopped.png';
import whiteOnionMinced from '../assets/images/white_onion_minced.png';
import redOnionFlakes from '../assets/images/red_onion_flakes.png';
import redOnionPowder from '../assets/images/red_onion_powder.png';
import pinkOnionFlakes from '../assets/images/pink_onion_flakes.png';
import pinkOnionPowder from '../assets/images/pink_onion_powder.png';
import foodGuarGumPowder from '../assets/images/food_guar_gum_powder.png';
import industrialGuarGum from '../assets/images/industrial_guar_gum.png';
import guarMealKorma from '../assets/images/guar_meal_korma.png';
import guarMealChuri from '../assets/images/guar_meal_churi.png';

const CATEGORIES = [
  { id: 'white-onions', label: 'White Onions', color: 'text-slate-800', borderColor: 'border-slate-300', accent: 'bg-slate-100 border-slate-300 text-slate-800' },
  { id: 'red-pink-onions', label: 'Red & Pink Onions', color: 'text-rose-600', borderColor: 'border-rose-300', accent: 'bg-rose-50 border-rose-300 text-rose-700' },
  { id: 'guar-gum', label: 'Guar Gum Powders', color: 'text-emerald-600', borderColor: 'border-emerald-300', accent: 'bg-emerald-50 border-emerald-300 text-emerald-700' },
  { id: 'guar-meal', label: 'Guar Meal Feeds', color: 'text-amber-600', borderColor: 'border-amber-300', accent: 'bg-amber-50 border-amber-300 text-amber-700' }
];

const DEHYDRATED_ONION_COMMON_DESC = `At Cresta Foods, we export premium dehydrated onions sourced from India. Processed under controlled conditions, our range retains the natural flavor, aroma, and nutrients of fresh onions while ensuring a long shelf life.\n\nAvailable in White, Red, and Pink varieties, our shelf-stable ingredients come in multiple forms (Flakes, Powder, Kibbled, Chopped, Minced) with customizable cut sizes, mesh specifications, and packaging to meet global industry requirements.\n\n`;

export const PRODUCTS = [
  // White Onions
  {
    id: 1,
    categoryId: 'white-onions',
    slug: 'dehydrated-white-onion-flakes',
    image: whiteOnionFlakes,
    name: 'Dehydrated White Onion Flakes',
    desc: DEHYDRATED_ONION_COMMON_DESC + `1. White Onion Flakes\nCresta Foods offers premium-quality White Onion Flakes made from carefully selected fresh white onions that are hygienically dehydrated to less than 6% moisture, ensuring excellent shelf life while preserving their natural flavor and aroma, Cresta Foods provides Machine Clean and Sortex Grade White Onion Flakes with uncompromised quality, purity, and reliability to meet global industry requirements.`,
    apps: 'Food processing, soups, sauces, canned food, and fast food garnishing.',
    badges: ['FSSAI', 'HACCP', 'ISO 22000', 'BRCGS', 'Halal', 'Kosher', 'APEDA', 'COA (Per Batch)'],
    imageDesc: 'Clean, crispy, and sortex-clean creamy-white onion flakes on a dark background',
    specs: [
      { param: 'Origin', spec: 'India - Mahuva, Gujarat', method: '-' },
      { param: 'Cut Size', spec: '8-15mm / 15-20mm / As per buyer', method: 'Sieve Analysis' },
      { param: 'Color', spec: 'Creamy White to Light Beige', method: '-' },
      { param: 'Taste & Aroma', spec: 'Characteristic, Pungent, Free from off-odor', method: 'Organoleptic' },
      { param: 'Moisture', spec: 'Max 6.0%', method: 'Hot Air Oven Method' },
      { param: 'Shelf Life', spec: '24 Months', method: '-' }
    ],
    qualityStandardsDesc: '',
    techSpecDesc: `SPECIAL NOTE: Specifications may vary as per buyer requirements. ETO Treated / Steam Sterilized products can be provided upon request. Complete technical details and Certificate of Analysis (COA) will also be provided upon request.`,
    whyPartner: [],
    packagingAndStorage: null,
    whySource: []
  },
  {
    id: 2,
    categoryId: 'white-onions',
    slug: 'dehydrated-white-onion-powder',
    image: whiteOnionPowder,
    name: 'Dehydrated White Onion Powder',
    desc: DEHYDRATED_ONION_COMMON_DESC + `2. White Onion Powder\nDehydrated White Onion Powder is manufactured from selected fresh white onions of Mahuva origin. Onions are dehydrated and then finely ground to 80-100 mesh using stainless steel hammer mills with built-in cooling to preserve volatile flavor compounds. The result is a free-flowing, off-white powder with intense onion aroma that blends instantly into any formulation.`,
    apps: 'Seasoning mixes, ready-to-eat foods, soups, gravies, and marinades.',
    badges: ['FSSAI', 'HACCP', 'ISO 22000', 'BRCGS', 'Halal', 'Kosher', 'APEDA', 'COA'],
    imageDesc: 'Fine, free-flowing off-white onion powder in a transparent glass or ceramic bowl',
    specs: [
      { param: 'Appearance', spec: 'White to light cream, fine free-flowing powder', method: '-' },
      { param: 'Particle Size', spec: '80-100 Mesh, 95% pass through 100 mesh', method: 'Sieve Analysis' },
      { param: 'Color', spec: 'Off White Powder / Creamy White', method: '-' },
      { param: 'Taste & Aroma', spec: 'Characteristic, Pungent, Free from off-odor', method: 'Organoleptic' },
      { param: 'Moisture', spec: 'Max 6.0%', method: 'ISO 939. Low moisture prevents caking & microbial growth' },
      { param: 'Shelf Life', spec: '24 months', method: '-' }
    ],
    features: [
      'Ultra-Fine 80-100 Mesh: 95% passes through 100 mesh sieve. No gritty texture in final product',
      'Instant Solubility: Dissolves in 30 seconds in hot or cold water. Highest cold water soluble >80%',
      'Concentrated Flavor: Maximum surface area gives strongest pyruvate >10 umol/g',
      'Steam Sterilized Grade: TPC <10,000 cfu/g available. ETO-free for EU/USA baby food & pharma',
      'Anti-Caking Option: 2% Silicon Dioxide E551 added for free-flow in humid climates on request',
      'Highest Loadability: 27 MT per 40\' HC. Lowest freight cost per kg onion solids'
    ],
    qualityStandardsDesc: '',
    techSpecDesc: `SPECIAL NOTE: Specifications may vary as per buyer requirements. ETO Treated / Steam Sterilized products can be provided upon request. Complete technical details and Certificate of Analysis (COA) will also be provided upon request.`,
    whyPartner: [],
    packagingAndStorage: null,
    whySource: []
  },
  {
    id: 3,
    categoryId: 'white-onions',
    slug: 'dehydrated-white-kibbled-onion',
    image: whiteKibbledOnion,
    name: 'Dehydrated White Kibbled Onion',
    desc: DEHYDRATED_ONION_COMMON_DESC + `3. White Kibbled Onion\nDehydrated Onion Kibbled is made from handpicked fresh white onions that are peeled, sliced, hot-air dried and kibbled to a uniform granule size of 3-5mm. It delivers authentic onion flavor and aroma without changing the texture of your finished product. A cost-effective substitute for fresh onions with 1:10 replacement ratio and 24 months shelf life.`,
    apps: 'Dry soup mixes, seasoning mixes, and processed foods.',
    badges: ['FSSAI', 'HACCP', 'ISO 22000', 'BRCGS', 'Halal', 'Kosher', 'APEDA', 'COA'],
    imageDesc: '3-5mm white onion kibbled pieces placed alongside whole fresh white onions',
    specs: [
      { param: 'Origin', spec: 'India - Mahuva, Gujarat', method: '-' },
      { param: 'Cut Size', spec: '3-5 mm/ As per buyer', method: 'Sieve Analysis' },
      { param: 'Color', spec: 'Creamy White to Light Beige', method: '-' },
      { param: 'Taste & Aroma', spec: 'Characteristic, Pungent, Free from off-odor', method: 'Organoleptic' },
      { param: 'Moisture', spec: 'Max 6.0%', method: 'Hot Air Oven Method' },
      { param: 'Shelf life', spec: '24 Months', method: '-' }
    ],
    qualityStandardsDesc: '',
    techSpecDesc: `SPECIAL NOTE: Specifications may vary as per buyer requirements. ETO Treated / Steam Sterilized products can be provided upon request. Complete technical details and Certificate of Analysis (COA) will also be provided upon request.`,
    whyPartner: [],
    packagingAndStorage: null,
    whySource: []
  },
  {
    id: 4,
    categoryId: 'white-onions',
    slug: 'dehydrated-white-onion-chopped',
    image: whiteOnionChopped,
    name: 'Dehydrated White Onion Chopped',
    desc: DEHYDRATED_ONION_COMMON_DESC + `4. White Onion Chopped\nDehydrated Onion Chopped is produced from fresh white onions of Mahuva origin. Selected onions are peeled, washed, diced into uniform 5-8mm cubes and hot-air dried to moisture <6%. The cube shape rehydrates to look and feel like freshly chopped onions, making it perfect for applications where onion visibility is required in the final product`,
    apps: 'Ready-to-eat meals, soups, fast food toppings, and salads.',
    badges: ['FSSAI', 'HACCP', 'ISO 22000', 'BRCGS', 'Halal', 'Kosher', 'APEDA', 'COA'],
    imageDesc: 'Uniform 5-8mm chopped dried onion cubes',
    specs: [
      { param: 'Origin', spec: 'India - Mahuva, Gujarat', method: '-' },
      { param: 'Cut Size', spec: '5-8 mm/ As per buyer', method: 'Sieve Analysis' },
      { param: 'Color', spec: 'Creamy White to Light Beige', method: '-' },
      { param: 'Taste & Aroma', spec: 'Characteristic, Pungent, Free from off-odor', method: 'Organoleptic' },
      { param: 'Moisture', spec: 'Max 6.0%', method: 'Hot Air Oven Method' },
      { param: 'Shelf Life', spec: '24 Month', method: '-' }
    ],
    qualityStandardsDesc: '',
    techSpecDesc: `SPECIAL NOTE: Specifications may vary as per buyer requirements. ETO Treated / Steam Sterilized products can be provided upon request. Complete technical details and Certificate of Analysis (COA) will also be provided upon request.`,
    whyPartner: [],
    packagingAndStorage: null,
    whySource: []
  },
  {
    id: 5,
    categoryId: 'white-onions',
    slug: 'dehydrated-white-onion-minced',
    image: whiteOnionMinced,
    name: 'Dehydrated White Onion Minced',
    desc: DEHYDRATED_ONION_COMMON_DESC + `5. White Onion Minced\nDehydrated White Onion Minced is produced from handpicked fresh white onions. After peeling and washing, onions are finely minced to 1-3mm granule size and hot-air dried to moisture <6%. This fine cut offers instant flavor dispersion and blends completely into any recipe without visible particles. It is the preferred grade for seasonings, sauces, and processed foods where smooth texture is critical.`,
    apps: 'Sauces, gravies, catering food, seasonings, and fine meat products.',
    badges: ['FSSAI', 'HACCP', 'ISO 22000', 'BRCGS', 'Halal', 'Kosher', 'APEDA', 'COA'],
    imageDesc: 'Very fine 1-3mm white onion granules placed with seasoning powder',
    specs: [
      { param: 'Origin', spec: 'India - Mahuva, Gujarat', method: '-' },
      { param: 'Cut Size', spec: '1-3 mm/ As per buyer', method: 'Sieve Analysis' },
      { param: 'Color', spec: 'Creamy White to Light Beige', method: '-' },
      { param: 'Taste & Aroma', spec: 'Characteristic, Pungent, Free from off-odor', method: 'Organoleptic' },
      { param: 'Moisture', spec: 'Max 6.0%', method: 'Hot Air Oven Method' },
      { param: 'Shelf Life', spec: '24 Month', method: '-' }
    ],
    qualityStandardsDesc: '',
    techSpecDesc: `*** SPECIAL NOTE: Specifications may vary as per buyer requirements. ETO Treated / Steam Sterilized products can be provided upon request. Complete technical details and Certificate of Analysis (COA) will also be provided upon request. ***`,
    whyPartner: [],
    packagingAndStorage: null,
    whySource: []
  },

  // Red & Pink Onions
  {
    id: 6,
    categoryId: 'red-pink-onions',
    slug: 'red-onion-flakes',
    image: redOnionFlakes,
    name: 'Red Onion Flakes',
    desc: 'Made from premium, field-fresh red onions, our flakes offer the perfect pungent aroma and deep flavor of fresh onions without the hassle of peeling or chopping. Ideal for soups, stews, and gourmet seasoning blends.',
    apps: 'Canned foods, meat products, and fast food garnishing.',
    badges: ['FSSAI', 'HACCP', 'ISO 22000', 'BRCGS', 'Halal', 'Kosher', 'APEDA', 'COA'],
    imageDesc: 'Attractive deep red and purple dehydrated onion flakes',
    specs: [
      { param: 'Color', spec: 'Deep Red / Purple', method: '-' },
      { param: 'Size', spec: '5mm to 15mm', method: '-' },
      { param: 'Moisture', spec: 'Max 6%', method: '-' },
      { param: 'Shelf Life', spec: '12 Months', method: '-' }
    ],
    qualityStandardsDesc: '',
    techSpecDesc: '',
    whyPartner: [],
    packagingAndStorage: null,
    whySource: []
  },
  {
    id: 7,
    categoryId: 'red-pink-onions',
    slug: 'red-onion-powder',
    image: redOnionPowder,
    name: 'Red Onion Powder',
    desc: 'A finely ground concentrated spice that packs a punch. Our Red Onion Powder dissolves instantly, ensuring a uniform flavor profile in sauces, gravies, and marinades while maintaining the authentic sharp taste of red onions.',
    apps: 'Seasoning, spice mixes, and instant food premixes.',
    badges: ['FSSAI', 'HACCP', 'ISO 22000', 'BRCGS', 'Halal', 'Kosher', 'APEDA', 'COA'],
    imageDesc: 'Bright pinkish-red fine onion powder appearing very smooth',
    specs: [
      { param: 'Color', spec: 'Pinkish-Red', method: '-' },
      { param: 'Texture', spec: 'Fine free-flowing powder (100 mesh)', method: '-' },
      { param: 'Moisture', spec: 'Max 5%', method: '-' },
      { param: 'Shelf Life', spec: '12 Months', method: '-' }
    ],
    qualityStandardsDesc: '',
    techSpecDesc: '',
    whyPartner: [],
    packagingAndStorage: null,
    whySource: []
  },
  {
    id: 8,
    categoryId: 'red-pink-onions',
    slug: 'pink-onion-flakes',
    image: pinkOnionFlakes,
    name: 'Pink Onion Flakes',
    desc: 'Known for their mild and slightly sweet flavor, these flakes are processed from high-quality pink onions. They provide a beautiful aesthetic and a balanced taste that doesn\'t overpower the dish.',
    apps: 'Salads, dry soups, and vegetable mixes.',
    badges: ['FSSAI', 'HACCP', 'ISO 22000', 'BRCGS', 'Halal', 'Kosher', 'APEDA', 'COA'],
    imageDesc: 'Light pink and white-pink mixed dehydrated flakes',
    specs: [
      { param: 'Color', spec: 'Light Pink / White-Pink', method: '-' },
      { param: 'Size', spec: '5mm to 15mm', method: '-' },
      { param: 'Moisture', spec: 'Max 6%', method: '-' },
      { param: 'Shelf Life', spec: '12 Months', method: '-' }
    ],
    qualityStandardsDesc: '',
    techSpecDesc: '',
    whyPartner: [],
    packagingAndStorage: null,
    whySource: []
  },
  {
    id: 9,
    categoryId: 'red-pink-onions',
    slug: 'pink-onion-powder',
    image: pinkOnionPowder,
    name: 'Pink Onion Powder',
    desc: 'This powder is the secret ingredient for a subtle, sweet onion undertone. It provides a smooth texture and consistent flavor, making it a favorite for snack coatings and delicate sauces.',
    apps: 'Snack seasonings, infant food, and savory batters.',
    badges: ['FSSAI', 'HACCP', 'ISO 22000', 'BRCGS', 'Halal', 'Kosher', 'APEDA', 'COA'],
    imageDesc: 'Pale pink ultra-fine and smooth powder',
    specs: [
      { param: 'Color', spec: 'Pale Pink', method: '-' },
      { param: 'Texture', spec: 'Fine free-flowing powder (100 mesh)', method: '-' },
      { param: 'Moisture', spec: 'Max 5%', method: '-' },
      { param: 'Shelf Life', spec: '12 Months', method: '-' }
    ],
    qualityStandardsDesc: '',
    techSpecDesc: `<strong>Hygienically Processed:</strong> Advanced dehydration technology to retain natural nutrients.`,
    whyPartner: [],
    packagingAndStorage: null,
    whySource: []
  },

  // Guar Gum Powders
  {
    id: 10,
    categoryId: 'guar-gum',
    slug: 'food-grade-guar-gum-powder',
    image: foodGuarGumPowder,
    name: 'Food Grade Guar Gum Powder',
    desc: `Food grade guar gum powder is a purified natural thickener made from guar seeds that is safe for human consumption and used in food products to:\n\nA natural, plant-based hydrocolloid sourced from the finest Indian guar beans.\n\nAt Cresta Foods, We partner with verified manufacturers to deliver consistent, export-quality Guar Gum Powder — tested, certified, and ready for your formulations.\n\nWhat is food grade guar gum?\nDerived from the endosperm of guar beans (Cyamopsis tetragonoloba), Guar Gum Powder is a high-performance thickening, binding, and stabilizing agent widely used across food, beverage, and industrial applications. It is processed and refined to precise specifications suited for commercial food manufacturing.`,
    qualityStandardsDesc: `Every lot of Guar Gum Powder supplied by Cresta Foods undergoes rigorous testing — covering viscosity, purity, and microbiological analysis — before dispatch. We supply only from manufacturers compliant with internationally recognised standards.`,
    techSpecDesc: `At Cresta Foods, we source and supply high-quality guar gum powder from FSSC 22000 certified mills across India for diverse food and industrial applications. Available in 100 Mesh, 200 Mesh, and 300 Mesh grades, our guar gum is carefully selected to meet the exact specifications of industries including food processing, pharmaceuticals, textiles, and oil & gas drilling. We provide customizable viscosity grades from 3500 to 7000+ CPS, ensuring optimal thickening, stabilizing, and binding performance in your formulations. As one of India’s reliable guar gum exporters, we deliver bulk packaging in 25 kg multi-wall paper bags with polythene liners, maintaining product freshness, shelf life, and consistency during transit.`,
    whyPartner: [
      'Grade-Specific Sourcing: 100, 200, 300 Mesh for targeted applications',
      'Viscosity Guaranteed: 3500-7000+ CPS with third-party COA verification',
      'Certified Supply Chain: FSSAI, ISO 22000, FDA compliant mills only',
      'Export Ready: Full documentation, APEDA registered, global shipping',
      'Quality Assured: Pre-shipment inspection & retention samples for every lot'
    ],
    apps: 'Sauces, ice creams, dressings, low-calorie foods.',
    badges: ['FSSAI', 'ISO 22000', 'HACCP', 'Halal Certified', 'COA'],
    imageDesc: 'Fine off-white guar gum powder placed with premium guar pods',
    specs: [
      { param: 'Viscosity (1% Sol. 25°C, 20 rpm, Spindle No-4)', spec: '100 Mesh: 3000-3500 Cps Min / 4500-5000 Cps Max | 200 Mesh: 3000-3500 Cps Min / 6000-7000 Cps Max', method: 'Brookfield' },
      { param: 'Moisture', spec: '12% Max.', method: '-' },
      { param: 'Passing', spec: '100 Mesh: 98-99% Min. | 200 Mesh: 90-99% Min.', method: '-' },
      { param: 'Proteins (N x 6.25)', spec: '5.0% Max.', method: '-' },
      { param: 'Acid-insoluble matter', spec: '3.0% Max.', method: '-' },
      { param: 'Ash', spec: '1.0% Max.', method: '-' },
      { param: 'pH', spec: '5.5 - 7.0', method: '-' },
      { param: 'Assay (Galactomannan content)', spec: '80% Min.', method: '-' },
      { param: 'Arsenic', spec: '0.1 ppm Max.', method: '-' },
      { param: 'Lead', spec: '0.2 ppm Max.', method: '-' },
      { param: 'Mercury', spec: '0.1 ppm Max.', method: '-' },
      { param: 'Cadmium', spec: '0.1 ppm Max.', method: '-' },
      { param: 'Heavy Metals', spec: '5 ppm Max.', method: '-' }
    ],
    features: [
      'Superior thickening: Delivers consistent viscosity — from smooth and pourable to thick and spreadable.',
      'Excellent stabilization: Prevents ingredient separation and improves freeze-thaw stability, eliminating syneresis.',
      'Emulsification: Keeps oil and water-based phases uniformly mixed in sauces, dressings, and condiments.',
      'Fat replacement: Functions as a partial or complete fat substitute, enabling lower-calorie product formulations.',
      'Dietary fibre source: Rich in soluble dietary fibre — supports digestion and meets demand for functional food ingredients.',
      'Extended shelf life: Reduces microbial growth and spoilage, extending the usable life of finished food products.'
    ],
    packagingAndStorage: {
      packaging: 'Packed in high-quality, moisture-resistant PP bags (25 kg standard). Custom packaging and private labelling available on request.',
      storageGuidelines: 'Store in a cool, dry place away from direct sunlight. Keep bags tightly sealed after opening to preserve viscosity and prevent contamination.'
    },
    whySource: [
      'Vetted supply chain — We work only with audited, compliant manufacturers. You receive a product we have verified, not just brokered.',
      'Flexible mesh options — Multiple particle sizes available to match your specific production or formulation requirements.',
      'Complete documentation — COA, COO, phytosanitary, invoice, and packing list provided for every shipment.',
      'Reliable lead times — Proactive supply planning ensures your procurement schedule is never disrupted.',
      'Samples on request — Trial samples dispatched before order confirmation so you can validate quality independently.'
    ]
  },
  {
    id: 11,
    categoryId: 'guar-gum',
    slug: 'industrial-grade-guar-gum-powder',
    image: industrialGuarGum,
    name: 'Industrial Grade Guar Gum Powder',
    desc: `Guar gum is a hydrocolloid polymer- cold water soluble polysaccharide. Its ability to hydrate without heating makes it very useful for many industrial applications. Further, its ability to form highly viscous colloidal dispersion at lower concentrations without heating makes it very useful for industrial uses. Solution with different gum concentrations can be used as emulsifiers and stabilizers because they prevent oil droplets from coalescing. Guar gum is also used as suspension stabilizer and is an economical thickener and stabilizer.\n\nWhat is industrial grade guar gum?\nDerived from the seeds of the guar plant (Cyamopsis tetragonolobus), Industrial Grade Guar Gum Powder is one of the most versatile natural polymers available today. India accounts for over 80% of global guar production — making it the world's most strategically important source of this ingredient.\n\nAt Cresta Foods, we source exclusively from audited Indian manufacturers whose processes meet strict industrial performance, purity, and environmental standards — ensuring you receive a product that performs reliably in demanding applications.`,
    apps: 'Oil & Gas Drilling (Fracking), Textile Printing, Paper Manufacturing, Mining, Explosives.',
    badges: ['ISO 9001', 'REACH Compliant', 'MSDS Sheet', 'Phytosanitary', 'COA Archive'],
    imageDesc: 'Heavy thick gel formation of guar gum against an industrial lab or oil drilling backdrop',
    specs: [
      { param: 'Viscosity (By Brooke field Viscometer at 25°C, 20 rpm Spindle No-4 Solution - 1%)', spec: '100 Mesh: 2500/3500 Cps Min. / 4500/5000 Cps Max. | 200 Mesh: 2500/3500 Cps Min. / 8000/9000 Cps Max. | 300 Mesh: 2500/3500 Cps Min. / 4500/5000 Cps Max.', method: '-' },
      { param: 'Moisture', spec: '12% Max.', method: '-' },
      { param: 'Passing', spec: '100 Mesh: 98-99% Min. | 200 Mesh: 90-99% Min. | 300 Mesh: 98-99% Min.', method: '-' },
      { param: 'Proteins (N x 6.25)', spec: '5.0% Max.', method: '-' },
      { param: 'Acid-insoluble matter', spec: '3.0% Max.', method: '-' },
      { param: 'Ash', spec: '1.0% Max.', method: '-' },
      { param: 'pH', spec: '5.5 - 7.0', method: '-' },
      { param: 'Assay (Galactomannan content)', spec: '80% Min.', method: '-' },
      { param: 'Arsenic', spec: '0.1 ppm Max.', method: '-' },
      { param: 'Lead', spec: '0.2 ppm Max.', method: '-' },
      { param: 'Mercury', spec: '0.1 ppm Max.', method: '-' },
      { param: 'Cadmium', spec: '0.1 ppm Max.', method: '-' },
      { param: 'Heavy Metals', spec: '5 ppm Max.', method: '-' }
    ],
    features: [
      'High Viscosity: Delivers rapid hydration and thick gel formation — ideal for controlling fluid loss in oil drilling and fracking operations.',
      'Fluid Loss Control: Forms a tight filter cake on wellbore walls, preventing drilling fluid loss and stabilizing boreholes under high pressure.',
      'Suspension & Binding: Keeps solid particles uniformly suspended in slurries, mining, and textile printing pastes. Excellent binder for explosives.',
      'Cost-Effective Thickening: Achieves high viscosity at low dosages, reducing overall formulation cost in paper, textile, and mining applications.',
      'Thermal Stability: Maintains viscosity under high temperature and salinity conditions common in industrial and oilfield processes.',
      'Water Retention: Improves water retention in cement slurries, construction materials, and textile printing, preventing premature drying.'
    ],
    qualityStandardsDesc: `Every lot supplied by Cresta Foods is sourced from manufacturers who maintain consistent quality controls across viscosity, purity, and performance testing. We provide full documentation with each shipment.`,
    techSpecDesc: `At Cresta Foods, we source and supply high-quality guar gum powder from certified Indian mills for diverse food and industrial applications. Available Grades: 100 Mesh, 200 Mesh, and 300 Mesh — selected to meet the exact needs of food processing, pharmaceuticals, textiles, and oil drilling industries. Customizable Viscosity: 3500 to 7000+ CPS grades tailored for optimal thickening, stabilizing, and binding performance in your formulations. Export-Grade Packaging: 25 kg multi-wall paper bags with polythene liners to ensure product freshness, shelf life, and consistency during international transit.`,
    whyPartner: [
      'Certified Supply Chain: Sourced exclusively from FSSC 22000, ISO 22000 & FDA compliant facilities',
      'Guaranteed Specifications: Third-party COA for viscosity, mesh, and moisture with every shipment',
      'Application Expertise: Food-grade E412 & industrial-grade solutions for targeted performance',
      'Complete Export Support: APEDA registered with full documentation and global logistics'
    ],
    packagingAndStorage: {
      packaging: 'Supplied in 25 kg or 50 kg moisture-resistant PP woven bags. Custom packaging and bulk options available to suit your logistics and storage requirements.',
      storageGuidelines: 'Store in a cool, dry place away from direct sunlight and moisture. Keep bags sealed after opening to preserve viscosity performance and prevent contamination.'
    },
    whySource: [
      'Vetted supply chain — We source only from audited, compliant Indian manufacturers. Every consignment is verified against your specifications before dispatch.',
      'Custom grades available — Multiple viscosity grades and mesh sizes to match your specific industrial process or formulation.',
      'Complete export documentation — COA, MSDS, COO, phytosanitary certificate, commercial invoice, and packing list provided with every shipment.',
      'Flexible Incoterms — We work on FOB, CIF, or your preferred shipping terms to suit your import process and port of destination.',
      'Samples on request — Trial samples dispatched before order confirmation so you can independently validate performance in your process.'
    ]
  },

  // Guar Meal Feeds
  {
    id: 12,
    categoryId: 'guar-meal',
    slug: 'guar-meal-korma-roasted',
    image: guarMealKorma,
    name: 'Guar Meal Korma (Roasted)',
    desc: `A nutrient-rich byproduct of the guar gum extraction process, Guar Meal is one of India's most valued high-protein feed ingredients. Cresta Foods sources both variants — Guar Meal Korma and Guar Meal Churi — from verified Indian processors, delivering consistent quality and full documentation to importers and feed manufacturers worldwide.\n\nWhat is it?\nGuar Meal is the general term for the protein-rich residue left after guar gum is extracted from guar seeds. It is a combination of the germ and husk portions of the seed. When guar seeds are processed to extract guar gum, two valuable protein-rich by-products are obtained: Guar Korma and Guar Churi. Collectively, both are referred to as Guar Meal.\n\nMeal Recommended Usage-\nDue to naturally occurring anti-nutritional factors, we recommend Guar Korma inclusion levels up to 30% in cattle feed and up to 10% in poultry feed for optimal animal performance. Detailed usage guidelines and technical datasheet available on request.\n\nGuar Korma\nWhat is it?\nGuar Korma is the germ portion of the guar seed. After the endosperm is removed for gum production, the germ is separated, heat-treated, and ground into a meal. Guar Meal Korma is a high-protein feed ingredient produced as a byproduct of guar seed processing.\n\nAt Cresta Foods, we source Guar Meal Korma from audited processing facilities in India, ensuring each lot meets consistent nutritional specifications and is exported with complete traceability documentation. After the guar endosperm is separated for gum extraction, the remaining seed fraction is roasted at high temperature to produce Korma — a flaked or granular product with superior protein digestibility.`,
    apps: 'Cattle Feed (up to 30%), Poultry Feed (up to 10%), Swine, Aqua Feed.',
    badges: ['APEDA Registered', 'Process Verified', 'Export Ready Documentation'],
    imageDesc: 'Roasted granular and light golden-brown guar korma flakes',
    specs: [
      { param: 'Crude Protein', spec: '45 – 50%', method: '-' },
      { param: 'Crude Fat (Oil)', spec: '4 – 8%', method: '-' },
      { param: 'Moisture', spec: '3 – 10%', method: '-' },
      { param: 'Ash / Sand & Silica', spec: '1 – 6% / 1 – 2%', method: '-' }
    ],
    features: [
      'High protein content (45–50%) — Supports animal growth, muscle development, milk production, and reproduction.',
      'Enhanced digestibility via roasting — High-temperature roasting breaks down cell walls, improving absorption of protein and amino acids.',
      'Palatable and appetising — Naturally appealing flavour and aroma encourage consistent intake across livestock species.',
      'Cost-effective — Competitively priced against soya meal and other protein concentrates, without sacrificing nutritional performance.'
    ],
    qualityStandardsDesc: '',
    techSpecDesc: `Feed applications & inclusion rates:\n- Cattle: Excellent protein source for beef and dairy cattle feed. Promotes growth and milk productivity. (~10-20% inclusion)\n- Poultry: Improves feed efficiency and supplies essential amino acids for broiler and layer chicken. (~5-10% inclusion)\n- Swine: Improves growth performance and meat quality in pig feed formulations. (~5-15% inclusion)\n- Aqua feed: Protein-dense replacement in aquaculture formulations for faster growth and feed efficiency. (~5-10% inclusion)\n- Pet food: Used in dry and wet pet food as a high-protein, high-fibre ingredient. Palatable for animals. (As formulated)\n\nBeyond animal feed — emerging applications:\nBioplastics, Biofuel production, Soil amendment & organic fertiliser, Natural food thickener (R&D stage)`,
    whyPartner: [],
    packagingAndStorage: {
      packaging: 'Supplied in 25 kg / 50 kg woven PP bags. Custom packaging and bulk options available on request.',
      storageGuidelines: 'Store in a cool, dry location away from moisture and direct sunlight. Keep bags sealed after opening to maintain freshness and prevent spoilage.'
    },
    whySource: [
      'Both variants available — Source Korma, Churi, or both from a single point of contact, simplifying your procurement process.',
      'Audited Indian processors — We source only from verified facilities meeting consistent nutritional and hygiene standards.',
      'Full export documentation — COA, COO, phytosanitary certificate, commercial invoice, and packing list with every shipment.',
      'Samples on request — Trial samples dispatched before order confirmation for your independent nutritional analysis.',
      'Flexible Incoterms — FOB, CIF, or as per your preferred shipping and import arrangement.'
    ]
  },
  {
    id: 13,
    categoryId: 'guar-meal',
    slug: 'guar-meal-churi',
    image: guarMealChuri,
    name: 'Guar Meal Churi',
    desc: `Guar Churi\nWhat is it?\nGuar Churi is the husk portion of the guar seed. It is the outer layer separated during guar splitting. Guar Meal Churi is the residual material left after extracting guar gum from the seeds. It consists of the outer husk and germ of the guar seeds and is typically in the form of a coarse powder. This by-product is rich in protein and fiber, making it suitable for use as a feed ingredient in livestock and poultry nutrition.\n\nCresta Foods sources Guar Meal Churi from certified processors across India's guar-producing regions, delivering a cost-effective, high-carbohydrate feed ingredient with a reliable protein base for livestock and aquaculture formulators.`,
    apps: 'Dairy cattle milk production, Poultry egg production, Fish and shrimp feed formulations.',
    badges: ['APEDA Registered', 'Process Verified', 'Export Ready Documentation'],
    imageDesc: 'Live image of guar churi presented as coarsely ground powder',
    specs: [
      { param: 'Crude Protein Base', spec: '~40%', method: '-' },
      { param: 'Carbohydrate Energy Source', spec: '~45%', method: '-' },
      { param: 'Crude Fat', spec: '~3%', method: '-' },
      { param: 'Crude Fiber', spec: '~10%', method: '-' }
    ],
    features: [
      'Strong protein base (40%) — Supplies essential amino acids for muscle growth, milk production, and overall livestock health.',
      'Rich carbohydrate energy source (45%) — Provides sustained energy and supports healthy gut function in livestock.',
      'Versatile in formulations — Compatible with a wide range of feed recipes. Can function as a complete protein source or be blended with other ingredients for balanced nutrition.',
      'Cost-effective alternative — Significantly more affordable than soya meal, making it a practical choice for optimising feed economics without compromising quality.'
    ],
    qualityStandardsDesc: '',
    techSpecDesc: `Feed applications:\n- Cattle: Enhances overall wellbeing and supports milk productivity in dairy cattle.\n- Poultry: Promotes growth and egg production in layer and broiler poultry.\n- Fish & aquaculture: Supplies vital nutrients for fish and shrimp health and growth performance.\n- Swine: Encourages lean meat development and supports rapid growth in pigs.\n- Pet food: Boosts nutritional content of pet food with a natural protein and carbohydrate source.\n\nOngoing research & future outlook:\nImproved digestibility processing, Immunity & reproductive health in livestock, Aquaculture protein source (fish & shrimp)`,
    whyPartner: [],
    packagingAndStorage: {
      packaging: 'Supplied in 25 kg / 50 kg woven PP bags. Custom packaging and bulk options available on request.',
      storageGuidelines: 'Store in a cool, dry location away from moisture and direct sunlight. Keep bags sealed after opening to maintain freshness and prevent spoilage.'
    },
    whySource: [
      'Both variants available — Source Korma, Churi, or both from a single point of contact, simplifying your procurement process.',
      'Audited Indian processors — We source only from verified facilities meeting consistent nutritional and hygiene standards.',
      'Full export documentation — COA, COO, phytosanitary certificate, commercial invoice, and packing list with every shipment.',
      'Samples on request — Trial samples dispatched before order confirmation for your independent nutritional analysis.',
      'Flexible Incoterms — FOB, CIF, or as per your preferred shipping and import arrangement.'
    ]
  }
];

const getCategoryBadgeText = (categoryId) => {
  switch (categoryId) {
    case 'white-onions':
    case 'red-pink-onions':
      return 'DEHYDRATED ONIONS';
    case 'guar-gum':
      return 'HYDROCOLLOIDS & THICKENERS';
    case 'guar-meal':
      return 'ANIMAL FEEDS';
    default:
      return 'CRESTA FOODS';
  }
};

export default function Products() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);

  const scrollToCategory = (id) => {
    setActiveCategory(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -120; // offset for sticky header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      let currentId = CATEGORIES[0].id;
      CATEGORIES.forEach(cat => {
        const el = document.getElementById(cat.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            currentId = cat.id;
          }
        }
      });
      setActiveCategory(currentId);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 text-slate-700 dark:text-gray-200 font-sans">
      {/* Header Banner with Image */}
      <div className="relative pt-24 pb-12 md:pt-32 md:pb-20 border-b border-slate-200 overflow-hidden">
        {/* Background Image Placeholder */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1620574387995-0160967f52f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fFJlZCUyMCUyNiUyMFBpbmslMjBPbmlvbnN8ZW58MHx8MHx8fDA%3D')" }}
        />
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 z-0 bg-slate-50/85 dark:bg-gray-900/85 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-3 md:mb-6 tracking-tight"
          >
            Cresta Foods Master Products
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xs sm:text-sm md:text-xl text-slate-700 dark:text-gray-300 max-w-3xl mx-auto font-medium"
          >
            Export-grade dehydrated onions, high-performance guar gum powders, and nutrient-rich animal feeds. Processed hygienically and certified globally.
          </motion.p>
        </div>
      </div>

      {/* Tabs Navigation Menu */}
      <div className="sticky top-16 md:top-22 z-30 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-b border-slate-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex space-x-2 md:space-x-8 overflow-x-auto py-2.5 md:py-4 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className={`whitespace-nowrap px-2.5 py-1 md:px-4 md:py-2 rounded-full text-[10px] sm:text-xs md:text-sm font-semibold transition-all duration-300 border ${activeCategory === cat.id
                  ? `border-${cat.borderColor.split('-')[1]}-400 ${cat.color} ${cat.accent} shadow-sm`
                  : 'border-transparent text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-gray-800'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 space-y-24">
        {CATEGORIES.map(category => (
          <div key={category.id} id={category.id} className="scroll-mt-32">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-10">
                <h2 className={`text-3xl font-bold ${category.color} mb-4 flex items-center gap-4`}>
                  <span className="w-8 h-px bg-current opacity-30"></span>
                  {category.label}
                  <span className="w-full h-px bg-current opacity-10 flex-1"></span>
                </h2>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {PRODUCTS.filter(p => p.categoryId === category.id).map(product => {
                  const displaySpecs = product.specs ? product.specs.slice(0, 4) : [];
                  const displayApps = product.apps ? product.apps.split(',').map(a => a.trim()) : [];
                  return (
                    <a
                      key={product.id}
                      href={`/products/${product.slug}`}
                      className="bg-white dark:bg-gray-800 shadow-[0_4px_20px_rgba(0,0,0,0.05)] dark:shadow-none border border-slate-100 dark:border-gray-700 rounded-2xl overflow-hidden hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col md:flex-row group"
                    >
                      {/* Left Side: Image Container */}
                      <div className="relative w-full md:w-[42%] min-h-[180px] sm:min-h-[220px] md:min-h-full overflow-hidden flex flex-col justify-end">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        {/* Dark Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"></div>

                        {/* Category Badge */}
                        <span className="absolute top-3 left-3 md:top-4 md:left-4 bg-[#3f9b53] text-white text-[8px] md:text-[9px] font-extrabold tracking-wider uppercase px-2 md:px-2.5 py-0.5 md:py-1 rounded-sm shadow-sm">
                          {getCategoryBadgeText(product.categoryId)}
                        </span>

                        {/* Product Name Overlay */}
                        <h3 className="relative z-10 p-4 md:p-6 text-white text-lg md:text-xl font-extrabold leading-tight drop-shadow-md">
                          {product.name}
                        </h3>
                      </div>

                      {/* Right Side: Content Area */}
                      <div className="w-full md:w-[58%] p-4 md:p-8 flex flex-col justify-between flex-grow">
                        <div>
                          {/* Description */}
                          <p className="text-slate-500 dark:text-gray-400 text-[11px] md:text-sm leading-relaxed mb-3 md:mb-4 line-clamp-4">
                            {product.desc}
                          </p>

                          {/* Applications (Golden/Amber Badges) */}
                          <div className="flex flex-wrap gap-1 md:gap-1.5 mb-4 md:mb-5">
                            {displayApps.map((app, idx) => (
                              <span
                                key={idx}
                                className="bg-[#c28424] text-white text-[8px] md:text-[9px] font-bold tracking-wider uppercase px-1.5 md:px-2 py-0.5 rounded-sm"
                              >
                                {app}
                              </span>
                            ))}
                          </div>

                          {/* Specs Grid */}
                          <div className="grid grid-cols-2 gap-2 md:gap-3 mb-4 md:mb-6">
                            {displaySpecs.map((s, idx) => (
                              <div key={idx} className="bg-[#f8fafc] dark:bg-gray-700 border border-slate-100 dark:border-gray-600 p-2 md:p-2.5 rounded-lg flex flex-col justify-center">
                                <span className="text-[8px] md:text-[9px] font-bold text-slate-400 dark:text-gray-400 tracking-wider uppercase mb-0.5 truncate">{s.param}</span>
                                <span className="text-[10px] md:text-xs font-bold text-slate-800 dark:text-gray-200 line-clamp-1">{s.spec}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Inquire Action */}
                        <div className="pt-3 md:pt-4 border-t border-slate-100 dark:border-gray-700 flex items-center">
                          <span className="inline-flex items-center gap-1.5 text-[10px] md:text-xs font-extrabold text-green-700 tracking-wider uppercase">
                            KNOW MORE <span className="text-xs md:text-sm">→</span>
                          </span>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Footer Details */}
      <div className="py-12 border-t border-slate-200 dark:border-gray-700 bg-slate-100 dark:bg-gray-800 text-center px-6">
        <p className="text-slate-600 dark:text-gray-300 max-w-2xl mx-auto mb-4 text-sm">
          🌟 <strong className="text-slate-900 dark:text-white">Special Note:</strong> Specifications may vary as per buyer requirements. ETO Treated / Steam Sterilized products and complete Certificate of Analysis (COA) are provided upon request.
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-500 dark:text-gray-400">
          <span className="px-3 py-1 bg-white dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-full shadow-sm">25 Kg PP/Paper Bags</span>
          <span className="px-3 py-1 bg-white dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-full shadow-sm">50 Kg Bulk Feed Packs</span>
          <span className="px-3 py-1 bg-white dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-full shadow-sm">Private Labeling Available</span>
        </div>
      </div>
    </div>
  );
}
