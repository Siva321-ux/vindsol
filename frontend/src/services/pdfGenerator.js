import { Platform } from 'react-native';
import { VCHP_MODELS, getComprehensiveRecommendations } from '../data/mockData';

/**
 * Generate Daikin / Schneider / Siemens / Tesla Energy Style Enterprise Engineering PDF Report
 */
export function generateCommercialPDFHTML(calcResult) {
  const modelsList = Array.isArray(VCHP_MODELS) ? VCHP_MODELS : [];

  const {
    flats = 266,
    occupancyPerFlat = 2,
    waterPerPerson = 40,
    diversityFactor = 70,
    workingHours = 7.5,
    coldWaterTemp = 11,
    hotWaterTemp = 60,
    totalOccupants = 532,
    totalWaterDemand = 21280,
    diversifiedDemand = 14896,
    tempRise = 49,
    requiredEnergyKcal = 97321,
    requiredKW = 113.16,
    allRecommendations = [],
    projectName: rawProjectName,
    type = 'commercial',
  } = calcResult || {};

  const displayProjectName =
    rawProjectName && rawProjectName !== '266 Flat Residential Complex'
      ? rawProjectName
      : flats
      ? `${flats} Flat Residential Complex`
      : 'Commercial Heat Pump System';

  let reportSubTitle = 'Commercial Heat Pump Design Report';
  if (type === 'domestic' || calcResult?.type === 'domestic') {
    reportSubTitle = 'Domestic Hot Water Heat Pump Design Report';
  } else if (type === 'pool' || calcResult?.type === 'pool') {
    reportSubTitle = 'Swimming Pool Heat Pump Sizing Report';
  } else if (type === 'thermodynamic' || calcResult?.type === 'thermodynamic') {
    reportSubTitle = 'Thermodynamic Solar System Design Report';
  } else if (type === 'custom' || calcResult?.type === 'custom') {
    reportSubTitle = 'Custom Thermal Capacity Engineering Report';
  } else if (calcResult?.systemType) {
    reportSubTitle = `${calcResult.systemType} Design Report`;
  }

  const requiredWaterL = calcResult?.diversifiedDemand || calcResult?.totalWaterRequirement || (type === 'pool' ? 100000 : 14896);

  // Ensure 5 recommendation options exist
  const optionsList =
    allRecommendations.length >= 5
      ? allRecommendations
      : getComprehensiveRecommendations(requiredKW, requiredWaterL, workingHours);

  const primaryOpt = optionsList[0] || {};
  const primaryModel = primaryOpt.model || modelsList[0] || {};
  const installedKW = primaryOpt.totalOutputKW || primaryModel.heatingCapacityKW || requiredKW;
  const copVal = primaryModel.cop || '4.42';
  const waterFlowLPH = primaryModel.waterOutput?.test1_LPH || Math.round((installedKW * 860) / 40);

  const diffKW = parseFloat((installedKW - requiredKW).toFixed(2));
  const diffPercent = requiredKW > 0 ? parseFloat(((diffKW / requiredKW) * 100).toFixed(2)) : 0;
  const estSavings = (requiredKW * 0.024 * 365 * 0.65).toFixed(1);

  // Filter matching VCHP models satisfying load
  const matchingModels = modelsList
    .filter((m) => m.heatingCapacityKW >= 40)
    .sort((a, b) => a.heatingCapacityKW - b.heatingCapacityKW);

  const reportDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const reportRef = `REP-2026-VCHP-${Math.floor(10000 + Math.random() * 90000)}`;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VindSol ${reportSubTitle}</title>
  <style>
    @media print {
      body { margin: 0; padding: 0; background: #FFF; }
      .page-break { page-break-after: always; }
      .no-break { page-break-inside: avoid; }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      background-color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #0F172A;
      line-height: 1.5;
    }
    .page-container {
      max-width: 900px;
      margin: 0 auto;
      background: #FFFFFF;
      padding: 36px 44px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    }

    /* ── PAGE 1: ENTERPRISE COVER PAGE ── */
    .cover-card {
      min-height: 980px;
      background: linear-gradient(145deg, #064E3B 0%, #047857 60%, #065F46 100%);
      color: #FFFFFF;
      padding: 48px;
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      overflow: hidden;
      margin-bottom: 40px;
      page-break-after: always;
    }
    .cover-card::before {
      content: "";
      position: absolute;
      top: -100px; right: -100px;
      width: 400px; height: 400px;
      background: rgba(255,255,255,0.05);
      border-radius: 50%;
    }
    .cover-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .brand-logo-text {
      font-size: 32px;
      font-weight: 900;
      letter-spacing: 2px;
      color: #FFFFFF;
      margin: 0;
    }
    .brand-tag {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1.5px;
      color: #A7F3D0;
      text-transform: uppercase;
      margin-top: 2px;
    }
    .status-ribbon {
      background: #059669;
      color: #FFFFFF;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1px;
      text-transform: uppercase;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
    .cover-body {
      margin-top: 60px;
      margin-bottom: 60px;
    }
    .cover-main-title {
      font-size: 36px;
      font-weight: 900;
      line-height: 1.15;
      color: #FFFFFF;
      margin-bottom: 12px;
    }
    .cover-sub-title {
      font-size: 18px;
      color: #D1FAE5;
      font-weight: 500;
      margin-bottom: 40px;
    }
    .cover-hero-graphic {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      padding: 24px;
      display: flex;
      gap: 20px;
      align-items: center;
    }
    .cover-hero-stat {
      flex: 1;
    }
    .cover-hero-label {
      font-size: 11px;
      color: #A7F3D0;
      text-transform: uppercase;
      font-weight: 700;
      letter-spacing: 0.5px;
    }
    .cover-hero-val {
      font-size: 28px;
      font-weight: 900;
      color: #FFFFFF;
      margin-top: 4px;
    }

    .cover-meta-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      background: rgba(0, 0, 0, 0.2);
      padding: 20px 24px;
      border-radius: 12px;
    }
    .cover-meta-item {
      font-size: 13px;
    }
    .cover-meta-item strong {
      color: #A7F3D0;
    }

    /* ── RUNNING HEADER & FOOTER ── */
    .running-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 12px;
      border-bottom: 2px solid #059669;
      margin-bottom: 28px;
    }
    .header-logo {
      font-size: 16px;
      font-weight: 900;
      color: #059669;
      letter-spacing: 1px;
    }
    .header-doc-info {
      font-size: 11px;
      color: #64748B;
      font-weight: 600;
    }

    .running-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 14px;
      border-top: 1px solid #E2E8F0;
      margin-top: 40px;
      font-size: 10px;
      color: #64748B;
    }

    /* ── EXECUTIVE SUMMARY ── */
    .exec-card {
      background: #F0FDF4;
      border: 1.5px solid #BBF7D0;
      border-radius: 12px;
      padding: 20px 24px;
      margin-bottom: 28px;
    }
    .exec-title {
      font-size: 15px;
      font-weight: 800;
      color: #065F46;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .exec-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }
    .exec-item {
      background: #FFFFFF;
      padding: 10px 14px;
      border-radius: 8px;
      border: 1px solid #E2E8F0;
    }
    .exec-label {
      font-size: 11px;
      color: #64748B;
      font-weight: 600;
    }
    .exec-val {
      font-size: 14px;
      font-weight: 800;
      color: #0F172A;
      margin-top: 2px;
    }

    /* ── KPI DASHBOARD ── */
    .kpi-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
      margin-bottom: 28px;
    }
    .kpi-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 16px;
      text-align: center;
      box-shadow: 0 2px 6px rgba(0,0,0,0.02);
    }
    .kpi-card-green {
      border-color: #A7F3D0;
      background: #ECFDF5;
    }
    .kpi-label {
      font-size: 11px;
      font-weight: 700;
      color: #64748B;
      text-transform: uppercase;
    }
    .kpi-val {
      font-size: 26px;
      font-weight: 900;
      color: #0F172A;
      margin: 4px 0;
    }
    .kpi-sub {
      font-size: 10px;
      color: #059669;
      font-weight: 700;
    }

    /* ── VISUAL CHARTS & COMPARISON BARS ── */
    .chart-box {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 28px;
    }
    .chart-title {
      font-size: 13px;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 14px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .chart-bar-wrap {
      margin-bottom: 12px;
    }
    .chart-bar-header {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .chart-bar-track {
      height: 12px;
      background: #E2E8F0;
      border-radius: 6px;
      overflow: hidden;
      display: flex;
    }
    .chart-bar-fill {
      height: 100%;
      background: #059669;
    }
    .chart-bar-fill-secondary {
      height: 100%;
      background: #0288D1;
    }

    /* ── RECOMMENDATION REASONING BOX ── */
    .logic-box {
      background: #F8FAFC;
      border: 1.5px solid #CBD5E1;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 28px;
    }
    .logic-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-top: 10px;
    }
    .logic-item {
      background: #FFFFFF;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid #E2E8F0;
    }

    /* ── RECOMMENDATION RANKING CARDS ── */
    .rank-card {
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 18px 20px;
      margin-bottom: 14px;
      background: #FFFFFF;
      position: relative;
    }
    .rank-card-recommended {
      border: 2px solid #059669;
      background: #FFFFFF;
      box-shadow: 0 4px 12px rgba(5, 150, 105, 0.08);
    }
    .rank-badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 800;
      color: #FFFFFF;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }
    .rank-1-badge { background: #059669; }
    .rank-2-badge { background: #0288D1; }
    .rank-3-badge { background: #D97706; }
    .rank-4-badge { background: #7C3AED; }
    .rank-5-badge { background: #DC2626; }

    .rank-title {
      font-size: 16px;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 4px;
    }
    .rank-spec-row {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: #475569;
      padding: 6px 0;
      border-bottom: 1px solid #F1F5F9;
    }

    /* ── SCHEMATIC DIAGRAM ── */
    .flow-diagram {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 28px;
    }
    .flow-step {
      text-align: center;
      flex: 1;
      background: #FFFFFF;
      padding: 12px;
      border-radius: 8px;
      border: 1px solid #CBD5E1;
    }
    .flow-icon {
      font-size: 20px;
      margin-bottom: 4px;
    }
    .flow-step-title {
      font-size: 12px;
      font-weight: 800;
      color: #0F172A;
    }
    .flow-step-sub {
      font-size: 10px;
      color: #64748B;
    }
    .flow-arrow {
      font-size: 18px;
      color: #059669;
      font-weight: 900;
      padding: 0 8px;
    }

    /* ── TABLES STYLING ── */
    .section-title {
      font-size: 15px;
      font-weight: 800;
      color: #0F172A;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-top: 28px;
      margin-bottom: 12px;
      border-left: 4px solid #059669;
      padding-left: 10px;
    }
    .data-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 28px;
      font-size: 12px;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      overflow: hidden;
    }
    .data-table th {
      background-color: #065F46;
      color: #FFFFFF;
      font-weight: 800;
      text-transform: uppercase;
      padding: 10px 12px;
      font-size: 11px;
      letter-spacing: 0.5px;
      text-align: left;
    }
    .data-table td {
      padding: 10px 12px;
      border-bottom: 1px solid #E2E8F0;
      color: #1E293B;
    }
    .data-table tr:nth-child(even) td {
      background-color: #F8FAFC;
    }
    .data-table tr:nth-child(odd) td {
      background-color: #FFFFFF;
    }

    /* ── FINANCIALS ── */
    .financial-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
      margin-bottom: 28px;
    }
    .fin-card {
      background: #F0FDF4;
      border: 1px solid #A7F3D0;
      border-radius: 12px;
      padding: 16px;
      text-align: center;
    }
    .fin-val {
      font-size: 22px;
      font-weight: 900;
      color: #059669;
    }
    .fin-label {
      font-size: 11px;
      font-weight: 700;
      color: #065F46;
      margin-top: 2px;
    }

    /* ── VAIO PDF SPECIFICATION MATRIX TABLE STYLING ── */
    .vaio-matrix-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 16px;
      font-size: 11px;
      border: 2px solid #0284C7;
      border-radius: 10px;
      overflow: hidden;
    }
    .vaio-matrix-table th {
      background-color: #164E63;
      color: #FFFFFF;
      font-weight: 800;
      text-transform: uppercase;
      padding: 10px 12px;
      font-size: 12px;
      letter-spacing: 0.5px;
      text-align: center;
      border-right: 1px solid rgba(255,255,255,0.2);
    }
    .vaio-matrix-table th:first-child {
      background-color: #0F3B55;
      text-align: left;
      width: 28%;
    }
    .vaio-matrix-table td.key-col {
      background-color: #0284C7;
      color: #FFFFFF;
      font-weight: 700;
      padding: 8px 12px;
      border-bottom: 1px solid #0284C7;
      width: 28%;
    }
    .vaio-matrix-table td.val-col {
      padding: 8px 12px;
      border-bottom: 1px solid #E2E8F0;
      color: #0F172A;
      text-align: center;
      font-weight: 600;
    }
    .vaio-matrix-table tr:nth-child(even) td.val-col {
      background-color: #F8FAFC;
    }
    .vaio-matrix-table tr:nth-child(odd) td.val-col {
      background-color: #FFFFFF;
    }
    .vaio-warranty-row {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      margin-top: 10px;
      margin-bottom: 28px;
    }
    .vaio-warranty-card {
      flex: 1;
      background: #FFFBEB;
      border: 1.5px solid #FCD34D;
      border-radius: 8px;
      padding: 10px;
      text-align: center;
    }
    .vaio-warranty-num {
      font-size: 22px;
      font-weight: 900;
      color: #D97706;
    }
    .vaio-warranty-txt {
      font-size: 9px;
      font-weight: 800;
      color: #B45309;
      text-transform: uppercase;
    }
    .vaio-warranty-sub {
      font-size: 9px;
      font-weight: 700;
      color: #92400E;
      margin-top: 2px;
    }
  </style>
</head>
<body>

<div class="page-container">

  <!-- ── RUNNING HEADER ── -->
  <div class="running-header" style="margin-bottom: 24px;">
    <div>
      <span class="header-logo">VINDSOL</span>
      <span style="font-size: 11px; color: #64748B; margin-left: 8px;">| ${reportSubTitle}</span>
    </div>
    <div class="header-doc-info">Ref: ${reportRef} • ${reportDate}</div>
  </div>

  <div style="margin-bottom: 16px;">
    <h2 style="font-size: 20px; font-weight: 900; color: #0F172A; margin: 0 0 4px 0;">${displayProjectName} — System Recommendation Matrix</h2>
    <p style="font-size: 13px; color: #475569; margin: 0;">Required Thermal Capacity: <strong>${requiredKW} kW</strong> | Daily Water Demand: <strong>${requiredWaterL.toLocaleString()} L/day</strong></p>
  </div>

  <!-- ── DYNAMIC RECOMMENDED SYSTEMS SPECIFICATION MATRIX TABLE ── -->
  <table class="vaio-matrix-table">
    <thead>
      <tr>
        <th>MODEL</th>
        ${optionsList.slice(0, 5).map((opt, i) => `<th>${opt.model?.model || (i === 0 ? 'VAIO-200-HP' : i === 1 ? 'VAIO-300-HP' : 'VAIO-450-HP')}</th>`).join('')}
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="key-col">Strategy & Badge</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.strategy || 'Single Unit'} (${opt.badge || 'Best Match'})</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Unit Configuration</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.unitsConfig || '1 Unit'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Tank Capacity</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.tankVolumeLtr ? `${opt.model.tankVolumeLtr} L` : `${opt.storageTanksCount || 1} × ${opt.tankCapacityLiters?.toLocaleString() || '1,000'} L`}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Inner Tank Material</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.innerTankMaterial || 'Enamelled Steel / Stainless'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Outer Casing</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.outerCasing || 'Painted Galvanized Steel'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Tank Working Pressure</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.tankWorkingPressure || '0.8 MPa'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Waterproof Grade</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.waterproofGrade || 'IPX4'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Condenser</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.condenser || 'Micro-Channel Heat Exchanger'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Electric Element Power</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.electricElementW ? `${opt.model.electricElementW} W` : '2500 W'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Heat Pump Rated Input</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.ratedInputW ? `${opt.model.ratedInputW} W` : `${(opt.totalInputKW || opt.inputKW || 12).toFixed(1)} kW`}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Heat Pump Output</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col" style="color:#059669; font-weight:800;">${opt.model?.outputW ? `${opt.model.outputW} W` : `${opt.totalOutputKW} kW`}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Max. Input Power</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.maxInputW ? `${opt.model.maxInputW} W` : `${((opt.totalInputKW || 10) * 1.25).toFixed(1)} kW`}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Heating Capacity</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.heatingCapacityLPH ? `${opt.model.heatingCapacityLPH} L/h` : `${Math.round((opt.totalOutputKW * 860) / 40).toLocaleString()} L/h`}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Max. Water Temperature</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.maxTemp || '75°C'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Voltage</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.voltage || '~220–240 V / 50 Hz'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Refrigerant</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.refrigerant || 'R134a Eco'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">COP</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col" style="color:#0284C7; font-weight:800;">${opt.model?.cop || opt.cop || '4.08'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Inlet / Outlet Size</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.inletOutletSize || opt.model?.pipeSize || '¾"'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Control Method</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.controlMethod || 'Remote Display'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Noise Level</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.noiseLevel || '45 dB(A)'}</td>`).join('')}
      </tr>
      <tr>
        <td class="key-col">Dimensions</td>
        ${optionsList.slice(0, 5).map((opt) => `<td class="val-col">${opt.model?.dimensions || 'Ø525 × 1955 mm'}</td>`).join('')}
      </tr>
    </tbody>
  </table>

  <!-- Official Warranty Badges -->
  <div class="vaio-warranty-row">
    <div class="vaio-warranty-card">
      <div><span class="vaio-warranty-num">2</span> <span class="vaio-warranty-txt">Years Warranty</span></div>
      <div class="vaio-warranty-sub">For complete heat pump*</div>
    </div>
    <div class="vaio-warranty-card">
      <div><span class="vaio-warranty-num">3</span> <span class="vaio-warranty-txt">Years Warranty</span></div>
      <div class="vaio-warranty-sub">For Hot water Tank*</div>
    </div>
    <div class="vaio-warranty-card">
      <div><span class="vaio-warranty-num">3</span> <span class="vaio-warranty-txt">Years Warranty</span></div>
      <div class="vaio-warranty-sub">For Compressor*</div>
    </div>
  </div>

  <!-- ── RUNNING FOOTER ── -->
  <div class="running-footer">
    <div>VindSol Heat Pump Systems • High-Efficiency Thermal Engineering</div>
    <div>Sizing Engine v2.0 • Page 1 of 1</div>
    <div>www.vindsol.com</div>
  </div>

</div>

</body>
</html>
  `;
}

/**
 * Open or Download Commercial Sizing PDF Report
 */
export async function exportCommercialPDF(calcResult) {
  if (!calcResult) return;
  const htmlContent = generateCommercialPDFHTML(calcResult);

  if (Platform.OS === 'web') {
    try {
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      const blobUrl = URL.createObjectURL(blob);

      // Open clean report view tab without popup blocks
      const pdfWin = window.open(blobUrl, '_blank');

      if (!pdfWin) {
        alert('Please allow popups in your browser to view the PDF report.');
      }
    } catch (err) {
      console.error('PDF Web Viewer Error:', err);
    }
  } else {
    // Native iOS/Android: generate PDF file & open in Native Mobile PDF Viewer
    try {
      const Print = require('expo-print');
      const Sharing = require('expo-sharing');

      // Generate actual PDF file
      const { uri } = await Print.printToFileAsync({ html: htmlContent });

      // Open in Native PDF Viewer / Share sheet
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: 'View VindSol Sizing Report PDF',
          UTI: 'com.adobe.pdf',
        });
      } else {
        await Print.printAsync({ uri });
      }
    } catch (err) {
      console.warn('Expo Native PDF Viewer error:', err);
    }
  }
}

/**
 * Generate Official VindSol Tax Invoice HTML
 */
export function generateOrderInvoiceHTML(order) {
  const o = order || {};
  const orderId = o.id || 'VND-2026-001';
  const productName = o.product || o.model || 'VindSol Commercial Heat Pump Unit';
  const modelName = o.model || productName;
  const capacityStr = o.capacity || '15 kW Monobloc Inverter';
  const rawPriceStr = o.price || '₹1,24,500';

  const totalPrice = o.numericPrice || parseInt(String(rawPriceStr).replace(/[^0-9]/g, ''), 10) || 124500;
  const basePrice = Math.round(totalPrice / 1.18);
  const gstTotal = totalPrice - basePrice;
  const cgst = Math.round(gstTotal / 2);
  const sgst = gstTotal - cgst;

  const invoiceDate = o.date && o.date !== 'Today' ? o.date : new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TAX INVOICE - VINDSOL GREEN ENERGY</title>
  <style>
    @media print {
      body { margin: 0; padding: 0; background: #FFF; }
      .invoice-card { border: none; box-shadow: none; padding: 0; }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px;
      background-color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: #0F172A;
    }
    .invoice-card {
      max-width: 800px;
      margin: 0 auto;
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 20px;
      padding: 36px;
      box-shadow: 0 4px 24px rgba(0,0,0,0.06);
    }
    .header-table {
      width: 100%;
      margin-bottom: 24px;
      border-bottom: 2.5px solid #00A86B;
      padding-bottom: 18px;
    }
    .company-title {
      font-size: 22px;
      font-weight: 900;
      color: #00A86B;
      letter-spacing: -0.5px;
    }
    .company-sub {
      font-size: 11.5px;
      color: #64748B;
      margin-top: 2px;
    }
    .inv-tag {
      text-align: right;
    }
    .inv-title {
      font-size: 24px;
      font-weight: 900;
      color: #0F172A;
      letter-spacing: 1px;
    }
    .inv-no {
      font-size: 12.5px;
      font-weight: 800;
      color: #00A86B;
      margin-top: 2px;
    }
    .grid-2 {
      display: flex;
      justify-content: space-between;
      gap: 20px;
      margin-bottom: 28px;
    }
    .box {
      flex: 1;
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 14px;
      padding: 16px;
    }
    .box-title {
      font-size: 10.5px;
      font-weight: 800;
      color: #64748B;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      margin-bottom: 8px;
    }
    .box-val {
      font-size: 14px;
      font-weight: 800;
      color: #0F172A;
    }
    .table-items {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
    }
    .table-items th {
      background: #00A86B;
      color: #FFFFFF;
      font-size: 11.5px;
      font-weight: 800;
      text-transform: uppercase;
      padding: 12px 14px;
      text-align: left;
    }
    .table-items td {
      padding: 14px;
      border-bottom: 1px solid #E2E8F0;
      font-size: 13px;
    }
    .total-box {
      width: 300px;
      margin-left: auto;
      background: #F1F5F9;
      border-radius: 14px;
      padding: 16px;
      margin-bottom: 28px;
    }
    .tot-row {
      display: flex;
      justify-content: space-between;
      font-size: 12.5px;
      margin-bottom: 8px;
    }
    .tot-row.grand {
      font-size: 16px;
      font-weight: 900;
      color: #00A86B;
      border-top: 1.5px solid #CBD5E1;
      padding-top: 10px;
      margin-bottom: 0;
    }
    .paid-stamp {
      display: inline-block;
      border: 2px solid #00A86B;
      color: #00A86B;
      font-weight: 900;
      font-size: 11px;
      padding: 4px 12px;
      border-radius: 8px;
      letter-spacing: 1px;
      margin-top: 6px;
    }
    .footer-note {
      font-size: 11px;
      color: #64748B;
      border-top: 1px solid #E2E8F0;
      padding-top: 16px;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="invoice-card">
    <table class="header-table">
      <tr>
        <td>
          <div class="company-title">VINDSOL GREEN ENERGY SOLUTIONS</div>
          <div class="company-sub">Pvt. Ltd. · ISO 9001:2015 Certified Heat Pump Manufacturer</div>
          <div class="company-sub">GSTIN: 33AABCV1234F1Z9 | HSN/SAC: 84186100</div>
        </td>
        <td class="inv-tag">
          <div class="inv-title">TAX INVOICE</div>
          <div class="inv-no">INV-2026-${orderId}</div>
          <div class="paid-stamp">● PAID & VERIFIED</div>
        </td>
      </tr>
    </table>

    <div class="grid-2">
      <div class="box">
        <div class="box-title">Billed & Shipped To</div>
        <div class="box-val">Sivaguru P</div>
        <div style="font-size: 12px; color: #475569; margin-top: 4px;">${o.address || 'Plot 42, Peenya Industrial Area, Bengaluru, KA - 560058'}</div>
        <div style="font-size: 12px; color: #475569; margin-top: 2px;">Contact: ${o.phone || '+91 98765 43210'}</div>
      </div>

      <div class="box">
        <div class="box-title">Invoice & Order Summary</div>
        <div style="font-size: 12px; margin-bottom: 4px;"><strong>Invoice Date:</strong> ${invoiceDate}</div>
        <div style="font-size: 12px; margin-bottom: 4px;"><strong>Order Ref:</strong> #${orderId}</div>
        <div style="font-size: 12px; margin-bottom: 4px;"><strong>Payment Method:</strong> Online Payment (Verified)</div>
        <div style="font-size: 12px;"><strong>Warranty:</strong> 5-Year Full Coverage Included</div>
      </div>
    </div>

    <table class="table-items">
      <thead>
        <tr>
          <th>Product Details & Specifications</th>
          <th>Qty</th>
          <th>Unit Price</th>
          <th>GST Rate</th>
          <th style="text-align: right;">Total</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <strong>${productName}</strong><br>
            <span style="font-size: 11.5px; color: #64748B;">
              Model: ${modelName} · Spec: ${capacityStr} · COP 4.2 · R410A Refrigerant
            </span>
          </td>
          <td>1</td>
          <td>₹${basePrice.toLocaleString('en-IN')}</td>
          <td>18% (9% CGST + 9% SGST)</td>
          <td style="text-align: right;"><strong>₹${totalPrice.toLocaleString('en-IN')}</strong></td>
        </tr>
      </tbody>
    </table>

    <div class="total-box">
      <div class="tot-row">
        <span>Base Unit Price:</span>
        <span>₹${basePrice.toLocaleString('en-IN')}</span>
      </div>
      <div class="tot-row">
        <span>CGST (9%):</span>
        <span>₹${cgst.toLocaleString('en-IN')}</span>
      </div>
      <div class="tot-row">
        <span>SGST (9%):</span>
        <span>₹${sgst.toLocaleString('en-IN')}</span>
      </div>
      <div class="tot-row grand">
        <span>Total Amount Paid:</span>
        <span>₹${totalPrice.toLocaleString('en-IN')}</span>
      </div>
    </div>

    <div class="footer-note">
      <div>
        <strong>VINDSOL CARE+ Warranty Protection Active</strong><br>
        Toll-Free Customer Support: 1800-123-4567 | support@vindsol.com
      </div>
      <div style="text-align: right;">
        <strong>Authorized Signatory</strong><br>
        VindSol Green Energy Solutions
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

/**
 * Export / Download Tax Invoice PDF for an Order
 */
export async function exportOrderInvoicePDF(order) {
  if (!order) return;
  const htmlContent = generateOrderInvoiceHTML(order);

  if (Platform.OS === 'web') {
    try {
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      const blobUrl = URL.createObjectURL(blob);
      const pdfWin = window.open(blobUrl, '_blank');
      if (!pdfWin) {
        alert('Please allow popups in your browser to view the invoice.');
      }
    } catch (err) {
      console.error('Invoice Web Viewer Error:', err);
    }
  } else {
    try {
      const Print = require('expo-print');
      const Sharing = require('expo-sharing');
      const { uri } = await Print.printToFileAsync({ html: htmlContent });

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: `Tax Invoice - Order #${order.id}`,
          UTI: 'com.adobe.pdf',
        });
      } else {
        await Print.printAsync({ uri });
      }
    } catch (err) {
      console.warn('Expo Native Invoice PDF error:', err);
    }
  }
}

/**
 * Generate Official VindSol Product Range Datasheet & Catalog PDF HTML
 * Dynamically adapts to product category (Commercial, Domestic, Pool/Spa, Solar, Storage Tank)
 * Includes 5 model columns per page side-by-side (Models 1-5 on Page 1, Models 6-10 on Page 2)
 * Industrial grade design with clean SVG icons (Zero emojis)
 */
export function generateProductCatalogPDFHTML(product) {
  const p = product || {};
  const name = p.name || 'VindSol Heat Pump System';
  const model = p.model || p.sku || 'VCHP-1720';
  const capacity = p.capacity || '17.0 kW Heating Capacity';
  const cop = p.cop || '4.42';
  const desc = p.description || p.longDescription || 'Engineered for high thermal performance, efficiency and reliability to suit residential, commercial, and industrial hot water requirements.';
  
  // Category detection
  const catText = `${p.category || ''} ${p.name || ''} ${p.model || ''} ${p.id || ''}`.toLowerCase();
  
  let seriesBadge = 'VINDSOL® Engineering Series';
  let rangeTitle = 'PRODUCT RANGE';
  let features = [];
  let targetApps = [];
  let modelsP1 = [];
  let modelsP2 = [];
  let specKeys = [];

  if (catText.includes('pool') || catText.includes('spa') || catText.includes('vcsp')) {
    seriesBadge = 'VINDSOL VCSP™ Pool & Spa Series';
    rangeTitle = 'SWIMMING POOL & SPA HEAT PUMP RANGE';
    features = [
      { title: '100% TITANIUM EXCHANGER', sub: 'Corrosion-proof Titanium tube-in-shell heat exchanger designed for pool chlorine & salt water.' },
      { title: 'PRECISION TEMP CONTROL', sub: 'Digital microprocessor control maintains swimming pool water temperature between 26°C and 40°C.' },
      { title: 'ANTI-CORROSION CABINET', sub: 'UV-stabilized weatherproof casing engineered for rugged outdoor poolside environments.' },
    ];
    targetApps = [
      { name: 'LUXURY VILLAS', sub: 'Private Villa Pools' },
      { name: 'HOTEL RESORTS', sub: 'Commercial Heated Pools' },
      { name: 'SPA & WELLNESS', sub: 'Jacuzzi & Hydrotherapy' },
      { name: 'SPORTS CLUBS', sub: 'Competition Pools' },
      { name: 'WATER PARKS', sub: 'Plunge & Splash Pools' },
    ];
    specKeys = [
      { label: 'Heating Output', key: 'capacity' },
      { label: 'Recommended Pool Vol.', key: 'poolVol' },
      { label: 'Power Input', key: 'inputPower' },
      { label: 'COP Efficiency', key: 'cop' },
      { label: 'Heat Exchanger', key: 'exchanger', defaultVal: '100% Titanium' },
      { label: 'Water Flow Rate', key: 'flowRate' },
      { label: 'Refrigerant Eco Fluid', key: 'refrigerant', defaultVal: 'R410A Eco' },
      { label: 'Noise Level', key: 'noise', defaultVal: '< 48 dBA' },
      { label: 'Working Ambient', key: 'ambient', defaultVal: '-7°C to +43°C' },
    ];
    modelsP1 = [
      { name: 'VCSP-SPA5', capacity: '9.5 kW', poolVol: '25 m³', inputPower: '1.85 kW', cop: '5.13', flowRate: '3.5 m³/h' },
      { name: 'VCSP-SPA8', capacity: '14.5 kW', poolVol: '45 m³', inputPower: '2.84 kW', cop: '5.10', flowRate: '4.8 m³/h' },
      { name: 'VCSP-POOL12', capacity: '21.0 kW', poolVol: '65 m³', inputPower: '4.11 kW', cop: '5.11', flowRate: '6.5 m³/h' },
      { name: 'VCSP-POOL18', capacity: '30.0 kW', poolVol: '95 m³', inputPower: '5.88 kW', cop: '5.10', flowRate: '9.0 m³/h' },
      { name: 'VCSP-POOL25', capacity: '42.0 kW', poolVol: '130 m³', inputPower: '8.23 kW', cop: '5.10', flowRate: '12.0 m³/h' },
    ];
    modelsP2 = [
      { name: 'VCSP-POOL35', capacity: '55.0 kW', poolVol: '175 m³', inputPower: '10.78 kW', cop: '5.10', flowRate: '16.0 m³/h' },
      { name: 'VCSP-POOL50', capacity: '75.0 kW', poolVol: '240 m³', inputPower: '14.70 kW', cop: '5.10', flowRate: '22.0 m³/h' },
      { name: 'VCSP-POOL75', capacity: '110.0 kW', poolVol: '350 m³', inputPower: '21.56 kW', cop: '5.10', flowRate: '32.0 m³/h' },
      { name: 'VCSP-POOL100', capacity: '150.0 kW', poolVol: '480 m³', inputPower: '29.40 kW', cop: '5.10', flowRate: '42.0 m³/h' },
      { name: 'VCSP-POOL150', capacity: '220.0 kW', poolVol: '700 m³', inputPower: '43.13 kW', cop: '5.10', flowRate: '60.0 m³/h' },
    ];
  } else if (catText.includes('domestic') || catText.includes('home') || catText.includes('vdhp')) {
    seriesBadge = 'VINDSOL VDHP™ Residential Series';
    rangeTitle = 'DOMESTIC HOT WATER HEAT PUMP RANGE';
    features = [
      { title: '75% ENERGY SAVINGS', sub: 'Uses ambient air thermal energy to reduce electricity consumption by up to 75%.' },
      { title: '24/7 ALL-WEATHER HOT WATER', sub: 'Continuous hot water supply uninterrupted by monsoon, winter, or night conditions.' },
      { title: 'INTEGRATED COMPACT FOOTPRINT', sub: 'Sleek all-in-one residential design engineered for terrace, balcony or utility areas.' },
    ];
    targetApps = [
      { name: 'INDEPENDENT HOMES', sub: 'Single Family Residences' },
      { name: 'LUXURY VILLAS', sub: 'Multi-Shower Setup' },
      { name: 'APARTMENTS', sub: 'Individual Flats' },
      { name: 'DUPLEX HOMES', sub: 'High Pressure Plumbing' },
      { name: 'GUEST HOUSES', sub: 'Residential Lodging' },
    ];
    specKeys = [
      { label: 'Heating Output', key: 'capacity' },
      { label: 'Storage Tank Vol.', key: 'tankVol' },
      { label: 'Input Power', key: 'inputPower' },
      { label: 'COP Energy Factor', key: 'cop' },
      { label: 'Inner Tank Lining', key: 'lining', defaultVal: 'QuartzBlue Enamel' },
      { label: 'Max Water Temp', key: 'maxTemp', defaultVal: '60°C Eco Mode' },
      { label: 'Auxiliary Element', key: 'backup', defaultVal: '2000 W Heater' },
      { label: 'Operating Sound', key: 'noise', defaultVal: '< 44 dBA Silent' },
      { label: 'Working Pressure', key: 'pressure', defaultVal: '0.8 MPa (8 Bar)' },
    ];
    modelsP1 = [
      { name: 'VDHP-100', capacity: '1.5 kW', tankVol: '100 L', inputPower: '0.45 kW', cop: '3.33' },
      { name: 'VDHP-150', capacity: '2.2 kW', tankVol: '150 L', inputPower: '0.62 kW', cop: '3.55' },
      { name: 'VDHP-200', capacity: '3.5 kW', tankVol: '200 L', inputPower: '0.85 kW', cop: '4.12' },
      { name: 'VDHP-300', capacity: '5.0 kW', tankVol: '300 L', inputPower: '1.20 kW', cop: '4.16' },
      { name: 'VDHP-400', capacity: '7.0 kW', tankVol: '400 L', inputPower: '1.65 kW', cop: '4.24' },
    ];
    modelsP2 = [
      { name: 'VDHP-500', capacity: '9.5 kW', tankVol: '500 L', inputPower: '2.25 kW', cop: '4.22' },
      { name: 'VDHP-750', capacity: '12.0 kW', tankVol: '750 L', inputPower: '2.85 kW', cop: '4.21' },
      { name: 'VDHP-1000', capacity: '16.0 kW', tankVol: '1000 L', inputPower: '3.80 kW', cop: '4.21' },
      { name: 'VDHP-1200', capacity: '20.0 kW', tankVol: '1200 L', inputPower: '4.75 kW', cop: '4.21' },
      { name: 'VDHP-1500', capacity: '25.0 kW', tankVol: '1500 L', inputPower: '5.95 kW', cop: '4.20' },
    ];
  } else if (catText.includes('thermodynamic') || catText.includes('solar') || catText.includes('vts')) {
    seriesBadge = 'VINDSOL VTS™ Thermodynamic Solar Series';
    rangeTitle = 'THERMODYNAMIC SOLAR SYSTEM RANGE';
    features = [
      { title: '24/7 DAY & NIGHT SOLAR HARVEST', sub: 'Collects heat from sun, wind, rain & ambient air 24 hours a day without direct sunlight.' },
      { title: 'ZERO GLASS BREAKAGE', sub: 'Anodized aluminum collector panels with zero vacuum tube breakage or glass risk.' },
      { title: 'ULTRA-LOW POWER COMPRESSOR', sub: 'Highly efficient thermodynamic refrigerant cycle for maximum energy output.' },
    ];
    targetApps = [
      { name: 'RESIDENTIAL VILLAS', sub: 'Eco Solar Hot Water' },
      { name: 'HOTELS & RESORTS', sub: 'Continuous Eco Heating' },
      { name: 'HOSPITALS', sub: 'Sterilizing Hot Water' },
      { name: 'INDUSTRIAL PLANTS', sub: 'Process Pre-Heating' },
      { name: 'APARTMENT BLOCKS', sub: 'Central Solar Supply' },
    ];
    specKeys = [
      { label: 'Daily Hot Water Output', key: 'capacity' },
      { label: 'Solar Collector Panel', key: 'panels' },
      { label: 'Input Compressor Power', key: 'inputPower' },
      { label: 'COP Seasonal Performance', key: 'cop' },
      { label: 'Panel Construction', key: 'panelMaterial', defaultVal: 'Anodized Aluminum (8kg)' },
      { label: 'Operating Ambient', key: 'ambient', defaultVal: '-10°C to +45°C' },
      { label: 'Refrigerant Eco Fluid', key: 'refrigerant', defaultVal: 'R134a Eco' },
      { label: 'Inner Tank Material', key: 'tankMaterial', defaultVal: 'QuartzBlue Enamel' },
      { label: 'Working Pressure', key: 'pressure', defaultVal: '0.8 MPa (8 Bar)' },
    ];
    modelsP1 = [
      { name: 'VTS-150', capacity: '150 LPH', panels: '1 Solar Panel', inputPower: '0.39 kW', cop: '4.80' },
      { name: 'VTS-200', capacity: '200 LPH', panels: '1 Solar Panel', inputPower: '0.48 kW', cop: '4.80' },
      { name: 'VTS-300', capacity: '300 LPH', panels: '2 Solar Panels', inputPower: '0.72 kW', cop: '4.80' },
      { name: 'VTS-500', capacity: '500 LPH', panels: '3 Solar Panels', inputPower: '1.20 kW', cop: '4.80' },
      { name: 'VTS-750', capacity: '750 LPH', panels: '4 Solar Panels', inputPower: '1.80 kW', cop: '4.80' },
    ];
    modelsP2 = [
      { name: 'VTS-1000', capacity: '1000 LPH', panels: '6 Solar Panels', inputPower: '2.40 kW', cop: '4.80' },
      { name: 'VTS-1500', capacity: '1500 LPH', panels: '8 Solar Panels', inputPower: '3.60 kW', cop: '4.80' },
      { name: 'VTS-2000', capacity: '2000 LPH', panels: '10 Solar Panels', inputPower: '4.80 kW', cop: '4.80' },
      { name: 'VTS-3000', capacity: '3000 LPH', panels: '14 Solar Panels', inputPower: '7.20 kW', cop: '4.80' },
      { name: 'VTS-5000', capacity: '5000 LPH', panels: '20 Solar Panels', inputPower: '12.00 kW', cop: '4.80' },
    ];
  } else if (catText.includes('tank') || catText.includes('storage') || catText.includes('vsglt')) {
    seriesBadge = 'VINDSOL QuartzBlue™ Glass Lined';
    rangeTitle = 'QUARTZBLUE™ STORAGE TANKS';
    features = [
      { title: '8 BAR PRESSURE RATED', sub: 'Engineered to withstand high operating pressure up to 8 bar.' },
      { title: 'OPERATING TEMP 5–80°C', sub: 'Designed for operating temperature range of 5 to 80°C.' },
      { title: 'LOW HEAT LOSS 2–3°C', sub: 'High density PUF insulation minimizes standing loss overnight.' },
    ];
    targetApps = [
      { name: 'RESIDENTIAL', sub: 'Villas, Homes, Apartments' },
      { name: 'HOSPITALITY', sub: 'Hotels, Resorts, Spas' },
      { name: 'HEALTHCARE', sub: 'Hospitals, Clinics, Care' },
      { name: 'INDUSTRIAL', sub: 'Factories, Plants, Heating' },
      { name: 'COMMERCIAL', sub: 'Offices, Malls, Hostels' },
    ];
    specKeys = [
      { label: 'Storage Capacity', key: 'capacity' },
      { label: 'Working Pressure', key: 'pressure', defaultVal: '0.8 MPa (8 Bar)' },
      { label: 'Inner Tank Coating', key: 'coating', defaultVal: 'QuartzBlue Enamel' },
      { label: 'Coating Thickness', key: 'thickness', defaultVal: '250-275 Micron' },
      { label: 'PUF Insulation', key: 'insulation', defaultVal: '50mm High Density' },
      { label: 'Heat Loss Rate', key: 'heatLoss', defaultVal: '2–3°C Overnight' },
      { label: 'Magnesium Anode', key: 'anode', defaultVal: 'Included Heavy-Duty' },
      { label: 'Auxiliary Element', key: 'backup', defaultVal: '2000 W / 3000 W' },
      { label: 'Outer Casing', key: 'casing', defaultVal: '0.50mm Pre-Coated GI' },
    ];
    modelsP1 = [
      { name: 'VSGLT 200', capacity: '200 L' },
      { name: 'VSGLT 300', capacity: '300 L' },
      { name: 'VSGLT 500', capacity: '500 L' },
      { name: 'VSGLT 750', capacity: '750 L' },
      { name: 'VSGLT 1000', capacity: '1000 L' },
    ];
    modelsP2 = [
      { name: 'VSGLT 1500', capacity: '1500 L' },
      { name: 'VSGLT 2000', capacity: '2000 L' },
      { name: 'VSGLT 3000', capacity: '3000 L' },
      { name: 'VSGLT 4000', capacity: '4000 L' },
      { name: 'VSGLT 5000', capacity: '5000 L' },
    ];
  } else {
    // Default Commercial Heat Pump Series (VCHP)
    seriesBadge = 'VINDSOL VCHP™ Commercial Series';
    rangeTitle = 'COMMERCIAL HEAT PUMP RANGE';
    features = [
      { title: 'HIGH COP EFFICIENCY', sub: 'Delivers COP up to 4.42 for maximum energy savings in commercial setups.' },
      { title: 'WIDE AMBIENT RANGE', sub: 'Operates efficiently across harsh ambient temperatures from -7°C to +43°C.' },
      { title: 'SAGINOMYA DEFROST', sub: 'Saginomya 4-way valve with intelligent automatic defrost algorithm.' },
    ];
    targetApps = [
      { name: 'HOTELS & RESORTS', sub: 'Centralized Hot Water' },
      { name: 'COMMERCIAL OFFICES', sub: 'Facility Water Heating' },
      { name: 'HOSPITALS', sub: 'Sterilizing & Patient Use' },
      { name: 'INDUSTRIAL PLANTS', sub: 'Boiler Pre-Heating' },
      { name: 'MULTI-APARTMENTS', sub: 'Centralized System' },
    ];
    specKeys = [
      { label: 'Heating Output', key: 'capacity' },
      { label: 'Hot Water Output', key: 'lph' },
      { label: 'Input Power', key: 'inputPower' },
      { label: 'COP Energy Factor', key: 'cop' },
      { label: 'Compressor Type', key: 'compressor', defaultVal: 'Copeland Scroll' },
      { label: 'Refrigerant Eco Fluid', key: 'refrigerant', defaultVal: 'R407C / R410A' },
      { label: 'Max Water Temp', key: 'maxTemp', defaultVal: '60°C (Opt. 75°C)' },
      { label: 'Operating Ambient', key: 'ambient', defaultVal: '-7°C to +43°C' },
      { label: 'Power Supply', key: 'voltage', defaultVal: '380-415V / 3Ph' },
    ];
    modelsP1 = [
      { name: 'VCHP-1720', capacity: '20.0 kW', lph: '474 LPH', inputPower: '4.50 kW', cop: '4.44' },
      { name: 'VCHP-2530', capacity: '30.0 kW', lph: '710 LPH', inputPower: '6.75 kW', cop: '4.44' },
      { name: 'VCHP-3640', capacity: '40.0 kW', lph: '950 LPH', inputPower: '9.00 kW', cop: '4.44' },
      { name: 'VCHP-4247', capacity: '47.0 kW', lph: '1120 LPH', inputPower: '10.60 kW', cop: '4.43' },
      { name: 'VCHP-5058', capacity: '58.0 kW', lph: '1380 LPH', inputPower: '13.10 kW', cop: '4.42' },
    ];
    modelsP2 = [
      { name: 'VCHP-6068', capacity: '68.0 kW', lph: '1620 LPH', inputPower: '15.35 kW', cop: '4.43' },
      { name: 'VCHP-8090', capacity: '90.0 kW', lph: '2150 LPH', inputPower: '20.30 kW', cop: '4.43' },
      { name: 'VCHP-100120', capacity: '120.0 kW', lph: '2860 LPH', inputPower: '27.10 kW', cop: '4.43' },
      { name: 'VCHP-150180', capacity: '180.0 kW', lph: '4300 LPH', inputPower: '40.60 kW', cop: '4.43' },
      { name: 'VCHP-200240', capacity: '240.0 kW', lph: '5700 LPH', inputPower: '54.20 kW', cop: '4.43' },
    ];
  }

  // Clean SVG Icons for Feature Badges (Zero Emojis!)
  const svgIcons = [
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path></svg>`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
  ];

  // Render 5-Model Side-by-Side Matrix Table
  const renderMatrixTable = (modelsGroup, subHeaderLabel) => {
    return `
      <div class="matrix-section-title">
        TECHNICAL SPECIFICATIONS MATRIX — ${subHeaderLabel}
      </div>
      <table class="matrix-table">
        <thead>
          <tr>
            <th class="model-head-col">MODEL</th>
            ${modelsGroup.map(m => `<th>${m.name}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${specKeys.map(row => `
            <tr>
              <td class="key-cell">${row.label}</td>
              ${modelsGroup.map(m => `<td class="val-cell">${m[row.key] || row.defaultVal || 'Standard'}</td>`).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  };

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VINDSOL® Official Catalog — ${name}</title>
  <style>
    @media print {
      body { margin: 0; padding: 0; background: #FFF; }
      .page-break { page-break-after: always; break-after: page; }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      background-color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: #0F172A;
    }
    .catalog-page {
      max-width: 900px;
      margin: 0 auto;
      background: #FFFFFF;
      padding: 28px 36px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    }
    
    /* Top Header */
    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 12px;
      border-bottom: 2.5px solid #0B7A3E;
      margin-bottom: 16px;
    }
    .brand-title {
      font-size: 26px;
      font-weight: 900;
      color: #0B7A3E;
      letter-spacing: 2px;
      margin: 0;
    }
    .brand-tagline {
      font-size: 11px;
      font-weight: 700;
      color: #0E7A53;
      letter-spacing: 0.5px;
      margin-top: 2px;
    }
    .series-badge {
      background: linear-gradient(135deg, #0B7A3E 0%, #064E3B 100%);
      color: #FFFFFF;
      padding: 7px 14px;
      border-radius: 8px;
      font-size: 11.5px;
      font-weight: 800;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      box-shadow: 0 2px 6px rgba(0,0,0,0.15);
    }

    /* Product Main Banner Header */
    .product-header-banner {
      margin-bottom: 16px;
    }
    .range-label {
      font-size: 22px;
      font-weight: 900;
      color: #0B7A3E;
      letter-spacing: 1px;
      margin: 0;
    }
    .product-title-sub {
      font-size: 18px;
      font-weight: 800;
      color: #1E293B;
      margin: 2px 0 6px 0;
      text-transform: uppercase;
    }
    .product-desc {
      font-size: 12px;
      color: #475569;
      line-height: 1.45;
      margin: 0;
    }

    /* 3 Feature Highlights Grid */
    .feature-highlights-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-bottom: 20px;
    }
    .feat-card {
      background: #F0FDF4;
      border: 1.5px solid #BBF7D0;
      border-radius: 10px;
      padding: 12px;
      display: flex;
      gap: 10px;
      align-items: center;
    }
    .feat-icon-col {
      width: 36px;
      height: 36px;
      border-radius: 18px;
      background: #0B7A3E;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .feat-title {
      font-size: 10.5px;
      font-weight: 800;
      color: #065F46;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .feat-sub {
      font-size: 9.5px;
      color: #475569;
      margin-top: 2px;
      line-height: 1.3;
    }

    /* 5 Model Side-by-Side Matrix Table */
    .matrix-section-title {
      font-size: 12px;
      font-weight: 800;
      color: #0B7A3E;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }
    .matrix-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
      font-size: 10.5px;
      border: 2px solid #0B7A3E;
      border-radius: 8px;
      overflow: hidden;
    }
    .matrix-table th {
      background-color: #0B7A3E;
      color: #FFFFFF;
      font-weight: 800;
      text-transform: uppercase;
      padding: 9px 6px;
      font-size: 11px;
      letter-spacing: 0.5px;
      text-align: center;
      border-right: 1px solid rgba(255,255,255,0.2);
    }
    .matrix-table th.model-head-col {
      background-color: #064E3B;
      text-align: left;
      width: 25%;
      padding-left: 10px;
    }
    .matrix-table td.key-cell {
      background-color: #065F46;
      color: #FFFFFF;
      font-weight: 700;
      padding: 7px 10px;
      border-bottom: 1px solid #0B7A3E;
      width: 25%;
    }
    .matrix-table td.val-cell {
      padding: 7px 6px;
      border-bottom: 1px solid #E2E8F0;
      border-right: 1px solid #E2E8F0;
      color: #0F172A;
      text-align: center;
      font-weight: 600;
    }
    .matrix-table tr:nth-child(even) td.val-cell {
      background-color: #F8FAFC;
    }
    .matrix-table tr:nth-child(odd) td.val-cell {
      background-color: #FFFFFF;
    }

    /* Applications Grid */
    .apps-title {
      font-size: 12px;
      font-weight: 800;
      color: #0B7A3E;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }
    .apps-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 8px;
      margin-bottom: 20px;
    }
    .app-card {
      background: #FFFFFF;
      border: 1px solid #CBD5E1;
      border-radius: 8px;
      padding: 10px 4px;
      text-align: center;
    }
    .app-tag {
      display: inline-block;
      width: 7px;
      height: 7px;
      border-radius: 3.5px;
      background: #0B7A3E;
      margin-bottom: 4px;
    }
    .app-name {
      font-size: 10px;
      font-weight: 800;
      color: #0F172A;
      text-transform: uppercase;
    }
    .app-sub {
      font-size: 8.5px;
      color: #64748B;
      margin-top: 1px;
    }

    /* Certifications Grid (Page 2) */
    .cert-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-bottom: 20px;
    }
    .cert-card {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 10px;
      text-align: center;
    }
    .cert-title {
      font-size: 11px;
      font-weight: 800;
      color: #0B7A3E;
    }
    .cert-sub {
      font-size: 9.5px;
      color: #64748B;
      margin-top: 2px;
    }

    /* Footer */
    .catalog-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 2px solid #0B7A3E;
      padding-top: 12px;
      font-size: 10.5px;
      color: #475569;
      font-weight: 700;
    }
    .footer-num {
      background: #0B7A3E;
      color: #FFFFFF;
      width: 24px; height: 24px;
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-weight: 900;
    }
  </style>
</head>
<body>
  <div class="catalog-page">
    <!-- ════════════ PAGE 1 ════════════ -->
    <!-- Top Header -->
    <div class="top-bar">
      <div>
        <div class="brand-title">VINDSOL®</div>
        <div class="brand-tagline">Harnessing the nature's energy for you</div>
      </div>
      <div class="series-badge">
        ${seriesBadge}
      </div>
    </div>

    <!-- Product Header Banner -->
    <div class="product-header-banner">
      <h1 class="range-label">${rangeTitle}</h1>
      <h2 class="product-title-sub">${name}</h2>
      <p class="product-desc">${desc}</p>
    </div>

    <!-- Feature Highlights -->
    <div class="feature-highlights-grid">
      ${features.map((f, i) => `
        <div class="feat-card">
          <div class="feat-icon-col">${svgIcons[i % svgIcons.length]}</div>
          <div>
            <div class="feat-title">${f.title}</div>
            <div class="feat-sub">${f.sub}</div>
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Page 1 Technical Specs Table (5 Models Side-by-Side) -->
    ${renderMatrixTable(modelsP1, 'LINEUP MODELS 1 TO 5 (5 MODELS SIDE-BY-SIDE)')}

    <!-- Target Applications Row -->
    <div class="apps-title">SUITABLE FOR TARGET APPLICATIONS & PROJECTS</div>
    <div class="apps-grid">
      ${targetApps.map(a => `
        <div class="app-card">
          <div class="app-tag"></div>
          <div class="app-name">${a.name}</div>
          <div class="app-sub">${a.sub}</div>
        </div>
      `).join('')}
    </div>

    <!-- Footer Page 1 -->
    <div class="catalog-footer">
      <div style="display: flex; align-items: center; gap: 8px;">
        <div class="footer-num">01</div>
        <div>COMPLETE WATER HEATING SOLUTIONS</div>
      </div>
      <div>www.vindsol.in | Page 1 of 2</div>
    </div>

    <!-- ════════════ PAGE BREAK (PAGE 2 - NEXT 5 MODELS) ════════════ -->
    <div style="page-break-before: always; margin-top: 30px;"></div>

    <!-- Page 2 Header -->
    <div class="top-bar" style="padding-top: 10px;">
      <div>
        <div class="brand-title">VINDSOL®</div>
        <div class="brand-tagline">Official Engineering Datasheet & Lineup</div>
      </div>
      <div class="series-badge">
        ${seriesBadge} (PAGE 2)
      </div>
    </div>

    <div class="product-header-banner">
      <h1 class="range-label">${rangeTitle} — EXTENDED RANGE</h1>
      <h2 class="product-title-sub">HIGHER CAPACITY LINEUP (MODELS 6 TO 10)</h2>
      <p class="product-desc">Higher thermal output models engineered for larger installations, commercial facilities and heavy-duty industrial hot water applications.</p>
    </div>

    <!-- Page 2 Technical Specs Table (Next 5 Models Side-by-Side) -->
    ${renderMatrixTable(modelsP2, 'LINEUP MODELS 6 TO 10 (NEXT 5 MODELS SIDE-BY-SIDE)')}

    <!-- Quality & Compliance Section -->
    <div class="matrix-section-title">QUALITY CERTIFICATIONS & ENGINEERING COMPLIANCE</div>
    <div class="cert-grid">
      <div class="cert-card">
        <div class="cert-title">ISO 9001:2015 CERTIFIED</div>
        <div class="cert-sub">Manufactured under strict international quality management standards.</div>
      </div>
      <div class="cert-card">
        <div class="cert-title">CE & ROHS COMPLIANT</div>
        <div class="cert-sub">Fully tested for electrical safety, electromagnetic compatibility & environmental safety.</div>
      </div>
      <div class="cert-card">
        <div class="cert-title">5-YEAR WARRANTY</div>
        <div class="cert-sub">Backed by comprehensive factory warranty and pan-India service support.</div>
      </div>
    </div>

    <!-- Footer Page 2 -->
    <div class="catalog-footer">
      <div style="display: flex; align-items: center; gap: 8px;">
        <div class="footer-num">02</div>
        <div>COMPLETE WATER HEATING SOLUTIONS</div>
      </div>
      <div>www.vindsol.in | Page 2 of 2</div>
    </div>
  </div>
</body>
</html>
  `;
}

/**
 * Export / View Official Product Catalog PDF
 */
export async function exportProductCatalogPDF(product) {
  if (!product) return;
  const htmlContent = generateProductCatalogPDFHTML(product);

  if (Platform.OS === 'web') {
    try {
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      const blobUrl = URL.createObjectURL(blob);
      const pdfWin = window.open(blobUrl, '_blank');
      if (!pdfWin) {
        alert('Please allow popups in your browser to view the catalog.');
      }
    } catch (err) {
      console.error('Catalog Web Viewer Error:', err);
    }
  } else {
    try {
      const Print = require('expo-print');
      const Sharing = require('expo-sharing');
      const { uri } = await Print.printToFileAsync({ html: htmlContent });

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: `${product.name || 'Product'} Official Catalog`,
          UTI: 'com.adobe.pdf',
        });
      } else {
        await Print.printAsync({ uri });
      }
    } catch (err) {
      console.warn('Expo Native Catalog PDF error:', err);
    }
  }
}

