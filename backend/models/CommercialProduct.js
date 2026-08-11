const mongoose = require('mongoose');

/**
 * CommercialProduct — VCHP Heat Pump Series
 * Schema mirrors the VCHP_MODELS array in frontend/src/data/mockData.js
 */
const commercialProductSchema = new mongoose.Schema(
  {
    // ── Identity ─────────────────────────────────────────────────────────────
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    model: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // ── Display / Listing ────────────────────────────────────────────────────
    name: { type: String, trim: true },
    category: { type: String, default: 'commercial', trim: true },
    badge: { type: String, default: null },
    badgeType: { type: String, default: null },

    // ── Heating Capacity ─────────────────────────────────────────────────────
    heatingCapacityKW: { type: Number, required: true },
    heatingCapacityBTU: { type: Number },

    // ── Water Output ─────────────────────────────────────────────────────────
    waterOutput: {
      test1_LPH: { type: Number },
      test2_LPH: { type: Number, default: null },
    },
    ratedOutletTempC: { type: Number, default: 55 },
    maxOutletTempC:   { type: Number, default: 60 },

    // ── Electrical ───────────────────────────────────────────────────────────
    powerKW:  { type: Number, required: true },
    currentA: { type: Number },
    cop:      { type: String },                 // stored as string ("4.44")

    // ── Compressor / Fan ─────────────────────────────────────────────────────
    compressor: { type: String, default: 'Scroll x1' },
    fan: {
      count:    { type: Number, default: 1 },
      powerW:   { type: Number },
      speedRPM: { type: Number },
    },

    // ── Heat Exchanger & Plumbing ─────────────────────────────────────────────
    heatExchangerCount: { type: Number, default: 1 },
    pipeSize:           { type: String },
    flowRate:           { type: Number },

    // ── Physical ─────────────────────────────────────────────────────────────
    dimensions: { type: String },
    weightKG:   { type: Number },

    // ── Pricing ──────────────────────────────────────────────────────────────
    priceRange: { type: String },   // e.g. "₹3,20,000 – ₹3,50,000"
    price:      { type: String },   // single display price (PRODUCTS list)

    // ── Features & Specs (PRODUCTS list) ────────────────────────────────────
    features:       { type: [String], default: [] },
    refrigerant:    { type: String, default: 'R407C' },
    ecoFriendly:    { type: Boolean, default: true },
    capacityUnit:   { type: String, default: 'kW' },
    waterOutputLPH: { type: Number },          // alias for waterOutput.test1_LPH

    // ── Defaults inherited from VCHP_GLOBAL_SPECS ────────────────────────────
    powerSupply:      { type: String, default: '380–415V / 3PH / 50Hz' },
    compressorBrand:  { type: String, default: 'Emerson Copeland / Danfoss' },
    throttleType:     { type: String, default: 'Electronic Expansion Valve (EEV)' },
    fanType:          { type: String, default: 'Low noise high efficiency axial' },
    fanDirection:     { type: String, default: 'Vertical' },
    evaporatorFinType:  { type: String, default: 'Hydrophilic aluminium' },
    evaporatorTubeType: { type: String, default: 'Innergroove tube' },
    heatExchangerType:  { type: String, default: 'High efficiency tube in shell' },
    controller:       { type: String, default: 'Intelligent & LCD' },
    ambientTempRange: { type: String, default: '-10°C to +45°C' },
    cabinet:          { type: String, default: 'Powder coated steel' },

    // ── Status ───────────────────────────────────────────────────────────────
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CommercialProduct', commercialProductSchema);
