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
  { id: 'p-025', name: 'VAIO-200-HP 200L All-in-One', capacity: 1.6, capacityUnit: 'kW', cop: 3.95, energyEfficiency: '89.20', refrigerant: 'R134a', ecoFriendly: true, badge: 'All in One', badgeType: 'bestMatch', price: 165000, category: 'all-in-one', features: ['200L Enamelled Tank', '75°C High Temp', 'Micro-Channel Condenser'] },
  { id: 'p-026', name: 'VAIO-300-HP 300L All-in-One', capacity: 3.3, capacityUnit: 'kW', cop: 4.08, energyEfficiency: '92.10', refrigerant: 'R134a', ecoFriendly: true, badge: 'All in One', badgeType: 'premium', price: 215000, category: 'all-in-one', features: ['300L Enamelled Tank', '75°C High Temp', '75 L/h Capacity'] },
  { id: 'p-027', name: 'VAIO-450-HP 420L All-in-One Heavy', capacity: 5.3, capacityUnit: 'kW', cop: 4.08, energyEfficiency: '92.50', refrigerant: 'R134a', ecoFriendly: true, badge: 'Heavy All-in-One', badgeType: 'premium', price: 295000, category: 'all-in-one', features: ['420L Glass Lined Tank', '118 L/h Capacity', 'Dual Fan Cabinet'] },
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

// ─── Commercial VCHP Seed Models ─────────────────────────────────────────────

const VCHP_COMMERCIAL_MODELS = [
  { model_name: 'VCHP-1720', heating_capacity_kw: 20, heating_capacity_btu: 68240, rated_heated_water_output_lph: 488, rated_outlet_temp: 55, max_outlet_temp: 60, rated_input_power_kw: 4.5, rated_input_current_a: 9, compressor_type: 'Scroll*1', compressor_brand: 'Emerson Copeland / Danfoss', throttle_type: 'EEV', fan_type: 'Axial Low Noise', fan_direction: 'Vertical', fan_count: 1, fan_input_power_w: 250, fan_speed_rpm: 880, evaporator_fin_type: 'Hydrophilic aluminum', evaporator_tube_type: 'Innergroove tube', heat_exchanger_type: 'Shell tube high efficiency', heat_exchanger_count: 1, controller_type: 'LCD', ambient_temp_range: '-10 to 45', refrigerant_type: 'R407C', water_pipe_size: 'Rc1(DN25)', water_flow_m3h: 4.0, cabinet_material: 'Powder coated steel', unit_size: '855x775x1095', weight_kg: 175 },
  { model_name: 'VCHP-2124', heating_capacity_kw: 22, heating_capacity_btu: 75064, rated_heated_water_output_lph: 541, rated_outlet_temp: 55, max_outlet_temp: 60, rated_input_power_kw: 5.0, rated_input_current_a: 10, compressor_type: 'Scroll*1', compressor_brand: 'Emerson Copeland / Danfoss', throttle_type: 'EEV', fan_type: 'Axial Low Noise', fan_direction: 'Vertical', fan_count: 1, fan_input_power_w: 250, fan_speed_rpm: 880, evaporator_fin_type: 'Hydrophilic aluminum', evaporator_tube_type: 'Innergroove tube', heat_exchanger_type: 'Shell tube high efficiency', heat_exchanger_count: 1, controller_type: 'LCD', ambient_temp_range: '-10 to 45', refrigerant_type: 'R407C', water_pipe_size: 'Rc1(DN25)', water_flow_m3h: 4.0, cabinet_material: 'Powder coated steel', unit_size: '855x775x1095', weight_kg: 175 },
  { model_name: 'VCHP-2528', heating_capacity_kw: 27, heating_capacity_btu: 92124, rated_heated_water_output_lph: 648, rated_outlet_temp: 55, max_outlet_temp: 60, rated_input_power_kw: 6.0, rated_input_current_a: 12, compressor_type: 'Scroll*1', compressor_brand: 'Emerson Copeland / Danfoss', throttle_type: 'EEV', fan_type: 'Axial Low Noise', fan_direction: 'Vertical', fan_count: 1, fan_input_power_w: 250, fan_speed_rpm: 880, evaporator_fin_type: 'Hydrophilic aluminum', evaporator_tube_type: 'Innergroove tube', heat_exchanger_type: 'Shell tube high efficiency', heat_exchanger_count: 1, controller_type: 'LCD', ambient_temp_range: '-10 to 45', refrigerant_type: 'R407C', water_pipe_size: 'Rc1(DN25)', water_flow_m3h: 5.0, cabinet_material: 'Powder coated steel', unit_size: '855x775x1095', weight_kg: 210 },
  { model_name: 'VCHP-3640', heating_capacity_kw: 40, heating_capacity_btu: 136480, rated_heated_water_output_lph: 1000, rated_outlet_temp: 55, max_outlet_temp: 60, rated_input_power_kw: 9.2, rated_input_current_a: 18, compressor_type: 'Scroll*2', compressor_brand: 'Emerson Copeland / Danfoss', throttle_type: 'EEV', fan_type: 'Axial Low Noise', fan_direction: 'Vertical', fan_count: 2, fan_input_power_w: 250, fan_speed_rpm: 880, evaporator_fin_type: 'Hydrophilic aluminum', evaporator_tube_type: 'Innergroove tube', heat_exchanger_type: 'Shell tube high efficiency', heat_exchanger_count: 2, controller_type: 'LCD', ambient_temp_range: '-10 to 45', refrigerant_type: 'R407C', water_pipe_size: 'Rc1-1/2(DN40)', water_flow_m3h: 8.0, cabinet_material: 'Powder coated steel', unit_size: '1400x810x1080', weight_kg: 350 },
  { model_name: 'VCHP-4247', heating_capacity_kw: 47, heating_capacity_btu: 160364, rated_heated_water_output_lph: 1172, rated_outlet_temp: 55, max_outlet_temp: 60, rated_input_power_kw: 10.8, rated_input_current_a: 21, compressor_type: 'Scroll*2', compressor_brand: 'Emerson Copeland / Danfoss', throttle_type: 'EEV', fan_type: 'Axial Low Noise', fan_direction: 'Vertical', fan_count: 2, fan_input_power_w: 550, fan_speed_rpm: 880, evaporator_fin_type: 'Hydrophilic aluminum', evaporator_tube_type: 'Innergroove tube', heat_exchanger_type: 'Shell tube high efficiency', heat_exchanger_count: 2, controller_type: 'LCD', ambient_temp_range: '-10 to 45', refrigerant_type: 'R407C', water_pipe_size: 'Rc1-1/2(DN40)', water_flow_m3h: 9.5, cabinet_material: 'Powder coated steel', unit_size: '1550x845x1180', weight_kg: 400 },
  { model_name: 'VCHP-5058', heating_capacity_kw: 58, heating_capacity_btu: 197896, rated_heated_water_output_lph: 1463, rated_outlet_temp: 55, max_outlet_temp: 60, rated_input_power_kw: 13.5, rated_input_current_a: 26.3, compressor_type: 'Scroll*2', compressor_brand: 'Emerson Copeland / Danfoss', throttle_type: 'EEV', fan_type: 'Axial Low Noise', fan_direction: 'Vertical', fan_count: 2, fan_input_power_w: 550, fan_speed_rpm: 910, evaporator_fin_type: 'Hydrophilic aluminum', evaporator_tube_type: 'Innergroove tube', heat_exchanger_type: 'Shell tube high efficiency', heat_exchanger_count: 2, controller_type: 'LCD', ambient_temp_range: '-10 to 45', refrigerant_type: 'R407C', water_pipe_size: 'Rc1-1/2(DN40)', water_flow_m3h: 12.0, cabinet_material: 'Powder coated steel', unit_size: '1550x845x1180', weight_kg: 460 },
  { model_name: 'VCHP-6068', heating_capacity_kw: 68, heating_capacity_btu: 232016, rated_heated_water_output_lph: 1671, rated_outlet_temp: 55, max_outlet_temp: 60, rated_input_power_kw: 15.2, rated_input_current_a: 31, compressor_type: 'Scroll*2', compressor_brand: 'Emerson Copeland / Danfoss', throttle_type: 'EEV', fan_type: 'Axial Low Noise', fan_direction: 'Vertical', fan_count: 2, fan_input_power_w: 550, fan_speed_rpm: 910, evaporator_fin_type: 'Hydrophilic aluminum', evaporator_tube_type: 'Innergroove tube', heat_exchanger_type: 'Shell tube high efficiency', heat_exchanger_count: 2, controller_type: 'LCD', ambient_temp_range: '-10 to 45', refrigerant_type: 'R407C', water_pipe_size: 'Rc1-1/2(DN40)', water_flow_m3h: 13.2, cabinet_material: 'Powder coated steel', unit_size: '2000x1005x1865', weight_kg: 595 },
  { model_name: 'VCHP-7076', heating_capacity_kw: 76, heating_capacity_btu: 259312, rated_heated_water_output_lph: 1913, rated_outlet_temp: 55, max_outlet_temp: 60, rated_input_power_kw: 17.7, rated_input_current_a: 34.5, compressor_type: 'Scroll*2', compressor_brand: 'Emerson Copeland / Danfoss', throttle_type: 'EEV', fan_type: 'Axial Low Noise', fan_direction: 'Vertical', fan_count: 2, fan_input_power_w: 750, fan_speed_rpm: 940, evaporator_fin_type: 'Hydrophilic aluminum', evaporator_tube_type: 'Innergroove tube', heat_exchanger_type: 'Shell tube high efficiency', heat_exchanger_count: 2, controller_type: 'LCD', ambient_temp_range: '-10 to 45', refrigerant_type: 'R407C', water_pipe_size: 'Rc2(DN50)', water_flow_m3h: 15.5, cabinet_material: 'Powder coated steel', unit_size: '2000x1005x1865', weight_kg: 730 },
  { model_name: 'VCHP-8896', heating_capacity_kw: 96, heating_capacity_btu: 327552, rated_heated_water_output_lph: 2417, rated_outlet_temp: 55, max_outlet_temp: 60, rated_input_power_kw: 22.4, rated_input_current_a: 43.6, compressor_type: 'Scroll*2', compressor_brand: 'Emerson Copeland / Danfoss', throttle_type: 'EEV', fan_type: 'Axial Low Noise', fan_direction: 'Vertical', fan_count: 2, fan_input_power_w: 750, fan_speed_rpm: 940, evaporator_fin_type: 'Hydrophilic aluminum', evaporator_tube_type: 'Innergroove tube', heat_exchanger_type: 'Shell tube high efficiency', heat_exchanger_count: 2, controller_type: 'LCD', ambient_temp_range: '-10 to 45', refrigerant_type: 'R407C', water_pipe_size: 'Rc2(DN50)', water_flow_m3h: 19.5, cabinet_material: 'Powder coated steel', unit_size: '2010x1165x2025', weight_kg: 870 },
  { model_name: 'VCHP-100120', heating_capacity_kw: 115, heating_capacity_btu: 394086, rated_heated_water_output_lph: 2923, rated_outlet_temp: 55, max_outlet_temp: 60, rated_input_power_kw: 26.0, rated_input_current_a: 52, compressor_type: 'Scroll*4', compressor_brand: 'Emerson Copeland / Danfoss', throttle_type: 'EEV', fan_type: 'Axial Low Noise', fan_direction: 'Vertical', fan_count: 3, fan_input_power_w: 550, fan_speed_rpm: 910, evaporator_fin_type: 'Hydrophilic aluminum', evaporator_tube_type: 'Innergroove tube', heat_exchanger_type: 'Shell tube high efficiency', heat_exchanger_count: 4, controller_type: 'LCD', ambient_temp_range: '-10 to 45', refrigerant_type: 'R407C', water_pipe_size: 'Rc2(DN50)', water_flow_m3h: 24.0, cabinet_material: 'Powder coated steel', unit_size: '2315x1165x2035', weight_kg: 1050 },
  { model_name: 'VCHP-140160', heating_capacity_kw: 150, heating_capacity_btu: 511800, rated_heated_water_output_lph: 3796, rated_outlet_temp: 55, max_outlet_temp: 60, rated_input_power_kw: 34.0, rated_input_current_a: 68, compressor_type: 'Scroll*4', compressor_brand: 'Emerson Copeland / Danfoss', throttle_type: 'EEV', fan_type: 'Axial Low Noise', fan_direction: 'Vertical', fan_count: 4, fan_input_power_w: 750, fan_speed_rpm: 940, evaporator_fin_type: 'Hydrophilic aluminum', evaporator_tube_type: 'Innergroove tube', heat_exchanger_type: 'Shell tube high efficiency', heat_exchanger_count: 4, controller_type: 'LCD', ambient_temp_range: '-10 to 45', refrigerant_type: 'R407C', water_pipe_size: 'Rc2-1/2(DN65)', water_flow_m3h: 30.0, cabinet_material: 'Powder coated steel', unit_size: '2000x2010x1865', weight_kg: 1350 },
  { model_name: 'VCHP-180200', heating_capacity_kw: 190, heating_capacity_btu: 648280, rated_heated_water_output_lph: 4809, rated_outlet_temp: 55, max_outlet_temp: 60, rated_input_power_kw: 43.0, rated_input_current_a: 86, compressor_type: 'Scroll*4', compressor_brand: 'Emerson Copeland / Danfoss', throttle_type: 'EEV', fan_type: 'Axial Low Noise', fan_direction: 'Vertical', fan_count: 4, fan_input_power_w: 750, fan_speed_rpm: 940, evaporator_fin_type: 'Hydrophilic aluminum', evaporator_tube_type: 'Innergroove tube', heat_exchanger_type: 'Shell tube high efficiency', heat_exchanger_count: 4, controller_type: 'LCD', ambient_temp_range: '-10 to 45', refrigerant_type: 'R407C', water_pipe_size: 'Rc2-1/2(DN65)', water_flow_m3h: 39.0, cabinet_material: 'Powder coated steel', unit_size: '2010x2330x2025', weight_kg: 1500 },
];

// ─── Commercial Hot Water ─────────────────────────────────────────────────────

/**
 * POST /api/calculator/commercial
 *
 * Implements commercial hot water sizing logic with auto-calculated energy & system recommendations:
 * Inputs:
 *  - flats (e.g. 266)
 *  - occupancyPerFlat (e.g. 2)
 *  - waterPerPerson (default: 40 L)
 *  - diversityFactor (70%, 75%, 80%)
 *  - workingHours (5, 6, 7, 7.5 hrs)
 *  - coldWaterTemp (°C, default 11)
 *  - hotWaterTemp (°C, default 60)
 */
exports.calculateCommercial = async (req, res) => {
  try {
    let {
      flats,
      occupancyPerFlat,
      waterPerPerson,
      diversityFactor,
      workingHours,
      coldWaterTemp,
      hotWaterTemp,
      numUsers,
      dailyRequirement,
      currentTemp,
      requiredTemp,
      heatingTime
    } = req.body;

    const numFlats = parseFloat(flats || (numUsers ? 1 : 266));
    const occupancy = parseFloat(occupancyPerFlat || (numUsers ? numUsers : 2));
    const litersPerPerson = parseFloat(waterPerPerson || 40);
    const divFactorPct = parseFloat(diversityFactor || 70);
    const hours = parseFloat(workingHours || heatingTime || 7.5);
    const tCold = parseFloat(coldWaterTemp || currentTemp || 11);
    const tHot = parseFloat(hotWaterTemp || requiredTemp || 60);

    // Section 2: Auto Calculations
    const totalOccupants = Math.round(numFlats * occupancy);
    const totalWaterRequirement = Math.round(totalOccupants * litersPerPerson);
    const diversifiedDemand = Math.round(totalWaterRequirement * (divFactorPct / 100));
    const tempRise = Math.max(0, tHot - tCold);

    if (tempRise <= 0) {
      return res.status(400).json({ message: 'Hot water temperature must be greater than cold water temperature' });
    }
    if (hours <= 0) {
      return res.status(400).json({ message: 'Working hours must be greater than 0' });
    }

    // Energy Calculations:
    // Q = m * c * ΔT  (m = mass of water in kg = litres, c = 1 kcal/kg°C)
    // Energy (kcal/hr) = (diversifiedDemand * tempRise) / workingHours
    const energyKcalHr = Math.round((diversifiedDemand * tempRise) / hours);
    // Energy (kW) = kcal/hr / 860
    const energyKw = parseFloat((energyKcalHr / 860).toFixed(2));

    // Section 3: Recommendation Logic
    let targetModel = VCHP_COMMERCIAL_MODELS.find((m) => m.model_name === 'VCHP-5058');
    if (energyKw <= 25) {
      targetModel = VCHP_COMMERCIAL_MODELS.find((m) => m.model_name === 'VCHP-2124') || targetModel;
    } else if (energyKw <= 35) {
      targetModel = VCHP_COMMERCIAL_MODELS.find((m) => m.model_name === 'VCHP-2528') || targetModel;
    } else if (energyKw <= 50) {
      targetModel = VCHP_COMMERCIAL_MODELS.find((m) => m.model_name === 'VCHP-3640') || targetModel;
    } else if (energyKw > 150) {
      targetModel = VCHP_COMMERCIAL_MODELS.find((m) => m.model_name === 'VCHP-100120') || targetModel;
    }

    const unitCapacityKw = targetModel.heating_capacity_kw;
    const workingUnits = Math.ceil(energyKw / unitCapacityKw);
    const standbyUnits = 1;
    const unitsCount = workingUnits + standbyUnits;
    const configString = `${unitsCount} units (${targetModel.rated_heated_water_output_lph || 1250} LPH, ${workingUnits}W+${standbyUnits}S)`;

    const totalOutputKw = unitsCount * unitCapacityKw;
    const heatPumpInputKw = targetModel.rated_input_power_kw;
    const totalInputKw = parseFloat((unitsCount * heatPumpInputKw).toFixed(2));
    const storageTanksCount = unitsCount;
    const tankCapacityLiters = 5000;

    const recommendations = {
      bestMatch: {
        name: targetModel.model_name,
        modelName: targetModel.model_name,
        heatingCapacityKw: targetModel.heating_capacity_kw,
        heatingCapacityBtu: targetModel.heating_capacity_btu,
        ratedHeatedWaterOutputLph: targetModel.rated_heated_water_output_lph,
        ratedInputPowerKw: targetModel.rated_input_power_kw,
        ratedInputCurrentA: targetModel.rated_input_current_a,
        cop: parseFloat((targetModel.heating_capacity_kw / targetModel.rated_input_power_kw).toFixed(2)),
        specs: targetModel,
      },
      systemDesign: {
        numberHeatPumps: unitsCount,
        unitsConfig: configString,
        workingUnits,
        standbyUnits,
        totalOutputKw,
        heatPumpInputKw,
        totalInputKw,
        storageTanksCount,
        tankCapacityLiters,
      },
    };

    res.status(200).json({
      requiredCapacity: energyKw,
      unit: 'kW',
      calculation: {
        totalOccupants,
        totalWaterRequirementLiters: totalWaterRequirement,
        diversifiedDemandLiters: diversifiedDemand,
        tempRiseC: tempRise,
        energyKcalHr,
        requiredHeatingCapacityKw: energyKw,
      },
      recommendations,
      inputs: {
        flats: numFlats,
        occupancyPerFlat: occupancy,
        waterPerPerson: litersPerPerson,
        diversityFactor: divFactorPct,
        workingHours: hours,
        coldWaterTemp: tCold,
        hotWaterTemp: tHot,
      },
    });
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
