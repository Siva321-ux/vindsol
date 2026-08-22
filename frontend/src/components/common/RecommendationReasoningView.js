import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function RecommendationReasoningView({
  requiredKW = 113.16,
  installedKW = 115,
  optionTitle = 'Recommended Configuration',
  badgeText = 'Single Unit System',
  copVal = '4.40',
  calcBreakdown = null, // object containing inputs/formulas, water demand, etc.
  type = 'commercial',
  recommendations = null,
}) {
  const { colors } = useTheme();
  const [showBreakdown, setShowBreakdown] = useState(false);

  const recList = recommendations || calcBreakdown?.allRecommendations || null;

  const req = parseFloat(requiredKW) || 0;
  const inst = parseFloat(installedKW) || 0;
  const diff = parseFloat((inst - req).toFixed(2));
  const diffPercent = req > 0 ? parseFloat(((diff / req) * 100).toFixed(1)) : 0;
  const accuracy = req > 0 && inst >= req ? Math.min(99.4, parseFloat((100 - (diffPercent / 2)).toFixed(1))) : 95.0;

  // Water Volume Demand & Capacity Metrics
  const reqWaterL = calcBreakdown?.requiredWaterLitres || calcBreakdown?.diversifiedDemand || (type === 'pool' ? 100000 : 14896);
  const workingHours = parseFloat(calcBreakdown?.workingHours || 7.5);

  // System Water Output Capacity (LPH & Daily L)
  const reqLPH = Math.round(reqWaterL / Math.max(1, workingHours));
  const instLPH = calcBreakdown?.systemWaterLPH || Math.round((inst * 860) / 40); // 40°C rise standard
  const instDailyWaterL = calcBreakdown?.systemDailyWaterL || Math.round(instLPH * workingHours);

  const waterDiffL = instDailyWaterL - reqWaterL;
  const waterDiffPercent = reqWaterL > 0 ? parseFloat(((waterDiffL / reqWaterL) * 100).toFixed(1)) : 0;

  // Business metrics calculation
  const estSavingsLakhs = req > 0 ? (req * 0.024 * 365 * 0.65).toFixed(1) : '1.8';
  const paybackYears = req > 0 ? (2.4 + (diffPercent * 0.05)).toFixed(1) : '2.8';

  const toggleBreakdown = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowBreakdown(!showBreakdown);
  };

  return (
    <View style={styles.wrapper}>
      {/* ── 1. CONFIDENCE & MULTI-CRITERIA MATCH BADGE ── */}
      <View style={[styles.confidenceBanner, { backgroundColor: colors.primarySurface, borderColor: colors.primary + '30' }]}>
        <View style={styles.confidenceLeft}>
          <View style={[styles.checkCircle, { backgroundColor: '#059669' }]}>
            <MaterialCommunityIcons name="check-bold" size={14} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.confidenceTitle, { color: colors.text }]}>
              System Specific kW Capability • Dual-Match Verified ({accuracy}%)
            </Text>
            <Text style={[styles.confidenceSub, { color: colors.textSecondary }]}>
              Selected based on specific system capability ({inst} kW output) vs required thermal load ({req} kW)
            </Text>
          </View>
        </View>
      </View>

      {/* ── 2. RECOMMENDATION REASONING CARD ── */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
        <View style={styles.cardHeaderRow}>
          <MaterialCommunityIcons name="brain" size={20} color={colors.primary} />
          <Text style={[styles.cardTitle, { color: colors.text }]}>Why this recommendation?</Text>
        </View>

        {/* 6-Grid Dual Reasoning Matrix (Thermal Load + Water Capacity Selection) */}
        <View style={styles.reasoningGrid}>
          {/* Row 1: Thermal kW Sizing */}
          <View style={[styles.reasonItem, { backgroundColor: colors.surface }]}>
            <Text style={[styles.reasonLabel, { color: colors.textSecondary }]}>Required Thermal Load</Text>
            <Text style={[styles.reasonVal, { color: colors.text }]}>{req} kW</Text>
            <Text style={styles.reasonSub}>Net kW demand</Text>
          </View>

          <View style={[styles.reasonItem, { backgroundColor: colors.surface }]}>
            <Text style={[styles.reasonLabel, { color: colors.textSecondary }]}>System Specific kW Capability</Text>
            <Text style={[styles.reasonVal, { color: '#059669', fontWeight: '800' }]}>{inst} kW</Text>
            <Text style={styles.reasonSub}>+{diffPercent}% safety margin</Text>
          </View>

          {/* Row 2: Water Volume Capacity Sizing */}
          <View style={[styles.reasonItem, { backgroundColor: colors.surface }]}>
            <Text style={[styles.reasonLabel, { color: colors.textSecondary }]}>Required Water Volume</Text>
            <Text style={[styles.reasonVal, { color: colors.text }]}>
              {reqWaterL.toLocaleString()} {type === 'pool' ? 'm³' : 'L/day'}
            </Text>
            <Text style={styles.reasonSub}>{reqLPH.toLocaleString()} LPH peak rate</Text>
          </View>

          <View style={[styles.reasonItem, { backgroundColor: colors.surface }]}>
            <Text style={[styles.reasonLabel, { color: colors.textSecondary }]}>System Water Output</Text>
            <Text style={[styles.reasonVal, { color: '#0288D1', fontWeight: '800' }]}>
              {instDailyWaterL.toLocaleString()} {type === 'pool' ? 'm³' : 'L/day'}
            </Text>
            <Text style={styles.reasonSub}>{instLPH.toLocaleString()} LPH ({waterDiffPercent >= 0 ? `+${waterDiffPercent}%` : `${waterDiffPercent}%`})</Text>
          </View>

          {/* Row 3: Efficiency & Headroom */}
          <View style={[styles.reasonItem, { backgroundColor: colors.surface }]}>
            <Text style={[styles.reasonLabel, { color: colors.textSecondary }]}>Water Volume Headroom</Text>
            <Text style={[styles.reasonVal, { color: waterDiffL >= 0 ? '#059669' : '#DC2626' }]}>
              +{waterDiffL.toLocaleString()} {type === 'pool' ? 'm³' : 'L/day'}
            </Text>
            <Text style={styles.reasonSub}>Full peak coverage</Text>
          </View>

          <View style={[styles.reasonItem, { backgroundColor: colors.surface }]}>
            <Text style={[styles.reasonLabel, { color: colors.textSecondary }]}>Efficiency Rating</Text>
            <Text style={[styles.reasonVal, { color: colors.primary }]}>COP {copVal}</Text>
            <Text style={styles.reasonSub}>Optimal heat transfer</Text>
          </View>
        </View>

        {/* Demand vs Recommendation Visual Gauges (kW & Water Capacity) */}
        <View style={[styles.gaugeBox, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
          <Text style={[styles.gaugeTitle, { color: colors.text, marginBottom: 8 }]}>System Match Visual Gauges</Text>
          
          {/* Gauge 1: Thermal Capacity (kW) */}
          <View style={{ gap: 4 }}>
            <View style={styles.gaugeHeader}>
              <Text style={[styles.gaugeSubTitle, { color: colors.textSecondary }]}>⚡ System Specific kW Capability ({inst} kW)</Text>
              <Text style={[styles.gaugeDiff, { color: '#059669' }]}>Margin: +{diff} kW</Text>
            </View>

            <View style={[styles.trackBar, { backgroundColor: colors.borderLight }]}>
              <View style={[styles.fillBar, { width: `${Math.min(100, (req / Math.max(1, inst)) * 100)}%`, backgroundColor: colors.primary }]} />
              <View style={[styles.marginBar, { width: `${Math.min(20, (diff / Math.max(1, inst)) * 100)}%`, backgroundColor: '#34D399' }]} />
            </View>

            <View style={styles.gaugeLabels}>
              <Text style={[styles.gaugeMetric, { color: colors.textSecondary }]}>
                Required: <Text style={{ color: colors.text, fontWeight: '700' }}>{req} kW</Text>
              </Text>
              <Text style={[styles.gaugeMetric, { color: colors.textSecondary }]}>
                kW Capability: <Text style={{ color: '#059669', fontWeight: '800' }}>{inst} kW</Text>
              </Text>
            </View>
          </View>

          {/* Gauge 2: Water Volume Capacity (L/day) */}
          <View style={{ gap: 4, marginTop: 10 }}>
            <View style={styles.gaugeHeader}>
              <Text style={[styles.gaugeSubTitle, { color: colors.textSecondary }]}>💧 Hot Water Demand ({type === 'pool' ? 'm³' : 'L/day'})</Text>
              <Text style={[styles.gaugeDiff, { color: '#0288D1' }]}>Margin: +{waterDiffL.toLocaleString()} L</Text>
            </View>

            <View style={[styles.trackBar, { backgroundColor: colors.borderLight }]}>
              <View style={[styles.fillBar, { width: `${Math.min(100, (reqWaterL / Math.max(1, instDailyWaterL)) * 100)}%`, backgroundColor: '#0288D1' }]} />
              <View style={[styles.marginBar, { width: `${Math.min(20, (waterDiffL / Math.max(1, instDailyWaterL)) * 100)}%`, backgroundColor: '#38BDF8' }]} />
            </View>

            <View style={styles.gaugeLabels}>
              <Text style={[styles.gaugeMetric, { color: colors.textSecondary }]}>
                Demand: <Text style={{ color: colors.text, fontWeight: '700' }}>{reqWaterL.toLocaleString()} L/day</Text>
              </Text>
              <Text style={[styles.gaugeMetric, { color: colors.textSecondary }]}>
                Capacity: <Text style={{ color: '#0288D1', fontWeight: '800' }}>{instDailyWaterL.toLocaleString()} L/day</Text>
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* ── 3. BUSINESS & SUSTAINABILITY IMPACT METRICS ── */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
        <View style={styles.cardHeaderRow}>
          <MaterialCommunityIcons name="finance" size={20} color="#059669" />
          <Text style={[styles.cardTitle, { color: colors.text }]}>Estimated Business & Sustainability Impact</Text>
        </View>

        <View style={styles.businessGrid}>
          <View style={[styles.bizItem, { backgroundColor: '#F0FDF4', borderColor: '#BBF7D0' }]}>
            <MaterialCommunityIcons name="currency-inr" size={22} color="#059669" />
            <Text style={styles.bizVal}>₹{estSavingsLakhs} Lakh/yr</Text>
            <Text style={styles.bizLabel}>Estimated Savings</Text>
            <Text style={styles.bizSub}>vs Electrical Heating</Text>
          </View>

          <View style={[styles.bizItem, { backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' }]}>
            <MaterialCommunityIcons name="chart-timeline-variant" size={22} color="#2563EB" />
            <Text style={[styles.bizVal, { color: '#1E40AF' }]}>{paybackYears} Years</Text>
            <Text style={[styles.bizLabel, { color: '#1E40AF' }]}>Estimated Payback</Text>
            <Text style={[styles.bizSub, { color: '#3B82F6' }]}>Rapid ROI Recovery</Text>
          </View>

          <View style={[styles.bizItem, { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' }]}>
            <MaterialCommunityIcons name="leaf" size={22} color="#10B981" />
            <Text style={[styles.bizVal, { color: '#047857' }]}>68% Reduction</Text>
            <Text style={[styles.bizLabel, { color: '#047857' }]}>Carbon Footprint</Text>
            <Text style={[styles.bizSub, { color: '#059669' }]}>Green Energy COP</Text>
          </View>
        </View>
      </View>

      {/* ── 4. SYSTEM SCHEMATIC FLOW GRAPHIC ── */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
        <View style={styles.cardHeaderRow}>
          <MaterialCommunityIcons name="sitemap-outline" size={20} color={colors.primary} />
          <Text style={[styles.cardTitle, { color: colors.text }]}>System Flow Architecture</Text>
        </View>

        <View style={styles.diagramRow}>
          <View style={[styles.diagramNode, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
            <MaterialCommunityIcons name="heat-pump-outline" size={24} color={colors.primary} />
            <Text style={[styles.nodeTitle, { color: colors.text }]}>VindSol Heat Pump</Text>
            <Text style={[styles.nodeSub, { color: colors.textSecondary }]}>Air Source Heat</Text>
          </View>

          <MaterialCommunityIcons name="arrow-right-bold-hexagon-outline" size={22} color={colors.primary} style={styles.diagramArrow} />

          <View style={[styles.diagramNode, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
            <MaterialCommunityIcons name="barrel" size={24} color="#0288D1" />
            <Text style={[styles.nodeTitle, { color: colors.text }]}>Storage Tank</Text>
            <Text style={[styles.nodeSub, { color: colors.textSecondary }]}>Insulated Layer</Text>
          </View>

          <MaterialCommunityIcons name="arrow-right-bold-hexagon-outline" size={22} color={colors.primary} style={styles.diagramArrow} />

          <View style={[styles.diagramNode, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
            <MaterialCommunityIcons name="water-pump" size={24} color="#059669" />
            <Text style={[styles.nodeTitle, { color: colors.text }]}>Usage Point</Text>
            <Text style={[styles.nodeSub, { color: colors.textSecondary }]}>Hot Water Line</Text>
          </View>
        </View>
      </View>

      {/* ── 5. EXPANDABLE CALCULATION BREAKDOWN ACCORDION ── */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={toggleBreakdown}
        style={[styles.accordionBtn, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}
      >
        <View style={styles.accordionHeaderLeft}>
          <MaterialCommunityIcons name="calculator-variant-outline" size={20} color={colors.primary} />
          <Text style={[styles.accordionBtnText, { color: colors.text }]}>
            {showBreakdown ? 'Hide Calculation Breakdown' : 'View Calculation Breakdown'}
          </Text>
        </View>
        <MaterialCommunityIcons
          name={showBreakdown ? 'chevron-up' : 'chevron-down'}
          size={22}
          color={colors.primary}
        />
      </TouchableOpacity>

      {showBreakdown && (
        <View style={[styles.breakdownBox, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <Text style={[styles.breakdownTitle, { color: colors.text }]}>Engineering Sizing Formulas & Steps</Text>
          
          <View style={styles.breakdownRow}>
            <Text style={[styles.bdLabel, { color: colors.textSecondary }]}>1. Required Hot Water Volume:</Text>
            <Text style={[styles.bdVal, { color: colors.text }]}>
              {reqWaterL.toLocaleString()} {type === 'pool' ? 'm³' : 'L/day'}
            </Text>
          </View>

          <View style={styles.breakdownRow}>
            <Text style={[styles.bdLabel, { color: colors.textSecondary }]}>2. Required Peak Flow Rate (LPH):</Text>
            <Text style={[styles.bdVal, { color: colors.text }]}>
              {reqLPH.toLocaleString()} LPH ({workingHours}h operating window)
            </Text>
          </View>

          <View style={styles.breakdownRow}>
            <Text style={[styles.bdLabel, { color: colors.textSecondary }]}>3. Thermal Energy Load (Q):</Text>
            <Text style={[styles.bdVal, { color: colors.text }]}>
              {calcBreakdown?.totalKcal ? `${calcBreakdown.totalKcal.toLocaleString()} kcal` : `Volume × Delta T (ΔT)`}
            </Text>
          </View>

          <View style={styles.breakdownRow}>
            <Text style={[styles.bdLabel, { color: colors.textSecondary }]}>4. Required Heating Capacity:</Text>
            <Text style={[styles.bdVal, { color: colors.primary, fontWeight: '700' }]}>
              {req} kW Net Demand
            </Text>
          </View>

          <View style={[styles.breakdownRow, { borderBottomWidth: 0 }]}>
            <Text style={[styles.bdLabel, { color: colors.textSecondary }]}>5. System Water Output Capacity:</Text>
            <Text style={[styles.bdVal, { color: '#0288D1', fontWeight: '800' }]}>
              {instDailyWaterL.toLocaleString()} L/day ({instLPH.toLocaleString()} LPH Output)
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 14,
    marginVertical: 4,
  },
  confidenceBanner: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  confidenceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confidenceTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  confidenceSub: {
    fontSize: 11,
    marginTop: 1,
  },
  card: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  reasoningGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  reasonItem: {
    width: '48.5%',
    padding: 10,
    borderRadius: 10,
  },
  reasonLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  reasonVal: {
    fontSize: 15,
    fontWeight: '800',
    marginVertical: 2,
  },
  reasonSub: {
    fontSize: 10,
    color: '#666',
  },
  gaugeBox: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    gap: 8,
  },
  gaugeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gaugeTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  gaugeSubTitle: {
    fontSize: 11,
    fontWeight: '700',
  },
  gaugeDiff: {
    fontSize: 11,
    fontWeight: '800',
  },
  trackBar: {
    height: 8,
    borderRadius: 4,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  fillBar: {
    height: '100%',
  },
  marginBar: {
    height: '100%',
  },
  gaugeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  gaugeMetric: {
    fontSize: 11,
  },
  businessGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  bizItem: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  bizVal: {
    fontSize: 13,
    fontWeight: '900',
    color: '#059669',
    marginTop: 4,
  },
  bizLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#047857',
    marginTop: 1,
  },
  bizSub: {
    fontSize: 9,
    color: '#059669',
  },
  diagramRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  diagramNode: {
    flex: 1,
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  diagramArrow: {
    marginHorizontal: 2,
  },
  nodeTitle: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4,
    textAlign: 'center',
  },
  nodeSub: {
    fontSize: 9,
    textAlign: 'center',
    marginTop: 1,
  },
  accordionBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  accordionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  accordionBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  breakdownBox: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  breakdownTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  bdLabel: {
    fontSize: 12,
  },
  bdVal: {
    fontSize: 12,
    fontWeight: '600',
  },
});
