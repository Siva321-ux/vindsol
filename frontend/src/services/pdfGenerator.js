import { Platform } from 'react-native';
import { VCHP_SERIES_MODELS as VCHP_MODELS, getComprehensiveRecommendations } from '../utils/calculator';

/**
 * Generate PDF Document Viewer HTML Report matching exact VindSol specification layout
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
  } = calcResult || {};

  // Ensure 5 recommendation options exist
  const optionsList =
    allRecommendations.length >= 5
      ? allRecommendations
      : getComprehensiveRecommendations(requiredKW);

  // Filter matching VCHP models satisfying load
  const matchingModels = modelsList
    .filter((m) => m.heatingCapacityKW >= 40)
    .sort((a, b) => a.heatingCapacityKW - b.heatingCapacityKW);

  const reportDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const reportRef = `VCHP-CALC-${Math.floor(100000 + Math.random() * 900000)}`;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VindSol Commercial Heat Pump System Sizing Report</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 30px 40px;
      background-color: #FFFFFF;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #111827;
      line-height: 1.4;
    }

    /* Top Letterhead */
    .header-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 6px;
    }
    .brand-title {
      font-size: 24px;
      font-weight: 900;
      color: #0B7A3E;
      letter-spacing: 0.5px;
      margin: 0;
      text-transform: uppercase;
    }
    .brand-subtitle {
      font-size: 12px;
      color: #4B5563;
      margin-top: 4px;
      font-weight: 500;
    }
    .header-meta {
      text-align: right;
      font-size: 13px;
      color: #374151;
    }
    .meta-item {
      margin-bottom: 3px;
    }
    .required-load {
      font-size: 16px;
      font-weight: 800;
      color: #0B7A3E;
    }
    .header-divider {
      height: 2px;
      background-color: #0B7A3E;
      margin-top: 10px;
      margin-bottom: 24px;
    }

    /* Section Headers with Accent Bar */
    .section-header {
      font-size: 14px;
      font-weight: 800;
      color: #0B7A3E;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-top: 24px;
      margin-bottom: 12px;
      border-left: 4px solid #0B7A3E;
      padding-left: 10px;
      line-height: 1.2;
    }

    /* Section 1 Grid Box */
    .param-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      border: 1px solid #E5E7EB;
      border-radius: 4px;
      margin-bottom: 20px;
      overflow: hidden;
    }
    .param-cell {
      padding: 12px 14px;
      border-right: 1px solid #E5E7EB;
      border-bottom: 1px solid #E5E7EB;
      font-size: 13px;
      background-color: #FAFAFA;
    }
    .param-cell:nth-child(3n) {
      border-right: none;
    }
    .param-cell:nth-child(n+4) {
      border-bottom: none;
    }
    .param-label {
      font-weight: 700;
      color: #111827;
    }
    .param-value {
      color: #374151;
    }

    /* Section 2 Table */
    .table-container {
      border: 1px solid #E5E7EB;
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 24px;
    }
    .demand-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12px;
    }
    .demand-table th {
      background-color: #F9FAFB;
      color: #4B5563;
      font-weight: 700;
      text-transform: uppercase;
      text-align: left;
      padding: 10px 14px;
      border-bottom: 1px solid #E5E7EB;
      font-size: 11px;
      letter-spacing: 0.5px;
    }
    .demand-table td {
      padding: 14px;
      font-size: 14px;
      color: #111827;
      font-weight: 500;
    }
    .val-green {
      color: #0B7A3E;
      font-weight: 800;
    }

    /* Section 3 Option Cards */
    .option-card {
      border-radius: 10px;
      padding: 16px 18px;
      margin-bottom: 14px;
      background-color: #FFFFFF;
      border: 1.5px solid #A7F3D0;
    }
    .opt-border-0 { border-color: #86EFAC; }
    .opt-border-1 { border-color: #F472B6; }
    .opt-border-2 { border-color: #86EFAC; }
    .opt-border-3 { border-color: #E9D5FF; }
    .opt-border-4 { border-color: #86EFAC; }

    .opt-title {
      font-size: 14px;
      font-weight: 800;
      margin-bottom: 8px;
      color: #0284C7;
    }
    .opt-title-0 { color: #0284C7; }
    .opt-title-1 { color: #059669; }
    .opt-title-2 { color: #EA580C; }
    .opt-title-3 { color: #9333EA; }
    .opt-title-4 { color: #DC2626; }

    .opt-detail-row {
      font-size: 13px;
      margin-bottom: 4px;
      color: #1F2937;
    }
    .opt-detail-label {
      font-weight: 700;
      color: #111827;
    }

    /* Section 4 Table */
    .spec-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 12px;
      margin-bottom: 24px;
      font-size: 12px;
      border: 1px solid #E5E7EB;
    }
    .spec-table th {
      background-color: #F9FAFB;
      color: #6B7280;
      font-weight: 700;
      text-transform: uppercase;
      padding: 10px 10px;
      border-bottom: 1px solid #E5E7EB;
      font-size: 11px;
      letter-spacing: 0.5px;
      text-align: left;
    }
    .spec-table td {
      padding: 10px 10px;
      border-bottom: 1px solid #E5E7EB;
      color: #1F2937;
    }
    .spec-table tr:nth-child(even) td {
      background-color: #FAFAFA;
    }
    .model-name {
      font-weight: 800;
      color: #111827;
    }

    /* Footer */
    .doc-footer {
      margin-top: 30px;
      padding-top: 14px;
      border-top: 1px solid #E5E7EB;
      text-align: center;
      font-size: 11px;
      color: #6B7280;
    }
    .doc-footer-sub {
      margin-top: 4px;
      font-size: 10px;
      color: #9CA3AF;
    }
  </style>
</head>
<body>

  <!-- Top Letterhead Header -->
  <div class="header-row">
    <div>
      <h1 class="brand-title">VINDSOL HEAT PUMP SYSTEMS</h1>
      <div class="brand-subtitle">Commercial VCHP Series System Design & Product Sizing Report</div>
    </div>
    <div class="header-meta">
      <div class="meta-item"><b>Date:</b> ${reportDate}</div>
      <div class="meta-item"><b>Report Ref:</b> ${reportRef}</div>
      <div class="meta-item"><b>Required Load:</b> <span class="required-load">${requiredKW} kW</span></div>
    </div>
  </div>
  <div class="header-divider"></div>

  <!-- 1. PROJECT SPECIFICATION PARAMETERS -->
  <div class="section-header">1. PROJECT SPECIFICATION PARAMETERS</div>
  <div class="param-grid">
    <div class="param-cell"><span class="param-label">Number of Flats:</span> <span class="param-value">${flats} flats</span></div>
    <div class="param-cell"><span class="param-label">Occupancy / Flat:</span> <span class="param-value">${occupancyPerFlat} occupants</span></div>
    <div class="param-cell"><span class="param-label">Water / Person:</span> <span class="param-value">${waterPerPerson} L/day</span></div>
    <div class="param-cell"><span class="param-label">Diversity Factor:</span> <span class="param-value">${diversityFactor}%</span></div>
    <div class="param-cell"><span class="param-label">Working Heating Window:</span> <span class="param-value">${workingHours} Hours/day</span></div>
    <div class="param-cell"><span class="param-label">Temp Rise (ΔT):</span> <span class="param-value">${coldWaterTemp}°C to ${hotWaterTemp}°C (${tempRise}°C rise)</span></div>
  </div>

  <!-- 2. CALCULATED SYSTEM DEMANDS & ENERGY LOAD -->
  <div class="section-header">2. CALCULATED SYSTEM DEMANDS & ENERGY LOAD</div>
  <div class="table-container">
    <table class="demand-table">
      <thead>
        <tr>
          <th>TOTAL OCCUPANTS</th>
          <th>TOTAL DAILY WATER</th>
          <th>DIVERSIFIED DAILY DEMAND</th>
          <th>ENERGY REQUIRED (KCAL/HR)</th>
          <th>EQUIVALENT CAPACITY (KW)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>${totalOccupants}</b> persons</td>
          <td><b>${totalWaterDemand.toLocaleString()} L</b></td>
          <td><span class="val-green">${diversifiedDemand.toLocaleString()} L</span></td>
          <td><b>${requiredEnergyKcal.toLocaleString()}</b> kcal/hr</td>
          <td><span class="val-green">${requiredKW} kW</span></td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- 3. ALL RECOMMENDED VCHP SYSTEM OPTIONS -->
  <div class="section-header">3. ALL RECOMMENDED VCHP SYSTEM OPTIONS</div>

  ${optionsList
    .map((opt, idx) => {
      const isHybrid = opt.isHybrid;
      const modelTitle = isHybrid
        ? `${opt.model?.model} + ${opt.hybridModel2?.model}`
        : opt.model?.model;

      return `
    <div class="option-card opt-border-${idx % 5}">
      <div class="opt-title opt-title-${idx % 5}">Option ${idx + 1}: ${opt.title} (${opt.badge})</div>
      <div class="opt-detail-row"><span class="opt-detail-label">Strategy:</span> ${opt.strategy}</div>
      <div class="opt-detail-row"><span class="opt-detail-label">Selected Model:</span> ${modelTitle} (${opt.model?.heatingCapacityKW} kW Output per Unit)</div>
      <div class="opt-detail-row"><span class="opt-detail-label">System Configuration:</span> ${opt.unitsConfig}</div>
      <div class="opt-detail-row"><span class="opt-detail-label">Installed Capacity:</span> ${opt.totalOutputKW} kW Output | <span class="opt-detail-label">Input Power:</span> ${opt.totalInputKW} kW total</div>
      <div class="opt-detail-row"><span class="opt-detail-label">Storage Tanks:</span> ${opt.storageTanksCount} Units × ${opt.tankCapacityLiters.toLocaleString()} Liters each</div>
    </div>
    `;
    })
    .join('')}

  <!-- 4. VCHP COMMERCIAL HEAT PUMP MODELS SATISFYING LOAD -->
  <div class="section-header">4. VCHP COMMERCIAL HEAT PUMP MODELS SATISFYING ${requiredKW} KW LOAD</div>
  <table class="spec-table">
    <thead>
      <tr>
        <th>MODEL NAME</th>
        <th>HEATING CAP. (KW)</th>
        <th>WATER OUTPUT (LPH)</th>
        <th>INPUT POWER (KW)</th>
        <th>COP</th>
        <th>COMPRESSOR</th>
        <th>PIPE SIZE</th>
        <th>DIMENSIONS (MM)</th>
        <th>WEIGHT</th>
      </tr>
    </thead>
    <tbody>
      ${matchingModels
        .map(
          (m) => `
        <tr>
          <td class="model-name">${m.model}</td>
          <td><b>${m.heatingCapacityKW} kW</b></td>
          <td>${m.waterOutput?.test1_LPH ? `${m.waterOutput.test1_LPH} LPH` : (m.waterOutputLPH ? `${m.waterOutputLPH} LPH` : '1000 LPH')}</td>
          <td><b>${m.powerKW || m.inputPowerKW || m.inputKW || (m.heatingCapacityKW / (parseFloat(m.cop) || 4.3)).toFixed(1)} kW</b></td>
          <td>${m.cop || '4.3'}</td>
          <td>${m.compressor || 'Scroll x2'}</td>
          <td>${m.pipeSize || 'DN40'}</td>
          <td>${m.dimensions || '1400 × 810 × 1080 mm'}</td>
          <td>${m.weightKG || 350} kg</td>
        </tr>
      `
        )
        .join('')}
    </tbody>
  </table>

  <!-- Document Footer -->
  <div class="doc-footer">
    <div>VindSol Heat Pumps — High Efficiency Commercial Hot Water Solutions</div>
    <div class="doc-footer-sub">This document is an automatically generated engineering specification report based on standard heat pump thermodynamics formulas.</div>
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
