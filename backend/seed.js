/**
 * seed.js — VindSol MongoDB Atlas Seeder
 *
 * Populates MongoDB Atlas with all product datasets:
 *  1. CommercialProduct collection (12 VCHP series models)
 *  2. Product collection (24 general catalog heat pumps across domestic, commercial, pool, solar, spa)
 *
 * Run: node seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const CommercialProduct = require('./models/CommercialProduct');
const Product = require('./models/Product');

// ─── 1. VCHP Commercial Heat Pump Models Data ───────────────────────────────

const VCHP_MODELS = [
  {
    id: 'vchp-1720', model: 'VCHP-1720', heatingCapacityKW: 20, heatingCapacityBTU: 68240,
    waterOutput: { test1_LPH: 488, test2_LPH: 427 }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 4.5, currentA: 9, cop: (20 / 4.5).toFixed(2),
    compressor: 'Scroll x1', fan: { count: 1, powerW: 250, speedRPM: 880 },
    heatExchangerCount: 1, pipeSize: 'DN25', flowRate: 4.0,
    dimensions: '855 × 775 × 1095 mm', weightKG: 175,
    priceRange: '₹3,20,000 – ₹3,50,000', category: 'commercial',
    badge: 'Compact Commercial', badgeType: 'value',
  },
  {
    id: 'vchp-2124', model: 'VCHP-2124', heatingCapacityKW: 22, heatingCapacityBTU: 75064,
    waterOutput: { test1_LPH: 541, test2_LPH: 617 }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 5, currentA: 10, cop: (22 / 5).toFixed(2),
    compressor: 'Scroll x1', fan: { count: 1, powerW: 250, speedRPM: 880 },
    heatExchangerCount: 1, pipeSize: 'DN25', flowRate: 4.0,
    dimensions: '855 × 775 × 1095 mm', weightKG: 175,
    priceRange: '₹3,60,000 – ₹3,90,000', category: 'commercial',
    badge: null, badgeType: null,
  },
  {
    id: 'vchp-2528', model: 'VCHP-2528', heatingCapacityKW: 27, heatingCapacityBTU: 92124,
    waterOutput: { test1_LPH: 648, test2_LPH: 567 }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 6, currentA: 12, cop: (27 / 6).toFixed(2),
    compressor: 'Scroll x1', fan: { count: 1, powerW: 250, speedRPM: 880 },
    heatExchangerCount: 1, pipeSize: 'DN25', flowRate: 5.0,
    dimensions: '855 × 775 × 1095 mm', weightKG: 210,
    priceRange: '₹4,10,000 – ₹4,50,000', category: 'commercial',
    badge: 'Medium Commercial', badgeType: 'value',
  },
  {
    id: 'vchp-3640', model: 'VCHP-3640', heatingCapacityKW: 40, heatingCapacityBTU: 136480,
    waterOutput: { test1_LPH: 1000, test2_LPH: 876 }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 9.2, currentA: 18, cop: (40 / 9.2).toFixed(2),
    compressor: 'Scroll x2', fan: { count: 2, powerW: 250, speedRPM: 880 },
    heatExchangerCount: 2, pipeSize: 'DN40', flowRate: 8.0,
    dimensions: '1400 × 810 × 1080 mm', weightKG: 350,
    priceRange: '₹5,80,000 – ₹6,20,000', category: 'commercial',
    badge: 'Popular', badgeType: 'value',
  },
  {
    id: 'vchp-4247', model: 'VCHP-4247', heatingCapacityKW: 47, heatingCapacityBTU: 160364,
    waterOutput: { test1_LPH: 1172, test2_LPH: 1020 }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 10.8, currentA: 21, cop: (47 / 10.8).toFixed(2),
    compressor: 'Scroll x2', fan: { count: 2, powerW: 550, speedRPM: 880 },
    heatExchangerCount: 2, pipeSize: 'DN40', flowRate: 9.5,
    dimensions: '1550 × 845 × 1180 mm', weightKG: 400,
    priceRange: '₹6,80,000 – ₹7,20,000', category: 'commercial',
    badge: null, badgeType: null,
  },
  {
    id: 'vchp-5058', model: 'VCHP-5058', heatingCapacityKW: 58, heatingCapacityBTU: 197896,
    waterOutput: { test1_LPH: 1463, test2_LPH: 1277 }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 13.5, currentA: 26.3, cop: (58 / 13.5).toFixed(2),
    compressor: 'Scroll x2', fan: { count: 2, powerW: 550, speedRPM: 910 },
    heatExchangerCount: 2, pipeSize: 'DN40', flowRate: 12.0,
    dimensions: '1550 × 845 × 1180 mm', weightKG: 460,
    priceRange: '₹8,20,000 – ₹8,80,000', category: 'commercial',
    badge: 'Best Match', badgeType: 'bestMatch',
  },
  {
    id: 'vchp-6068', model: 'VCHP-6068', heatingCapacityKW: 68, heatingCapacityBTU: 232016,
    waterOutput: { test1_LPH: 1671, test2_LPH: null }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 15.2, currentA: 31, cop: (68 / 15.2).toFixed(2),
    compressor: 'Scroll x2', fan: { count: 2, powerW: 550, speedRPM: 910 },
    heatExchangerCount: 2, pipeSize: 'DN40', flowRate: 13.2,
    dimensions: '2000 × 1005 × 1865 mm', weightKG: 595,
    priceRange: '₹9,50,000 – ₹10,20,000', category: 'commercial',
    badge: 'Premium', badgeType: 'premium',
  },
  {
    id: 'vchp-7076', model: 'VCHP-7076', heatingCapacityKW: 76, heatingCapacityBTU: 259312,
    waterOutput: { test1_LPH: 1913, test2_LPH: 1669 }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 17.7, currentA: 34.5, cop: (76 / 17.7).toFixed(2),
    compressor: 'Scroll x2', fan: { count: 2, powerW: 750, speedRPM: 940 },
    heatExchangerCount: 2, pipeSize: 'DN50', flowRate: 15.5,
    dimensions: '2000 × 1005 × 1865 mm', weightKG: 730,
    priceRange: '₹11,00,000 – ₹12,00,000', category: 'commercial',
    badge: 'High Capacity', badgeType: 'premium',
  },
  {
    id: 'vchp-8896', model: 'VCHP-8896', heatingCapacityKW: 96, heatingCapacityBTU: 327552,
    waterOutput: { test1_LPH: 2417, test2_LPH: null }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 22.4, currentA: 43.6, cop: (96 / 22.4).toFixed(2),
    compressor: 'Scroll x2', fan: { count: 2, powerW: 750, speedRPM: 940 },
    heatExchangerCount: 2, pipeSize: 'DN50', flowRate: 19.5,
    dimensions: '2010 × 1165 × 2025 mm', weightKG: 870,
    priceRange: '₹14,00,000 – ₹15,50,000', category: 'commercial',
    badge: null, badgeType: null,
  },
  {
    id: 'vchp-100120', model: 'VCHP-100120', heatingCapacityKW: 115, heatingCapacityBTU: 394086,
    waterOutput: { test1_LPH: 2923, test2_LPH: null }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 26.0, currentA: 52.0, cop: (115 / 26.0).toFixed(2),
    compressor: 'Scroll x4', fan: { count: 3, powerW: 550, speedRPM: 910 },
    heatExchangerCount: 4, pipeSize: 'DN50', flowRate: 24.0,
    dimensions: '2315 × 1165 × 2035 mm', weightKG: 1050,
    priceRange: '₹17,00,000 – ₹18,50,000', category: 'commercial',
    badge: 'Industrial Grade', badgeType: 'premium',
  },
  {
    id: 'vchp-140160', model: 'VCHP-140160', heatingCapacityKW: 150, heatingCapacityBTU: 511800,
    waterOutput: { test1_LPH: 3796, test2_LPH: null }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 34.0, currentA: 68.0, cop: (150 / 34.0).toFixed(2),
    compressor: 'Scroll x4', fan: { count: 4, powerW: 750, speedRPM: 940 },
    heatExchangerCount: 4, pipeSize: 'DN65', flowRate: 30.0,
    dimensions: '2000 × 2010 × 1865 mm', weightKG: 1350,
    priceRange: '₹22,00,000 – ₹24,00,000', category: 'commercial',
    badge: 'Heavy Industrial', badgeType: 'premium',
  },
  {
    id: 'vchp-180200', model: 'VCHP-180200', heatingCapacityKW: 190, heatingCapacityBTU: 648280,
    waterOutput: { test1_LPH: 4809, test2_LPH: null }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 43.0, currentA: 86.0, cop: (190 / 43.0).toFixed(2),
    compressor: 'Scroll x4', fan: { count: 4, powerW: 750, speedRPM: 940 },
    heatExchangerCount: 4, pipeSize: 'DN65', flowRate: 39.0,
    dimensions: '2010 × 2330 × 2025 mm', weightKG: 1500,
    priceRange: '₹28,00,000 – ₹31,00,000', category: 'commercial',
    badge: 'Max Capacity', badgeType: 'premium',
  },
];

const PRODUCTS_EXTRA = {
  'vchp-1720':  { name: 'VCHP-1720 Commercial Heat Pump',   price: '₹3,35,000',  waterOutputLPH: 488,  features: ['20 kW Heating Capacity', '488 LPH Hot Water', 'Emerson Copeland / Danfoss Scroll Compressor', 'Hydrophilic Aluminum Fin', 'EEV Expansion Valve'] },
  'vchp-2124':  { name: 'VCHP-2124 Commercial Heat Pump',   price: '₹3,75,000',  waterOutputLPH: 541,  features: ['22 kW Heating Capacity', '541 LPH Hot Water', 'Scroll Compressor x1', 'EEV Expansion Valve'] },
  'vchp-2528':  { name: 'VCHP-2528 Commercial Heat Pump',   price: '₹4,30,000',  waterOutputLPH: 648,  features: ['27 kW Heating Capacity', '648 LPH Hot Water', 'Shell Tube High Efficiency Exchanger'] },
  'vchp-3640':  { name: 'VCHP-3640 Commercial Heat Pump',   price: '₹6,00,000',  waterOutputLPH: 1000, features: ['40 kW Heating Capacity', '1,000 LPH Hot Water Output', 'Dual Scroll Compressors', 'DN40 Water Pipe'] },
  'vchp-4247':  { name: 'VCHP-4247 Commercial Heat Pump',   price: '₹7,00,000',  waterOutputLPH: 1172, features: ['47 kW Heating Capacity', '1,172 LPH Hot Water', 'Dual Scroll Compressors', 'Axial Low Noise Fan x2'] },
  'vchp-5058':  { name: 'VCHP-5058 Commercial Heat Pump',   price: '₹8,50,000',  waterOutputLPH: 1463, features: ['58 kW Heating Capacity', '1,463 LPH Hot Water Output', 'Ideal for Multi-Apartments & Hotels', 'Dual Scroll Compressors', '13.5 kW Input Power'] },
  'vchp-6068':  { name: 'VCHP-6068 Commercial Heat Pump',   price: '₹9,80,000',  waterOutputLPH: 1671, features: ['68 kW Heating Capacity', '1,671 LPH Hot Water Output', 'Powder Coated Steel Cabinet'] },
  'vchp-7076':  { name: 'VCHP-7076 Commercial Heat Pump',   price: '₹11,50,000', waterOutputLPH: 1913, features: ['76 kW Heating Capacity', '1,913 LPH Hot Water Output', 'DN50 Pipe Size', 'Dual Scroll Compressors'] },
  'vchp-8896':  { name: 'VCHP-8896 Commercial Heat Pump',   price: '₹14,80,000', waterOutputLPH: 2417, features: ['96 kW Heating Capacity', '2,417 LPH Hot Water Output', 'Dual Scroll Compressors', 'DN50 Pipe Size'] },
  'vchp-100120':{ name: 'VCHP-100120 Commercial Heat Pump', price: '₹17,80,000', waterOutputLPH: 2923, features: ['115 kW Heating Capacity', '2,923 LPH Hot Water Output', 'Quad Scroll Compressors (x4)', 'Shell Tube Exchanger x4'] },
  'vchp-140160':{ name: 'VCHP-140160 Commercial Heat Pump', price: '₹23,00,000', waterOutputLPH: 3796, features: ['150 kW Heating Capacity', '3,796 LPH Hot Water Output', 'Quad Scroll Compressors (x4)', 'DN65 Water Pipe Size'] },
  'vchp-180200':{ name: 'VCHP-180200 Commercial Heat Pump', price: '₹29,50,000', waterOutputLPH: 4809, features: ['190 kW Heating Capacity', '4,809 LPH Hot Water Output', 'Quad Scroll Compressors (x4)', 'Axial Fan x4', '1,500 kg Heavy Duty'] },
};

// ─── 2. General Heat Pumps Product Catalog ────────────────────────────────────

const GENERAL_PRODUCTS = [
  { name: 'VS Pro Inverter 24', description: 'High performance, ultra quiet and energy efficient for all your domestic heating needs.', category: 'domestic', capacity: 62.96, capacityUnit: 'kW', cop: 5.86, energyEfficiency: '93.83', refrigerant: 'R32', ecoFriendly: true, badge: 'Best Match', badgeType: 'bestMatch', price: 450000, features: ['Best Efficiency', 'Lowest Operating Cost', 'Correct Heating Capacity', 'Lowest Noise Level', 'Recommended for Outdoor Pools'] },
  { name: 'VS Inverter 20', description: 'Affordable, reliable and eco-friendly heating solution for every home.', category: 'domestic', capacity: 62.76, capacityUnit: 'kW', cop: 5.25, energyEfficiency: '90.21', refrigerant: 'R32', ecoFriendly: true, badge: 'Premium', badgeType: 'premium', price: 380000, features: ['High Efficiency', 'Quiet Operation'] },
  { name: 'VS Eco 18', description: 'Great value eco-friendly option for residential use.', category: 'domestic', capacity: 61.82, capacityUnit: 'kW', cop: 4.85, energyEfficiency: '87.60', refrigerant: 'R32', ecoFriendly: true, badge: 'Value', badgeType: 'value', price: 290000, features: ['Affordable', 'Eco Friendly'] },
  { name: 'VS Inverter 16', description: 'Reliable mid-range domestic heat pump.', category: 'domestic', capacity: 58.40, capacityUnit: 'kW', cop: 5.02, energyEfficiency: '88.50', refrigerant: 'R32', ecoFriendly: true, badge: null, badgeType: null, price: 320000, features: [] },
  { name: 'VS Eco 15', description: 'Entry-level heat pump for small domestic applications.', category: 'domestic', capacity: 56.12, capacityUnit: 'kW', cop: 4.65, energyEfficiency: '85.20', refrigerant: 'R32', ecoFriendly: true, badge: null, badgeType: null, price: 250000, features: [] },
  { name: 'VS Pro Inverter 30', description: 'High-capacity inverter for commercial installations.', category: 'commercial', capacity: 68.75, capacityUnit: 'kW', cop: 6.10, energyEfficiency: '95.40', refrigerant: 'R32', ecoFriendly: true, badge: null, badgeType: null, price: 520000, features: [] },
  { name: 'VS Commercial 50', description: 'Industrial-grade performance for large-scale applications.', category: 'commercial', capacity: 120.0, capacityUnit: 'kW', cop: 5.80, energyEfficiency: '92.10', refrigerant: 'R32', ecoFriendly: true, badge: 'Premium', badgeType: 'premium', price: 850000, features: ['High Capacity', 'Commercial Grade'] },
  { name: 'VS Solar Thermo 20', description: 'Solar-powered thermodynamic heat pump for zero emissions.', category: 'solar', capacity: 45.00, capacityUnit: 'kW', cop: 5.10, energyEfficiency: '89.50', refrigerant: 'R32', ecoFriendly: true, badge: 'Eco', badgeType: 'value', price: 360000, features: ['Solar Powered', 'Zero Emissions'] },
  { name: 'VS Pool Heater 25', description: 'Pool-optimised heat pump with weather-resistant design.', category: 'swimming-pool', capacity: 55.00, capacityUnit: 'kW', cop: 5.40, energyEfficiency: '91.20', refrigerant: 'R32', ecoFriendly: true, badge: 'Best Match', badgeType: 'bestMatch', price: 410000, features: ['Pool Optimized', 'Weather Resistant'] },
  { name: 'VindSol Compact Domestic 6kW', description: 'Compact domestic unit suitable for apartments.', category: 'domestic', capacity: 6.0, capacityUnit: 'kW', cop: 4.50, energyEfficiency: '84.50', refrigerant: 'R32', ecoFriendly: true, badge: 'Compact', badgeType: 'value', price: 125000, features: ['Compact Footprint', 'Silent Operation'] },
  { name: 'VindSol Domestic Inverter 10kW', description: 'Full DC Inverter domestic heat pump with smart control.', category: 'domestic', capacity: 10.2, capacityUnit: 'kW', cop: 5.10, energyEfficiency: '91.00', refrigerant: 'R32', ecoFriendly: true, badge: 'Popular', badgeType: 'bestMatch', price: 185000, features: ['Full DC Inverter', 'Smart App Control'] },
  { name: 'VindSol Villa Pro 14kW', description: 'High water output up to 60°C for villa domestic hot water.', category: 'domestic', capacity: 14.5, capacityUnit: 'kW', cop: 5.35, energyEfficiency: '92.40', refrigerant: 'R32', ecoFriendly: true, badge: 'Premium', badgeType: 'premium', price: 240000, features: ['High Water Output 60°C', 'Dual Fan Cooling'] },
  { name: 'VindSol Eco Domestic 8kW', description: 'Affordable domestic hot water solution.', category: 'domestic', capacity: 8.4, capacityUnit: 'kW', cop: 4.70, energyEfficiency: '86.80', refrigerant: 'R32', ecoFriendly: true, badge: 'Value', badgeType: 'value', price: 148000, features: ['Affordable Price', 'Quick Heating'] },
  { name: 'VindSol Multi-Split 18kW', description: 'Multi-zone domestic heat pump.', category: 'domestic', capacity: 18.0, capacityUnit: 'kW', cop: 5.15, energyEfficiency: '90.50', refrigerant: 'R410A', ecoFriendly: true, badge: null, badgeType: null, price: 295000, features: ['Multi-Zone Heating', 'Timer Schedule'] },
  { name: 'VindSol Commercial Heavy 100kW', description: 'Dual scroll compressors with BMS integration.', category: 'commercial', capacity: 100.0, capacityUnit: 'kW', cop: 5.60, energyEfficiency: '94.10', refrigerant: 'R407c', ecoFriendly: true, badge: 'Heavy Duty', badgeType: 'premium', price: 1450000, features: ['Dual Scroll Compressors', 'BMS Integration'] },
  { name: 'VindSol High Temp Boiler 45kW', description: 'Industrial heat pump delivering hot water up to 75°C.', category: 'commercial', capacity: 45.0, capacityUnit: 'kW', cop: 4.90, energyEfficiency: '89.20', refrigerant: 'R134a', ecoFriendly: true, badge: 'High Temp', badgeType: 'bestMatch', price: 640000, features: ['Up to 75°C Hot Water', 'Industrial Tube-in-Shell'] },
  { name: 'VindSol Hotel Series 120kW', description: 'Cascading operation for hotels and commercial buildings.', category: 'commercial', capacity: 120.0, capacityUnit: 'kW', cop: 5.75, energyEfficiency: '95.20', refrigerant: 'R407c', ecoFriendly: true, badge: 'Hotel Grade', badgeType: 'premium', price: 1800000, features: ['Cascading Operation', 'Ultra High LPH Output'] },
  { name: 'VindSol Hospital Clean-Air 80kW', description: 'Anti-bacterial UV water path for healthcare facilities.', category: 'commercial', capacity: 80.0, capacityUnit: 'kW', cop: 5.50, energyEfficiency: '93.50', refrigerant: 'R410A', ecoFriendly: true, badge: 'Clean Tech', badgeType: 'bestMatch', price: 1180000, features: ['Anti-Bacterial UV Water Path', 'Redundant Compressors'] },
  { name: 'VindSol Resort Pool Heater 35kW', description: 'Titanium heat exchanger for resort pools and saltwater.', category: 'swimming-pool', capacity: 35.0, capacityUnit: 'kW', cop: 5.65, energyEfficiency: '93.00', refrigerant: 'R32', ecoFriendly: true, badge: 'Resort Choice', badgeType: 'bestMatch', price: 480000, features: ['Titanium Heat Exchanger', 'Saltwater Resistant'] },
  { name: 'VindSol Olympic Pool Heater 90kW', description: 'Heavy capacity pool heater for large swimming pools.', category: 'swimming-pool', capacity: 90.0, capacityUnit: 'kW', cop: 5.90, energyEfficiency: '96.00', refrigerant: 'R410A', ecoFriendly: true, badge: 'Pro Olympic', badgeType: 'premium', price: 1250000, features: ['50m Pool Sized', 'All-Season Defrosting'] },
  { name: 'VindSol Spa Hydro-Thermo 12kW', description: 'Quiet heat pump for spa pools and jacuzzi heating.', category: 'spa-pool', capacity: 12.0, capacityUnit: 'kW', cop: 5.20, energyEfficiency: '90.80', refrigerant: 'R32', ecoFriendly: true, badge: 'Hydro Spa', badgeType: 'value', price: 195000, features: ['40°C Constant Spa Temp', 'Quiet Whispering Fan'] },
  { name: 'VindSol Hydro Spa Luxury 16kW', description: 'Luxury spa pool heater with rapid heating.', category: 'spa-pool', capacity: 16.5, capacityUnit: 'kW', cop: 5.45, energyEfficiency: '92.70', refrigerant: 'R32', ecoFriendly: true, badge: 'Luxury Spa', badgeType: 'premium', price: 260000, features: ['Rapid Hydro-Heating', 'Touch Screen Remote'] },
  { name: 'VindSol Solar Hybrid Dual 25kW', description: 'Solar PV direct integration heat pump.', category: 'solar', capacity: 25.0, capacityUnit: 'kW', cop: 5.80, energyEfficiency: '94.80', refrigerant: 'R32', ecoFriendly: true, badge: 'Solar Dual', badgeType: 'bestMatch', price: 420000, features: ['Solar PV Direct Integration', 'Grid Assist Mode'] },
  { name: 'VindSol Zero Carbon Solar 35kW', description: 'Natural R290 eco refrigerant solar thermal heat pump.', category: 'solar', capacity: 35.0, capacityUnit: 'kW', cop: 6.20, energyEfficiency: '97.10', refrigerant: 'R290', ecoFriendly: true, badge: 'Ultra Eco', badgeType: 'premium', price: 590000, features: ['Natural R290 Refrigerant', 'Maximum Solar COP'] },
];

// ─── Seeder Main Function ───────────────────────────────────────────────────

const seed = async () => {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;

  if (!uri) {
    console.error('❌ MONGODB_URI is not set in .env');
    process.exit(1);
  }

  console.log('🔌 Connecting to MongoDB Atlas…');
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  console.log('✅ Connected!');

  // 1. Seed CommercialProduct Collection
  await CommercialProduct.deleteMany({});
  console.log('🗑  Cleared CommercialProduct collection.');

  const vchpDocs = VCHP_MODELS.map((m) => ({
    ...m,
    ...(PRODUCTS_EXTRA[m.id] || {}),
    refrigerant: 'R407C',
    ecoFriendly: true,
    capacityUnit: 'kW',
    isActive: true,
  }));
  const insertedCommercial = await CommercialProduct.insertMany(vchpDocs);
  console.log(`✅ Seeded ${insertedCommercial.length} CommercialProducts into MongoDB Atlas.`);

  // 2. Seed Product Collection (General Products)
  await Product.deleteMany({});
  console.log('🗑  Cleared Product collection.');

  const insertedProducts = await Product.insertMany(GENERAL_PRODUCTS);
  console.log(`✅ Seeded ${insertedProducts.length} General Products into MongoDB Atlas.`);

  await mongoose.disconnect();
  console.log('🔌 Disconnected successfully.');
  process.exit(0);
};

seed().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
