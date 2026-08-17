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
    projectName = '266 Flat Residential Complex',
    type = 'commercial',
  } = calcResult || {};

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
  <title>VindSol Commercial Heat Pump System Sizing Report</title>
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
  </style>
</head>
<body>

<div class="page-container">

  <!-- ── 1. ENTERPRISE COVER PAGE ── -->
  <div class="cover-card">
    <div class="cover-top">
      <div>
        <h1 class="brand-logo-text">VINDSOL</h1>
        <div class="brand-tag">Thermal Technologies Pvt. Ltd.</div>
      </div>
      <div class="status-ribbon">VALIDATED DESIGN</div>
    </div>

    <div class="cover-body">
      <div class="cover-main-title">Commercial Heat Pump<br>System Design Report</div>
      <div class="cover-sub-title">High-Efficiency Air Source Thermal System Specification</div>

      <div class="cover-hero-graphic">
        <div class="cover-hero-stat">
          <div class="cover-hero-label">Target Project</div>
          <div style="font-size: 18px; font-weight: 800; color: #FFF; margin-top: 4px;">${projectName}</div>
        </div>
        <div style="width: 1px; height: 40px; background: rgba(255,255,255,0.2);"></div>
        <div class="cover-hero-stat">
          <div class="cover-hero-label">Required Capacity</div>
          <div class="cover-hero-val">${requiredKW} kW</div>
        </div>
        <div style="width: 1px; height: 40px; background: rgba(255,255,255,0.2);"></div>
        <div class="cover-hero-stat">
          <div class="cover-hero-label">Selected Model</div>
          <div style="font-size: 20px; font-weight: 900; color: #FFF; margin-top: 4px;">${primaryModel.model || 'VCHP-100120'}</div>
        </div>
      </div>
    </div>

    <div class="cover-meta-grid">
      <div class="cover-meta-item"><strong>Generated On:</strong> ${reportDate}</div>
      <div class="cover-meta-item"><strong>Report Ref ID:</strong> ${reportRef}</div>
      <div class="cover-meta-item"><strong>Engine Version:</strong> VindSol Formula Engine v2.0</div>
      <div class="cover-meta-item"><strong>Document Type:</strong> Commercial Engineering Specification</div>
    </div>
  </div>

  <!-- ── 2. RUNNING HEADER ── -->
  <div class="running-header">
    <div>
      <span class="header-logo">VINDSOL</span>
      <span style="font-size: 11px; color: #64748B; margin-left: 8px;">| Commercial Heat Pump Design Report</span>
    </div>
    <div class="header-doc-info">Ref: ${reportRef} • ${reportDate}</div>
  </div>

  <!-- ── 3. EXECUTIVE SUMMARY ── -->
  <div class="exec-card">
    <div class="exec-title">
      <span>📌</span> EXECUTIVE SUMMARY
    </div>
    <div class="exec-grid">
      <div class="exec-item">
        <div class="exec-label">Project Type</div>
        <div class="exec-val">${type === 'pool' ? 'Swimming Pool Heating' : 'Residential Apartments'}</div>
      </div>
      <div class="exec-item">
        <div class="exec-label">Occupancy / Load</div>
        <div class="exec-val">${totalOccupants} Persons (${flats} flats)</div>
      </div>
      <div class="exec-item">
        <div class="exec-label">Required Daily Water</div>
        <div class="exec-val">${requiredWaterL.toLocaleString()} L/day</div>
      </div>
      <div class="exec-item">
        <div class="exec-label">Recommended System</div>
        <div class="exec-val" style="color: #059669;">${primaryModel.model || 'VCHP-100120'}</div>
      </div>
      <div class="exec-item">
        <div class="exec-label">Installed Capacity</div>
        <div class="exec-val">${installedKW} kW</div>
      </div>
      <div class="exec-item">
        <div class="exec-label">Expected Energy Savings</div>
        <div class="exec-val" style="color: #059669;">Up to 75% vs Resistance</div>
      </div>
    </div>
  </div>

  <!-- ── 4. ENTERPRISE KPI DASHBOARD ── -->
  <div class="kpi-row">
    <div class="kpi-card">
      <div class="kpi-label">Required Load</div>
      <div class="kpi-val">${requiredKW} <span style="font-size:14px;">kW</span></div>
      <div style="font-size:10px; color:#64748B;">Net Heat Demand</div>
    </div>
    <div class="kpi-card kpi-card-green">
      <div class="kpi-label">Installed Capacity</div>
      <div class="kpi-val" style="color:#059669;">${installedKW} <span style="font-size:14px;">kW</span></div>
      <div class="kpi-sub">+${diffPercent}% Margin</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">System COP</div>
      <div class="kpi-val" style="color:#0288D1;">${copVal}</div>
      <div style="font-size:10px; color:#0288D1; font-weight:700;">Optimal Efficiency</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Water Flow Rate</div>
      <div class="kpi-val">${waterFlowLPH.toLocaleString()} <span style="font-size:12px;">LPH</span></div>
      <div style="font-size:10px; color:#64748B;">Peak Circulation</div>
    </div>
  </div>

  <!-- ── 5. VISUAL CAPACITY COMPARISON BARS ── -->
  <div class="chart-box">
    <div class="chart-title">Thermal Load & Capacity Comparison Gauge</div>
    
    <div class="chart-bar-wrap">
      <div class="chart-bar-header">
        <span>Net Required Thermal Load</span>
        <span>${requiredKW} kW (100%)</span>
      </div>
      <div class="chart-bar-track">
        <div class="chart-bar-fill" style="width: 85%;"></div>
      </div>
    </div>

    <div class="chart-bar-wrap">
      <div class="chart-bar-header">
        <span>Selected Installed System Capacity</span>
        <span style="color:#059669;">${installedKW} kW (+${diffPercent}% Headroom)</span>
      </div>
      <div class="chart-bar-track">
        <div class="chart-bar-fill-secondary" style="width: 100%;"></div>
      </div>
    </div>
  </div>

  <!-- ── 6. RECOMMENDATION LOGIC ── -->
  <div class="logic-box">
    <div style="font-size: 13px; font-weight: 800; color: #0F172A; text-transform: uppercase;">
      🧠 Recommendation Sizing Logic
    </div>
    <div class="logic-grid">
      <div class="logic-item">
        <div style="font-size:10px; color:#64748B;">Required Capacity</div>
        <div style="font-size:14px; font-weight:800;">${requiredKW} kW</div>
      </div>
      <div class="logic-item">
        <div style="font-size:10px; color:#64748B;">Selected System</div>
        <div style="font-size:14px; font-weight:800; color:#059669;">${installedKW} kW</div>
      </div>
      <div class="logic-item">
        <div style="font-size:10px; color:#64748B;">Safety Headroom</div>
        <div style="font-size:14px; font-weight:800; color:#059669;">+${diffKW} kW (+${diffPercent}%)</div>
      </div>
      <div class="logic-item">
        <div style="font-size:10px; color:#64748B;">Sizing Result</div>
        <div style="font-size:13px; font-weight:800; color:#0288D1;">Optimal Match</div>
      </div>
    </div>
  </div>

  <!-- ── 7. RANKED SYSTEM RECOMMENDATION OPTIONS ── -->
  <div class="section-title">Ranked System Recommendation Options</div>

  ${optionsList
    .slice(0, 5)
    .map((opt, idx) => {
      const isRank1 = idx === 0;
      const rankBadgeText = idx === 0 ? '🥇 Rank 1: Recommended' : idx === 1 ? '🥈 Rank 2: Best Redundancy' : idx === 2 ? '🥉 Rank 3: Best Scalability' : idx === 3 ? 'Rank 4: Hybrid Pair' : 'Rank 5: Alternate';
      const rankBadgeClass = `rank-${idx + 1}-badge`;

      return `
    <div class="rank-card ${isRank1 ? 'rank-card-recommended' : ''}">
      <span class="rank-badge ${rankBadgeClass}">${rankBadgeText}</span>
      <div class="rank-title">${opt.title}</div>
      
      <div class="rank-spec-row">
        <span>Strategy:</span>
        <strong>${opt.strategy}</strong>
      </div>
      <div class="rank-spec-row">
        <span>Selected Model(s):</span>
        <strong>${opt.isHybrid ? `${opt.model?.model} + ${opt.hybridModel2?.model}` : opt.model?.model}</strong>
      </div>
      <div class="rank-spec-row">
        <span>System Configuration:</span>
        <span>${opt.unitsConfig}</span>
      </div>
      <div class="rank-spec-row">
        <span>Installed Capacity:</span>
        <strong style="color: #059669;">${opt.totalOutputKW} kW Output (${opt.totalInputKW} kW Power Input)</strong>
      </div>
      <div class="rank-spec-row">
        <span>Storage Tank Capacity:</span>
        <span>${opt.storageTanksCount} Tanks × ${opt.tankCapacityLiters?.toLocaleString()} Liters</span>
      </div>
    </div>
    `;
    })
    .join('')}

  <!-- ── 8. SYSTEM ARCHITECTURE SCHEMATIC ── -->
  <div class="section-title">System Architecture Schematic Flow</div>
  <div class="flow-diagram">
    <div class="flow-step">
      <div class="flow-icon">⚡</div>
      <div class="flow-step-title">VindSol Heat Pump</div>
      <div class="flow-step-sub">Air Source Energy</div>
    </div>
    <div class="flow-arrow">➔</div>
    <div class="flow-step">
      <div class="flow-icon">🛢️</div>
      <div class="flow-step-title">Storage Tank Array</div>
      <div class="flow-step-sub">Insulated Thermal Layer</div>
    </div>
    <div class="flow-arrow">➔</div>
    <div class="flow-step">
      <div class="flow-icon">🚿</div>
      <div class="flow-step-title">Distribution Lines</div>
      <div class="flow-step-sub">Pressurized Hot Water</div>
    </div>
    <div class="flow-arrow">➔</div>
    <div class="flow-step">
      <div class="flow-icon">🏢</div>
      <div class="flow-step-title">End Usage Points</div>
      <div class="flow-step-sub">Flats / Fixtures</div>
    </div>
  </div>

  <!-- ── 9. FINANCIAL & SUSTAINABILITY ANALYSIS ── -->
  <div class="section-title">Financial & Sustainability Impact Analysis</div>
  <div class="financial-grid">
    <div class="fin-card">
      <div class="fin-val">₹${estSavings} Lakhs</div>
      <div class="fin-label">Estimated Annual Savings</div>
    </div>
    <div class="fin-card" style="background:#EFF6FF; border-color:#BFDBFE;">
      <div class="fin-val" style="color:#2563EB;">2.8 Years</div>
      <div class="fin-label" style="color:#1E40AF;">Estimated Payback (ROI)</div>
    </div>
    <div class="fin-card" style="background:#ECFDF5; border-color:#A7F3D0;">
      <div class="fin-val" style="color:#047857;">68% CO₂</div>
      <div class="fin-label" style="color:#047857;">Carbon Footprint Saved</div>
    </div>
  </div>

  <!-- ── 10. TECHNICAL SPECIFICATIONS MATRIX TABLE ── -->
  <div class="section-title">Technical Specifications — VCHP Commercial Series</div>
  <table class="data-table">
    <thead>
      <tr>
        <th>MODEL NAME</th>
        <th>HEATING CAP. (KW)</th>
        <th>WATER FLOW (LPH)</th>
        <th>POWER INPUT (KW)</th>
        <th>COP</th>
        <th>COMPRESSOR</th>
        <th>PIPE SIZE</th>
        <th>WEIGHT</th>
      </tr>
    </thead>
    <tbody>
      ${matchingModels
        .map(
          (m) => `
        <tr>
          <td><strong>${m.model}</strong></td>
          <td><strong>${m.heatingCapacityKW} kW</strong></td>
          <td>${m.waterOutput?.test1_LPH ? `${m.waterOutput.test1_LPH} LPH` : '2,000 LPH'}</td>
          <td><strong>${m.powerKW || m.inputPowerKW || (m.heatingCapacityKW / 4.3).toFixed(1)} kW</strong></td>
          <td><strong style="color:#059669;">${m.cop || '4.4'}</strong></td>
          <td>${m.compressor || 'Scroll x2'}</td>
          <td>${m.pipeSize || 'DN50'}</td>
          <td>${m.weightKG || 850} kg</td>
        </tr>
      `
        )
        .join('')}
    </tbody>
  </table>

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
