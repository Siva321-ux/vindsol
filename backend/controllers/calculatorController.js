/**
 * Calculator Controller
 *
 * Implements heat pump capacity calculation formulas for all five calculator types.
 * Each handler validates inputs, runs the relevant engineering formula, then
 * returns the required heating capacity alongside matching products from the DB
 * (or inline seed data if the DB is not connected).
 *
 * Formulas reference:
 *  Q  = Heat energy (kJ)
 *  P  = Power / Capacity (kW)
 *  Cp = Specific heat of water ≈ 4.186 kJ/kg·°C
 *  ρ  = Density of water ≈ 1 kg/L
 *  COP_factor: effective output multiplier applied by the heat pump
 */

const Product = require('../models/Product');
const Calculation = require('../models/Calculation');

// ─── Seed products used as fallback when the DB has no data ──────────────────

const SEED_PRODUCTS = [
  { id: 'p-001', name: 'VS Pro Inverter 24', capacity: 62.96, capacityUnit: 'kW', cop: 5.86, energyEfficiency: '93.83', refrigerant: 'R32', ecoFriendly: true, badge: 'Best Match', badgeType: 'bestMatch', price: 450000, category: 'domestic', features: ['Best Efficiency', 'Lowest Operating Cost', 'Correct Heating Capacity', 'Lowest Noise Level', 'Recommended for Outdoor Pools'] },
  { id: 'p-002', name: 'VS Inverter 20',     capacity: 62.76, capacityUnit: 'kW', cop: 5.25, energyEfficiency: '90.21', refrigerant: 'R32', ecoFriendly: true, badge: 'Premium',    badgeType: 'premium',   price: 380000, category: 'domestic', features: ['High Efficiency', 'Quiet Operation'] },
  { id: 'p-003', name: 'VS Eco 18',          capacity: 61.82, capacityUnit: 'kW', cop: 4.85, energyEfficiency: '87.60', refrigerant: 'R32', ecoFriendly: true, badge: 'Value',      badgeType: 'value',     price: 290000, category: 'domestic', features: ['Affordable', 'Eco Friendly'] },
  { id: 'p-004', name: 'VS Inverter 16',     capacity: 58.40, capacityUnit: 'kW', cop: 5.02, energyEfficiency: '88.50', refrigerant: 'R32', ecoFriendly: true, badge: null,         badgeType: null,        price: 320000, category: 'domestic', features: [] },
  { id: 'p-005', name: 'VS Eco 15',          capacity: 56.12, capacityUnit: 'kW', cop: 4.65, energyEfficiency: '85.20', refrigerant: 'R32', ecoFriendly: true, badge: null,         badgeType: null,        price: 250000, category: 'domestic', features: [] },
  { id: 'p-006', name: 'VS Pro Inverter 30', capacity: 68.75, capacityUnit: 'kW', cop: 6.10, energyEfficiency: '95.40', refrigerant: 'R32', ecoFriendly: true, badge: null,         badgeType: null,        price: 520000, category: 'commercial', features: [] },
  { id: 'p-007', name: 'VS Commercial 50',   capacity: 120.0, capacityUnit: 'kW', cop: 5.80, energyEfficiency: '92.10', refrigerant: 'R32', ecoFriendly: true, badge: 'Premium',    badgeType: 'premium',   price: 850000, category: 'commercial', features: ['High Capacity', 'Commercial Grade'] },
  { id: 'p-008', name: 'VS Solar Thermo 20', capacity: 45.00, capacityUnit: 'kW', cop: 5.10, energyEfficiency: '89.50', refrigerant: 'R32', ecoFriendly: true, badge: 'Eco',        badgeType: 'value',     price: 360000, category: 'solar',      features: ['Solar Powered', 'Zero Emissions'] },
  { id: 'p-009', name: 'VS Pool Heater 25',  capacity: 55.00, capacityUnit: 'kW', cop: 5.40, energyEfficiency: '91.20', refrigerant: 'R32', ecoFriendly: true, badge: 'Best Match', badgeType: 'bestMatch', price: 410000, category: 'swimming-pool', features: ['Pool Optimized', 'Weather Resistant'] },
  { id: 'p-010', name: 'VindSol Compact Domestic 6kW', capacity: 6.0, capacityUnit: 'kW', cop: 4.50, energyEfficiency: '84.50', refrigerant: 'R32', ecoFriendly: true, badge: 'Compact', badgeType: 'value', price: 125000, category: 'domestic', features: ['Compact Footprint', 'Silent Operation'] },
  { id: 'p-011', name: 'VindSol Domestic Inverter 10kW', capacity: 10.2, capacityUnit: 'kW', cop: 5.10, energyEfficiency: '91.00', refrigerant: 'R32', ecoFriendly: true, badge: 'Popular', badgeType: 'bestMatch', price: 185000, category: 'domestic', features: ['Full DC Inverter', 'Smart App Control'] },
  { id: 'p-012', name: 'VindSol Villa Pro 14kW', capacity: 14.5, capacityUnit: 'kW', cop: 5.35, energyEfficiency: '92.40', refrigerant: 'R32', ecoFriendly: true, badge: 'Premium', badgeType: 'premium', price: 240000, category: 'domestic', features: ['High Water Output 60°C', 'Dual Fan Cooling'] },
  { id: 'p-013', name: 'VindSol Eco Domestic 8kW', capacity: 8.4, capacityUnit: 'kW', cop: 4.70, energyEfficiency: '86.80', refrigerant: 'R32', ecoFriendly: true, badge: 'Value', badgeType: 'value', price: 148000, category: 'domestic', features: ['Affordable Price', 'Quick Heating'] },
  { id: 'p-014', name: 'VindSol Multi-Split 18kW', capacity: 18.0, capacityUnit: 'kW', cop: 5.15, energyEfficiency: '90.50', refrigerant: 'R410A', ecoFriendly: true, badge: null, badgeType: null, price: 295000, category: 'domestic', features: ['Multi-Zone Heating', 'Timer Schedule'] },
  { id: 'p-015', name: 'VindSol Commercial Heavy 100kW', capacity: 100.0, capacityUnit: 'kW', cop: 5.60, energyEfficiency: '94.10', refrigerant: 'R407c', ecoFriendly: true, badge: 'Heavy Duty', badgeType: 'premium', price: 1450000, category: 'commercial', features: ['Dual Scroll Compressors', 'BMS Integration'] },
  { id: 'p-016', name: 'VindSol High Temp Boiler 45kW', capacity: 45.0, capacityUnit: 'kW', cop: 4.90, energyEfficiency: '89.20', refrigerant: 'R134a', ecoFriendly: true, badge: 'High Temp', badgeType: 'bestMatch', price: 640000, category: 'commercial', features: ['Up to 75°C Hot Water', 'Industrial Tube-in-Shell'] },
  { id: 'p-017', name: 'VindSol Hotel Series 120kW', capacity: 120.0, capacityUnit: 'kW', cop: 5.75, energyEfficiency: '95.20', refrigerant: 'R407c', ecoFriendly: true, badge: 'Hotel Grade', badgeType: 'premium', price: 1800000, category: 'commercial', features: ['Cascading Operation', 'Ultra High LPH Output'] },
  { id: 'p-018', name: 'VindSol Hospital Clean-Air 80kW', capacity: 80.0, capacityUnit: 'kW', cop: 5.50, energyEfficiency: '93.50', refrigerant: 'R410A', ecoFriendly: true, badge: 'Clean Tech', badgeType: 'bestMatch', price: 1180000, category: 'commercial', features: ['Anti-Bacterial UV Water Path', 'Redundant Compressors'] },
  { id: 'p-019', name: 'VindSol Resort Pool Heater 35kW', capacity: 35.0, capacityUnit: 'kW', cop: 5.65, energyEfficiency: '93.00', refrigerant: 'R32', ecoFriendly: true, badge: 'Resort Choice', badgeType: 'bestMatch', price: 480000, category: 'swimming-pool', features: ['Titanium Heat Exchanger', 'Saltwater Resistant'] },
  { id: 'p-020', name: 'VindSol Olympic Pool Heater 90kW', capacity: 90.0, capacityUnit: 'kW', cop: 5.90, energyEfficiency: '96.00', refrigerant: 'R410A', ecoFriendly: true, badge: 'Pro Olympic', badgeType: 'premium', price: 1250000, category: 'swimming-pool', features: ['50m Pool Sized', 'All-Season Defrosting'] },
  { id: 'p-021', name: 'VindSol Spa Hydro-Thermo 12kW', capacity: 12.0, capacityUnit: 'kW', cop: 5.20, energyEfficiency: '90.80', refrigerant: 'R32', ecoFriendly: true, badge: 'Hydro Spa', badgeType: 'value', price: 195000, category: 'spa-pool', features: ['40°C Constant Spa Temp', 'Quiet Whispering Fan'] },
  { id: 'p-022', name: 'VindSol Hydro Spa Luxury 16kW', capacity: 16.5, capacityUnit: 'kW', cop: 5.45, energyEfficiency: '92.70', refrigerant: 'R32', ecoFriendly: true, badge: 'Luxury Spa', badgeType: 'premium', price: 260000, category: 'spa-pool', features: ['Rapid Hydro-Heating', 'Touch Screen Remote'] },
  { id: 'p-023', name: 'VindSol Solar Hybrid Dual 25kW', capacity: 25.0, capacityUnit: 'kW', cop: 5.80, energyEfficiency: '94.80', refrigerant: 'R32', ecoFriendly: true, badge: 'Solar Dual', badgeType: 'bestMatch', price: 420000, category: 'solar', features: ['Solar PV Direct Integration', 'Grid Assist Mode'] },
  { id: 'p-024', name: 'VindSol Zero Carbon Solar 35kW', capacity: 35.0, capacityUnit: 'kW', cop: 6.20, energyEfficiency: '97.10', refrigerant: 'R290', ecoFriendly: true, badge: 'Ultra Eco', badgeType: 'premium', price: 590000, category: 'solar', features: ['Natural R290 Refrigerant', 'Maximum Solar COP'] },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Find products whose capacity is within [min, max] kW from the DB or seed list.
 * Also accepts an optional category filter.
 */
const findMatchingProducts = async (requiredKW, categoryHint = null) => {
  const margin = 0.30; // ±30% capacity tolerance
  const min = requiredKW * (1 - margin);
  const max = requiredKW * (1 + margin);

  let products;
  try {
    const query = { capacity: { $gte: min, $lte: max }, isActive: { $ne: false } };
    if (categoryHint) query.category = categoryHint;
    products = await Product.find(query).sort({ capacity: 1 }).limit(6);
    if (!products.length) throw new Error('empty');
  } catch {
    // DB not connected or empty — use seed data
    products = SEED_PRODUCTS.filter(
      (p) =>
        p.capacity >= min &&
        p.capacity <= max &&
        (!categoryHint || p.category === categoryHint)
    );
  }

  return products;
};

const buildResult = (requiredCapacity, products, extra = {}) => ({
  requiredCapacity: parseFloat(requiredCapacity.toFixed(2)),
  unit: 'kW',
  recommendedProducts: products,
  ...extra,
});

// ─── Domestic Hot Water ───────────────────────────────────────────────────────

/**
 * POST /api/calculator/domestic
 *
 * Formula:
 *   Q  = m × Cp × ΔT              (kJ)
 *   P  = Q / (t_seconds × COP)    (kW)
 *
 * where m = waterVolume (litres → kg, ρ=1), Cp=4.186, ΔT=targetTemp−currentTemp,
 * t = heatingTime (hours → seconds), COP = assumed 4.5 (conservative mid-range).
 */
exports.calculateDomestic = async (req, res) => {
  try {
    const { waterVolume, currentTemp, targetTemp, heatingTime } = req.body;

    if (!waterVolume || !currentTemp || !targetTemp || !heatingTime) {
      return res.status(400).json({ message: 'waterVolume, currentTemp, targetTemp, and heatingTime are required' });
    }

    const m   = parseFloat(waterVolume);   // litres → kg (ρ=1)
    const Cp  = 4.186;                     // kJ/kg·°C
    const dT  = parseFloat(targetTemp) - parseFloat(currentTemp);
    const t   = parseFloat(heatingTime) * 3600; // hours → seconds
    const COP = 4.5;                       // conservative effective COP

    if (dT <= 0) return res.status(400).json({ message: 'targetTemp must be greater than currentTemp' });
    if (t <= 0)  return res.status(400).json({ message: 'heatingTime must be greater than 0' });

    const Q = m * Cp * dT;       // total heat energy in kJ
    const P = Q / (t * COP);     // required power in kW

    const products = await findMatchingProducts(P, 'domestic');

    res.status(200).json(buildResult(P, products, {
      inputs: { waterVolume: m, currentTemp, targetTemp, heatingTime, dT },
      formula: 'Q = m × Cp × ΔT; P = Q / (t × COP)',
    }));
  } catch (err) {
    res.status(500).json({ message: 'Calculation failed', error: err.message });
  }
};

// ─── Swimming Pool ────────────────────────────────────────────────────────────

/**
 * POST /api/calculator/swimming-pool
 *
 * Formula (EN14511 / pool industry standard):
 *   Volume (m³) = L × W × D  (if not provided directly)
 *   Mass        = Volume × 1000 kg/m³
 *   Q_heat      = Mass × Cp × ΔT_pool     (initial heat-up)
 *   Q_loss      = Surface × k_loss × ΔT_amb  (ongoing surface loss, simplified)
 *   P           = (Q_heat + Q_loss) / (t_seconds × COP)
 *
 * For simplicity we use a combined coefficient approach:
 *   P (kW) = (volume_m3 × 1.163 × ΔT) + (surface_m2 × ambientFactor)
 * where 1.163 = Cp(kJ) × ρ / 3600 to get kWh, converted to power in kW over 24h.
 */
exports.calculatePool = async (req, res) => {
  try {
    const { poolType, poolLength, poolWidth, poolDepth, poolVolume, currentTemp, targetTemp, ambientTemp } = req.body;

    let volume; // m³
    if (poolVolume) {
      volume = parseFloat(poolVolume);
    } else if (poolLength && poolWidth && poolDepth) {
      volume = parseFloat(poolLength) * parseFloat(poolWidth) * parseFloat(poolDepth);
    } else {
      return res.status(400).json({ message: 'Provide either poolVolume or poolLength + poolWidth + poolDepth' });
    }

    const tCurrent = parseFloat(currentTemp  || 20);
    const tTarget  = parseFloat(targetTemp   || 28);
    const tAmbient = parseFloat(ambientTemp  || 25);

    const dT_pool = tTarget - tCurrent;
    if (dT_pool <= 0) return res.status(400).json({ message: 'targetTemp must be greater than currentTemp' });

    // Surface area estimate (assume rectangular, depth-weighted)
    const surface = poolLength && poolWidth
      ? parseFloat(poolLength) * parseFloat(poolWidth)
      : Math.cbrt(volume * volume) * 1.5; // rough estimate from volume

    // Outdoor pools lose more heat than indoor
    const lossCoeff = poolType === 'Outdoor' ? 0.015 : 0.008; // kW/m²/°C

    // Heat-up energy over 24 hours expressed as power
    const P_heatup = (volume * 1000 * 4.186 * dT_pool) / (24 * 3600); // kW
    const P_loss   = surface * lossCoeff * Math.abs(tTarget - tAmbient); // kW

    const COP = 5.0;
    const P_required = (P_heatup + P_loss) / COP;

    const products = await findMatchingProducts(P_required, 'swimming-pool');

    res.status(200).json(buildResult(P_required, products, {
      inputs: { poolType, volume_m3: volume, surface_m2: parseFloat(surface.toFixed(2)), currentTemp: tCurrent, targetTemp: tTarget, ambientTemp: tAmbient },
      breakdown: { heatUpPower_kW: parseFloat(P_heatup.toFixed(2)), surfaceLoss_kW: parseFloat(P_loss.toFixed(2)) },
      formula: 'P = (Q_heatup + Q_surface_loss) / COP',
    }));
  } catch (err) {
    res.status(500).json({ message: 'Calculation failed', error: err.message });
  }
};

// ─── Commercial Hot Water ─────────────────────────────────────────────────────

/**
 * POST /api/calculator/commercial
 *
 * Formula (same as domestic but at commercial scale with safety factor):
 *   Volume = max(dailyRequirement, numUsers × 50 L/user)
 *   Q      = Volume × Cp × ΔT
 *   P      = Q / (heatingTime × 3600 × COP) × safetyFactor
 *
 * Safety factor = 1.25 for commercial installations.
 */
exports.calculateCommercial = async (req, res) => {
  try {
    const { appType, numUsers, dailyRequirement, tankCapacity, currentTemp, requiredTemp, heatingTime, powerSupply } = req.body;

    if (!currentTemp || !requiredTemp || !heatingTime) {
      return res.status(400).json({ message: 'currentTemp, requiredTemp, and heatingTime are required' });
    }

    // Determine effective volume
    const userVolume   = numUsers        ? parseFloat(numUsers) * 50   : 0; // 50 L per user
    const directVolume = dailyRequirement ? parseFloat(dailyRequirement) : 0;
    const volume = Math.max(userVolume, directVolume, parseFloat(tankCapacity || 0));

    if (volume <= 0) {
      return res.status(400).json({ message: 'Provide numUsers or dailyRequirement to determine volume' });
    }

    const Cp    = 4.186;
    const dT    = parseFloat(requiredTemp) - parseFloat(currentTemp);
    const t     = parseFloat(heatingTime) * 3600;
    const COP   = 4.5;
    const SF    = 1.25; // commercial safety factor

    if (dT <= 0) return res.status(400).json({ message: 'requiredTemp must be greater than currentTemp' });

    const Q = volume * Cp * dT;
    const P = (Q / (t * COP)) * SF;

    const products = await findMatchingProducts(P, 'commercial');

    res.status(200).json(buildResult(P, products, {
      inputs: { appType, volume_L: volume, currentTemp, requiredTemp, heatingTime, powerSupply, safetyFactor: SF },
      formula: 'P = (m × Cp × ΔT) / (t × COP) × SF',
    }));
  } catch (err) {
    res.status(500).json({ message: 'Calculation failed', error: err.message });
  }
};

// ─── Thermodynamic Solar ──────────────────────────────────────────────────────

/**
 * POST /api/calculator/thermodynamic
 *
 * Thermodynamic solar panels operate even in low-irradiance / night conditions.
 * Formula:
 *   Q_daily = dailyUsage × Cp × ΔT       (kJ/day)
 *   P       = Q_daily / (operatingHours × 3600 × COP_solar)
 *
 * COP_solar ≈ 3.0 (conservative for thermodynamic panels)
 * operatingHours = 16 h/day (panels run daytime + some night)
 * Roof area is used to validate / cross-check: ~1 panel (2m²) per 100L capacity.
 */
exports.calculateThermodynamic = async (req, res) => {
  try {
    const { tankCapacity, dailyUsage, currentTemp, requiredTemp, roofArea, location, powerSupply } = req.body;

    if (!dailyUsage || !currentTemp || !requiredTemp) {
      return res.status(400).json({ message: 'dailyUsage, currentTemp, and requiredTemp are required' });
    }

    const usage = parseFloat(dailyUsage);
    const dT    = parseFloat(requiredTemp) - parseFloat(currentTemp);
    if (dT <= 0) return res.status(400).json({ message: 'requiredTemp must be greater than currentTemp' });

    const Cp           = 4.186;
    const COP_solar    = 3.0;
    const operatingHrs = 16;

    const Q_daily = usage * Cp * dT;                             // kJ/day
    const P       = Q_daily / (operatingHrs * 3600 * COP_solar); // kW

    // Panels needed (each ~2m²), validate against available roof area
    const panelsNeeded   = Math.ceil(parseFloat(tankCapacity || dailyUsage) / 100);
    const roofRequired   = panelsNeeded * 2;
    const roofSufficient = roofArea ? parseFloat(roofArea) >= roofRequired : null;

    const products = await findMatchingProducts(P, 'solar');

    res.status(200).json(buildResult(P, products, {
      inputs: { tankCapacity, dailyUsage: usage, currentTemp, requiredTemp, roofArea, location, powerSupply },
      solarInfo: { panelsNeeded, roofAreaRequired_m2: roofRequired, roofSufficient },
      formula: 'P = (dailyUsage × Cp × ΔT) / (operatingHours × 3600 × COP_solar)',
    }));
  } catch (err) {
    res.status(500).json({ message: 'Calculation failed', error: err.message });
  }
};

// ─── Custom Capacity ──────────────────────────────────────────────────────────

/**
 * POST /api/calculator/custom
 *
 * The user already knows their required capacity in kW.
 * Simply find matching products within ±30% of the specified capacity.
 */
exports.calculateCustom = async (req, res) => {
  try {
    const { capacity, powerSupply, category } = req.body;

    if (!capacity) {
      return res.status(400).json({ message: 'capacity (kW) is required' });
    }

    const requiredKW = parseFloat(capacity);
    if (requiredKW <= 0) {
      return res.status(400).json({ message: 'capacity must be a positive number' });
    }

    // Map frontend category label to DB category key
    const categoryMap = { Domestic: 'domestic', Commercial: 'commercial', Solar: 'solar' };
    const categoryKey = categoryMap[category] || null;

    const products = await findMatchingProducts(requiredKW, categoryKey);

    res.status(200).json(buildResult(requiredKW, products, {
      inputs: { capacity: requiredKW, powerSupply, category },
    }));
  } catch (err) {
    res.status(500).json({ message: 'Calculation failed', error: err.message });
  }
};

// ─── Calculation History ──────────────────────────────────────────────────────

/**
 * GET /api/calculator/history
 * Returns the authenticated user's past calculations.
 */
exports.getHistory = async (req, res) => {
  try {
    const calculations = await Calculation.find({ userId: req.user?.id })
      .sort({ createdAt: -1 })
      .limit(20)
      .populate('recommendedProducts', 'name capacity cop price');

    res.status(200).json(calculations);
  } catch (err) {
    res.status(500).json({ message: 'Failed to retrieve history', error: err.message });
  }
};
