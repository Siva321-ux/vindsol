/**
 * Calculator Utilities
 * Sizing algorithm & recommendation generator for VindSol Heat Pumps.
 */

export const VCHP_SERIES_MODELS = [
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

export function getComprehensiveRecommendations(requiredKW, diversifiedDemand = 10000) {
  const sorted = [...VCHP_SERIES_MODELS].sort((a, b) => a.heatingCapacityKW - b.heatingCapacityKW);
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

  // 4. Scalable Compact Array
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

  // 5. Hybrid Mixed Dual-Model Combination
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
