/**
 * VindSol Application Constants
 * Shared UI constants, options, specs, and features.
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
