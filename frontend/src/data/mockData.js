/**
 * Mock data for VindSol app
 * Products, categories, calculator options, and recommendation data
 */

export const CATEGORIES = [
  { id: 'commercial', label: 'VCHP Commercial Series', icon: 'office-building-outline' },
  { id: 'domestic', label: 'Domestic', icon: 'home-outline' },
  { id: 'swimming-pool', label: 'Swimming Pool', icon: 'pool' },
  { id: 'spa-pool', label: 'Spa Pool', icon: 'hot-tub' },
  { id: 'solar', label: 'Solar', icon: 'white-balance-sunny' },
];

export const HERO_PRODUCTS = [
  {
    id: 'vchp-5058',
    name: 'VCHP-5058 Commercial',
    subtitle: 'VCHP Heat Pump Series',
    tagline: 'Best Match for Multi-Apartments',
    description: '58 kW Output, 1,463 LPH rated output, Emerson Copeland/Danfoss Scroll compressor.',
    cop: '4.3',
    refrigerant: 'R407C',
    image: null,
    category: 'commercial',
  },
  {
    id: 'vchp-3640',
    name: 'VCHP-3640 Commercial',
    subtitle: 'VCHP Heat Pump Series',
    tagline: 'Popular Choice',
    description: '40 kW Output, 1,000 LPH rated output, Shell & tube exchanger.',
    cop: '4.35',
    refrigerant: 'R407C',
    image: null,
    category: 'commercial',
  },
  {
    id: 'vchp-100120',
    name: 'VCHP-100120 Heavy Commercial',
    subtitle: 'VCHP Heat Pump Series',
    tagline: 'High Capacity 115 kW',
    description: '115 kW Output, 2,923 LPH rated output, 4 Scroll compressors.',
    cop: '4.42',
    refrigerant: 'R407C',
    image: null,
    category: 'commercial',
  },
];

export const QUICK_ACTIONS = [
  {
    id: 'calculator',
    title: 'VCHP Calculator',
    description: 'Size your commercial heat pump system',
    icon: 'calculator-variant-outline',
    iconBg: '#E8F5E9',
    iconColor: '#0B7A3E',
    route: 'CommercialHotWaterCalc',
  },
  {
    id: 'products',
    title: 'VCHP Models',
    description: 'Explore all 12 VCHP series heat pumps',
    icon: 'cube-outline',
    iconBg: '#FFF3E0',
    iconColor: '#FF9800',
    route: 'ProductsTab',
  },
  {
    id: 'catalogue',
    title: 'Catalogue',
    description: 'Download product catalogues',
    icon: 'file-document-outline',
    iconBg: '#E3F2FD',
    iconColor: '#2196F3',
    route: null,
  },
  {
    id: 'contact',
    title: 'Contact Dealer',
    description: 'Connect with your nearest dealer',
    icon: 'phone-outline',
    iconBg: '#FCE4EC',
    iconColor: '#E91E63',
    route: null,
  },
];

export const CALCULATOR_TYPES = [
  {
    id: 'commercial',
    title: 'VCHP Commercial Heat Pump Calculator',
    description: 'Multi-Apartment & Commercial Hot Water System Sizing (VCHP Series)',
    icon: 'office-building',
    color: '#0B7A3E',
    bgColor: '#E8F5E9',
    featured: true,
  },
  {
    id: 'domestic',
    title: 'Domestic Hot Water',
    description: 'Calculate capacity for domestic hot water systems.',
    icon: 'water-boiler',
    color: '#2196F3',
    bgColor: '#E3F2FD',
  },
  {
    id: 'swimming-pool',
    title: 'Swimming Pool',
    description: 'Calculate heating capacity for swimming pools.',
    icon: 'pool',
    color: '#009688',
    bgColor: '#E0F2F1',
  },
  {
    id: 'thermodynamic',
    title: 'Thermodynamic Solar',
    description: 'Calculate capacity for solar heating systems.',
    icon: 'solar-panel',
    color: '#9C27B0',
    bgColor: '#F3E5F5',
  },
  {
    id: 'custom',
    title: 'Custom Capacity Selection',
    description: 'Manually enter required capacity and find suitable products.',
    icon: 'lightning-bolt',
    color: '#F44336',
    bgColor: '#FFEBEE',
  },
];

export const PRODUCTS = [
  {
    id: 'vchp-1720',
    name: 'VCHP-1720 Commercial Heat Pump',
    model: 'VCHP-1720',
    capacity: '20.00',
    capacityUnit: 'kW',
    cop: '4.44',
    waterOutputLPH: 488,
    refrigerant: 'R407C',
    ecoFriendly: true,
    badge: 'Compact Commercial',
    badgeType: 'value',
    price: '₹3,35,000',
    category: 'commercial',
    features: ['20 kW Heating Capacity', '488 LPH Hot Water', 'Emerson Copeland / Danfoss Scroll Compressor', 'Hydrophilic Aluminum Fin', 'EEV Expansion Valve'],
    image: null,
  },
  {
    id: 'vchp-2124',
    name: 'VCHP-2124 Commercial Heat Pump',
    model: 'VCHP-2124',
    capacity: '22.00',
    capacityUnit: 'kW',
    cop: '4.40',
    waterOutputLPH: 541,
    refrigerant: 'R407C',
    ecoFriendly: true,
    badge: null,
    badgeType: null,
    price: '₹3,75,000',
    category: 'commercial',
    features: ['22 kW Heating Capacity', '541 LPH Hot Water', 'Scroll Compressor x1', 'EEV Expansion Valve'],
    image: null,
  },
  {
    id: 'vchp-2528',
    name: 'VCHP-2528 Commercial Heat Pump',
    model: 'VCHP-2528',
    capacity: '27.00',
    capacityUnit: 'kW',
    cop: '4.50',
    waterOutputLPH: 648,
    refrigerant: 'R407C',
    ecoFriendly: true,
    badge: 'Medium Commercial',
    badgeType: 'value',
    price: '₹4,30,000',
    category: 'commercial',
    features: ['27 kW Heating Capacity', '648 LPH Hot Water', 'Shell Tube High Efficiency Exchanger'],
    image: null,
  },
  {
    id: 'vchp-3640',
    name: 'VCHP-3640 Commercial Heat Pump',
    model: 'VCHP-3640',
    capacity: '40.00',
    capacityUnit: 'kW',
    cop: '4.35',
    waterOutputLPH: 1000,
    refrigerant: 'R407C',
    ecoFriendly: true,
    badge: 'Popular',
    badgeType: 'value',
    price: '₹6,00,000',
    category: 'commercial',
    features: ['40 kW Heating Capacity', '1,000 LPH Hot Water Output', 'Dual Scroll Compressors', 'DN40 Water Pipe'],
    image: null,
  },
  {
    id: 'vchp-4247',
    name: 'VCHP-4247 Commercial Heat Pump',
    model: 'VCHP-4247',
    capacity: '47.00',
    capacityUnit: 'kW',
    cop: '4.35',
    waterOutputLPH: 1172,
    refrigerant: 'R407C',
    ecoFriendly: true,
    badge: null,
    badgeType: null,
    price: '₹7,00,000',
    category: 'commercial',
    features: ['47 kW Heating Capacity', '1,172 LPH Hot Water', 'Dual Scroll Compressors', 'Axial Low Noise Fan x2'],
    image: null,
  },
  {
    id: 'vchp-5058',
    name: 'VCHP-5058 Commercial Heat Pump',
    model: 'VCHP-5058',
    capacity: '58.00',
    capacityUnit: 'kW',
    cop: '4.30',
    waterOutputLPH: 1463,
    refrigerant: 'R407C',
    ecoFriendly: true,
    badge: 'Best Match',
    badgeType: 'bestMatch',
    price: '₹8,50,000',
    category: 'commercial',
    features: ['58 kW Heating Capacity', '1,463 LPH Hot Water Output', 'Ideal for Multi-Apartments & Hotels', 'Dual Scroll Compressors', '13.5 kW Input Power'],
    image: null,
  },
  {
    id: 'vchp-6068',
    name: 'VCHP-6068 Commercial Heat Pump',
    model: 'VCHP-6068',
    capacity: '68.00',
    capacityUnit: 'kW',
    cop: '4.47',
    waterOutputLPH: 1671,
    refrigerant: 'R407C',
    ecoFriendly: true,
    badge: 'Premium',
    badgeType: 'premium',
    price: '₹9,80,000',
    category: 'commercial',
    features: ['68 kW Heating Capacity', '1,671 LPH Hot Water Output', 'Powder Coated Steel Cabinet'],
    image: null,
  },
  {
    id: 'vchp-7076',
    name: 'VCHP-7076 Commercial Heat Pump',
    model: 'VCHP-7076',
    capacity: '76.00',
    capacityUnit: 'kW',
    cop: '4.29',
    waterOutputLPH: 1913,
    refrigerant: 'R407C',
    ecoFriendly: true,
    badge: 'High Capacity',
    badgeType: 'premium',
    price: '₹11,50,000',
    category: 'commercial',
    features: ['76 kW Heating Capacity', '1,913 LPH Hot Water Output', 'DN50 Pipe Size', 'Dual Scroll Compressors'],
    image: null,
  },
  {
    id: 'vchp-8896',
    name: 'VCHP-8896 Commercial Heat Pump',
    model: 'VCHP-8896',
    capacity: '96.00',
    capacityUnit: 'kW',
    cop: '4.29',
    waterOutputLPH: 2417,
    refrigerant: 'R407C',
    ecoFriendly: true,
    badge: 'Heavy Commercial',
    badgeType: 'premium',
    price: '₹14,80,000',
    category: 'commercial',
    features: ['96 kW Heating Capacity', '2,417 LPH Hot Water Output', 'Dual Scroll Compressors', 'DN50 Pipe Size'],
    image: null,
  },
  {
    id: 'vchp-100120',
    name: 'VCHP-100120 Commercial Heat Pump',
    model: 'VCHP-100120',
    capacity: '115.00',
    capacityUnit: 'kW',
    cop: '4.42',
    waterOutputLPH: 2923,
    refrigerant: 'R407C',
    ecoFriendly: true,
    badge: 'Industrial Grade',
    badgeType: 'premium',
    price: '₹17,80,000',
    category: 'commercial',
    features: ['115 kW Heating Capacity', '2,923 LPH Hot Water Output', 'Quad Scroll Compressors (x4)', 'Shell Tube Exchanger x4'],
    image: null,
  },
  {
    id: 'vchp-140160',
    name: 'VCHP-140160 Commercial Heat Pump',
    model: 'VCHP-140160',
    capacity: '150.00',
    capacityUnit: 'kW',
    cop: '4.41',
    waterOutputLPH: 3796,
    refrigerant: 'R407C',
    ecoFriendly: true,
    badge: 'Heavy Industrial',
    badgeType: 'premium',
    price: '₹23,00,000',
    category: 'commercial',
    features: ['150 kW Heating Capacity', '3,796 LPH Hot Water Output', 'Quad Scroll Compressors (x4)', 'DN65 Water Pipe Size'],
    image: null,
  },
  {
    id: 'vchp-180200',
    name: 'VCHP-180200 Commercial Heat Pump',
    model: 'VCHP-180200',
    capacity: '190.00',
    capacityUnit: 'kW',
    cop: '4.42',
    waterOutputLPH: 4809,
    refrigerant: 'R407C',
    ecoFriendly: true,
    badge: 'Max Capacity',
    badgeType: 'premium',
    price: '₹29,50,000',
    category: 'commercial',
    features: ['190 kW Heating Capacity', '4,809 LPH Hot Water Output', 'Quad Scroll Compressors (x4)', 'Axial Fan x4', '1,500 kg Heavy Duty'],
    image: null,
  },
];

export const WHY_SELECTED_REASONS = [
  { id: 1, title: 'Best Efficiency', icon: 'chart-line' },
  { id: 2, title: 'Lowest\nOperating Cost', icon: 'currency-usd' },
  { id: 3, title: 'Correct Heating\nCapacity', icon: 'thermometer-check' },
  { id: 4, title: 'Lowest Noise\nLevel', icon: 'volume-low' },
  { id: 5, title: 'Recommended for\nOutdoor Pools', icon: 'pool' },
];

export const APPLICATION_TYPES = [
  { label: 'Hotel', value: 'hotel' },
  { label: 'Hospital', value: 'hospital' },
  { label: 'Restaurant', value: 'restaurant' },
  { label: 'Office Building', value: 'office' },
  { label: 'School', value: 'school' },
  { label: 'Gym / Spa', value: 'gym' },
  { label: 'Laundry', value: 'laundry' },
  { label: 'Other', value: 'other' },
];

export const INSTALLATION_LOCATIONS = [
  { label: 'Roof', value: 'roof' },
  { label: 'Ground', value: 'ground' },
  { label: 'Wall Mounted', value: 'wall' },
  { label: 'Basement', value: 'basement' },
];

export const PRODUCT_SERIES = [
  { label: 'Any', value: 'any' },
  { label: 'VS Pro Inverter', value: 'pro-inverter' },
  { label: 'VS Inverter', value: 'inverter' },
  { label: 'VS Eco', value: 'eco' },
  { label: 'VS Commercial', value: 'commercial' },
];

export const REFRIGERANT_OPTIONS = [
  { label: 'Any', value: 'any' },
  { label: 'R32', value: 'r32' },
  { label: 'R410A', value: 'r410a' },
  { label: 'R290', value: 'r290' },
];

// ─── VCHP Commercial Heat Pump Series ─────────────────────────────────────────

export const VCHP_GLOBAL_SPECS = {
  powerSupply:     '380–415V / 3PH / 50Hz',
  compressorBrand: 'Emerson Copeland / Danfoss',
  throttleType:    'Electronic Expansion Valve (EEV)',
  fanType:         'Low noise high efficiency axial',
  fanDirection:    'Vertical',
  evaporator: {
    finType:  'Hydrophilic aluminium',
    tubeType: 'Innergroove tube',
  },
  heatExchanger: { type: 'High efficiency tube in shell' },
  controller:       'Intelligent & LCD',
  ambientTempRange: '-10°C to +45°C',
  refrigerant:      'R407c',
  cabinet:          'Powder coated steel',
};

export const VCHP_FEATURES = [
  'Tube in shell heat exchanger with inbuilt circulating pump',
  'Efficient rotary compressor with stable operation',
  'Saginomya four-way valve for efficient defrosting',
  'Supports EEV / Thermostatic expansion valve',
  'Tube-in-tube exchanger for higher efficiency and durability',
  'Eco-friendly refrigerants: R410A, R407c, R134a',
  'Anti-vibration compressor rubber feet',
  '100% factory tested for reliability',
];

export const VCHP_PROTECTIONS = [
  'High pressure protection',
  'Low pressure protection',
  'Compressor over current protection',
  'Phase protection (3-phase safety)',
  'Anti-freezing protection',
];

export const VCHP_FUNCTIONS = [
  'Water level indication',
  'Constant temperature replenishment',
  'Timed water replenishment',
  'Timed hot water supply',
  'Return water cycle setting',
  'Timer-based start/stop',
  'Manual solar integration switch',
];

export const VCHP_MODELS = [
  {
    id: 'vchp-1720', model: 'VCHP-1720', heatingCapacityKW: 20, heatingCapacityBTU: 68240,
    waterOutput: { test1_LPH: 488, test2_LPH: 427 }, ratedOutletTempC: 55, maxOutletTempC: 60,
    powerKW: 4.5, currentA: 9, cop: (20 / 4.5).toFixed(2),
    compressor: 'Scroll x1', fan: { count: 1, powerW: 250, speedRPM: 880 },
    heatExchangerCount: 1, pipeSize: 'DN25', flowRate: 4.0,
    dimensions: '855 × 775 × 1095 mm', weightKG: 175,
    priceRange: '₹3,20,000 – ₹3,50,000', category: 'commercial',
    badge: null, badgeType: null,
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
    badge: null, badgeType: null,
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

export function getComprehensiveRecommendations(requiredKW, diversifiedDemand = 10000) {
  const sorted = [...VCHP_MODELS].sort((a, b) => a.heatingCapacityKW - b.heatingCapacityKW);
  const options = [];

  // 1. Single Upper Nearest
  const singleUpper = sorted.find((m) => m.heatingCapacityKW >= requiredKW) || sorted[sorted.length - 1];
  options.push({
    id: 'single-upper',
    title: 'Nearest Upper Single Model',
    strategy: 'Single Unit System (Direct Load)',
    badge: 'Single Unit',
    badgeColor: '#1565C0',
    model: singleUpper,
    workingUnits: 1,
    standbyUnits: 0,
    totalUnits: 1,
    unitsConfig: `1 Unit (${singleUpper.waterOutput?.test1_LPH || 1250} LPH)`,
    totalOutputKW: singleUpper.heatingCapacityKW,
    inputKW: singleUpper.powerKW,
    totalInputKW: singleUpper.powerKW,
    storageTanksCount: 1,
    tankCapacityLiters: Math.min(5000, Math.max(1000, Math.round(diversifiedDemand / 1000) * 1000 || 3000)),
  });

  // 2. N+1 Modular Cascading
  let comboModel = sorted.find((m) => m.heatingCapacityKW * 2 >= requiredKW && m.heatingCapacityKW < requiredKW) || singleUpper;
  if (comboModel.id === singleUpper.id && sorted.indexOf(singleUpper) > 0) {
    comboModel = sorted[sorted.indexOf(singleUpper) - 1];
  }
  const comboWorking = Math.max(1, Math.ceil(requiredKW / comboModel.heatingCapacityKW));
  const comboStandby = 1;
  const comboTotal = comboWorking + comboStandby;
  options.push({
    id: 'modular-n1',
    title: 'Optimal N+1 Redundant Cascading System',
    strategy: 'Modular Cascading Array (N+1 Redundancy)',
    badge: 'N+1 Redundant',
    badgeColor: '#0B7A3E',
    model: comboModel,
    workingUnits: comboWorking,
    standbyUnits: comboStandby,
    totalUnits: comboTotal,
    unitsConfig: `${comboTotal} units (${comboModel.waterOutput?.test1_LPH || 1250} LPH, ${comboWorking}W+${comboStandby}S)`,
    totalOutputKW: comboTotal * comboModel.heatingCapacityKW,
    inputKW: comboModel.powerKW,
    totalInputKW: parseFloat((comboTotal * comboModel.powerKW).toFixed(2)),
    storageTanksCount: comboTotal,
    tankCapacityLiters: Math.min(5000, Math.max(1000, Math.round(diversifiedDemand / comboTotal / 500) * 500 || 2000)),
  });

  // 3. Dual Balanced System
  let dualModel = sorted.find((m) => m.heatingCapacityKW * 2 >= requiredKW) || singleUpper;
  if (!options.some((o) => o.model.id === dualModel.id && o.totalUnits === 2)) {
    options.push({
      id: 'dual-balanced',
      title: 'Dual Balanced Parallel System',
      strategy: '2 Equal Units (50% Dual Load Sharing)',
      badge: 'Dual Parallel',
      badgeColor: '#E65100',
      model: dualModel,
      workingUnits: 2,
      standbyUnits: 0,
      totalUnits: 2,
      unitsConfig: `2 units (${dualModel.waterOutput?.test1_LPH || 1250} LPH each, 2 Duty)`,
      totalOutputKW: 2 * dualModel.heatingCapacityKW,
      inputKW: dualModel.powerKW,
      totalInputKW: parseFloat((2 * dualModel.powerKW).toFixed(2)),
      storageTanksCount: 2,
      tankCapacityLiters: Math.min(5000, Math.max(1000, Math.round(diversifiedDemand / 2 / 500) * 500 || 3000)),
    });
  }

  // 4. Scalable Compact Array (3-4 smaller units)
  let compactModel = sorted.find((m) => m.heatingCapacityKW * 3 >= requiredKW) || sorted[0];
  if (!options.some((o) => o.model.id === compactModel.id)) {
    const compWorking = Math.max(1, Math.ceil(requiredKW / compactModel.heatingCapacityKW));
    const compTotal = compWorking + 1;
    options.push({
      id: 'scalable-array',
      title: 'Compact Scalable Modular Array',
      strategy: 'Multi-Unit Distributed Installation',
      badge: 'Scalable Array',
      badgeColor: '#6A1B9A',
      model: compactModel,
      workingUnits: compWorking,
      standbyUnits: 1,
      totalUnits: compTotal,
      unitsConfig: `${compTotal} units (${compactModel.waterOutput?.test1_LPH || 1250} LPH, ${compWorking}W+1S)`,
      totalOutputKW: compTotal * compactModel.heatingCapacityKW,
      inputKW: compactModel.powerKW,
      totalInputKW: parseFloat((compTotal * compactModel.powerKW).toFixed(2)),
      storageTanksCount: compTotal,
      tankCapacityLiters: Math.min(5000, Math.max(1000, Math.round(diversifiedDemand / compTotal / 500) * 500 || 1500)),
    });
  }

  // 5. Hybrid Mixed Dual-Model Combination (2 Different VCHP Models)
  let bestHybridPair = null;
  let minOverCapacity = Infinity;

  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      const m1 = sorted[i];
      const m2 = sorted[j];
      const combinedCap = m1.heatingCapacityKW + m2.heatingCapacityKW;
      if (combinedCap >= requiredKW) {
        const diff = combinedCap - requiredKW;
        if (diff < minOverCapacity) {
          minOverCapacity = diff;
          bestHybridPair = { m1, m2, combinedCap };
        }
      }
    }
  }

  if (bestHybridPair) {
    const { m1, m2, combinedCap } = bestHybridPair;
    const totalHybridInput = parseFloat((m1.powerKW + m2.powerKW).toFixed(2));
    options.push({
      id: 'hybrid-dual',
      title: 'Hybrid Mixed Dual-Model Combination',
      strategy: `Mixed Models: ${m1.model} (${m1.heatingCapacityKW}kW) + ${m2.model} (${m2.heatingCapacityKW}kW)`,
      badge: 'Hybrid Mixed-Model',
      badgeColor: '#C2185B',
      isHybrid: true,
      model: m1,
      hybridModel2: m2,
      workingUnits: 2,
      standbyUnits: 0,
      totalUnits: 2,
      unitsConfig: `1× ${m1.model} (${m1.heatingCapacityKW} kW) + 1× ${m2.model} (${m2.heatingCapacityKW} kW)`,
      totalOutputKW: combinedCap,
      inputKW: `${m1.powerKW} kW + ${m2.powerKW} kW`,
      totalInputKW: totalHybridInput,
      storageTanksCount: 2,
      tankCapacityLiters: Math.min(5000, Math.max(1000, Math.round(diversifiedDemand / 2 / 500) * 500 || 2500)),
    });
  }

  return options;
}

/**
 * Commercial Heat Pump Sizing Algorithm
 */
export function calculateCommercialCapacity(params = {}) {
  const flats = parseFloat(params.flats || (params.volumeLitres ? 1 : 266));
  const occupancyPerFlat = parseFloat(params.occupancyPerFlat || 2);
  const waterPerPerson = parseFloat(params.waterPerPerson || 40);
  const diversityFactor = parseFloat(params.diversityFactor || 70);
  const workingHours = parseFloat(params.workingHours || params.heatingHours || 7.5);
  const coldWaterTemp = parseFloat(params.coldWaterTemp || params.inletTemp || 11);
  const hotWaterTemp = parseFloat(params.hotWaterTemp || params.outletTemp || 60);

  const totalOccupants = Math.round(flats * occupancyPerFlat);
  const totalWaterRequirement = Math.round(totalOccupants * waterPerPerson);
  const diversifiedDemand = Math.round(totalWaterRequirement * (diversityFactor / 100));
  const deltaT = Math.max(0, hotWaterTemp - coldWaterTemp);

  const energyKcalHr = Math.round((diversifiedDemand * deltaT) / workingHours);
  const requiredKW = parseFloat((energyKcalHr / 860).toFixed(2));

  // Generate ALL recommendations
  const allRecommendations = getComprehensiveRecommendations(requiredKW, diversifiedDemand);
  const primaryRec = allRecommendations[1] || allRecommendations[0];

  return {
    flats,
    occupancyPerFlat,
    totalOccupants,
    waterPerPerson,
    totalWaterRequirement,
    diversityFactor,
    diversifiedDemand,
    workingHours,
    coldWaterTemp,
    hotWaterTemp,
    deltaT,
    energyKcalHr,
    requiredKW,
    // All Recommendations list
    allRecommendations,

    // Legacy support
    recommendedModel: primaryRec.model,
    numberHeatPumps: primaryRec.totalUnits,
    workingUnits: primaryRec.workingUnits,
    standbyUnits: primaryRec.standbyUnits,
    unitsConfig: primaryRec.unitsConfig,
    heatPumpInputKW: primaryRec.inputKW,
    storageTanksCount: primaryRec.storageTanksCount,
    tankCapacityLiters: primaryRec.tankCapacityLiters,
  };
}
