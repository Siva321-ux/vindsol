import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useReports } from '../context/ReportsContext';

const LIFECYCLE_STEPS = ['Assessment', 'Quotation', 'Order', 'Installation'];

const TYPE_CONFIG = {
  Residential: { color: '#00A86B', darkColor: '#00D084', bg: '#E6F4F0', darkBg: 'rgba(0, 208, 132, 0.15)', icon: 'home-outline', symbol: '🏠' },
  Commercial:  { color: '#1565C0', darkColor: '#64B5F6', bg: '#E3F2FD', darkBg: 'rgba(33, 150, 243, 0.15)', icon: 'office-building-outline', symbol: '🏢' },
  Industrial:  { color: '#6A1B9A', darkColor: '#BA68C8', bg: '#F3E5F5', darkBg: 'rgba(186, 104, 200, 0.15)', icon: 'factory', symbol: '🏭' },
};

const CalcCard = ({ item, onPress, isDarkMode, colors, viewPdfInViewer, sharePdfReport }) => {
  const tc = TYPE_CONFIG[item.type] || TYPE_CONFIG.Commercial;
  const typeBg = isDarkMode ? tc.darkBg : tc.bg;
  const typeColor = isDarkMode ? tc.darkColor : tc.color;

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.borderLight,
        },
      ]}
      onPress={() => onPress(item)}
      activeOpacity={0.88}
    >
      {/* Top Header: Project Title, Category Pill & Date */}
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleWrap}>
          <Text style={[styles.projectName, { color: colors.text }]}>{item.project}</Text>
          <Text style={[styles.dateText, { color: colors.textSecondary }]}>
            Calculated: <Text style={{ fontWeight: '700', color: colors.text }}>{item.date}</Text> • #{item.id}
          </Text>
        </View>
        <View style={[styles.typeBadge, { backgroundColor: typeBg }]}>
          <Text style={styles.typeSymbol}>{tc.symbol}</Text>
          <Text style={[styles.typeText, { color: typeColor }]}>{item.type}</Text>
        </View>
      </View>

      {/* Project Lifecycle Status Progress Tracker */}
      <View style={[styles.lifecycleWrap, { backgroundColor: isDarkMode ? '#0E1713' : '#F4F8F6' }]}>
        <View style={styles.lifecycleHeader}>
          <Text style={[styles.lifecycleTitle, { color: colors.text }]}>Lifecycle: {item.status}</Text>
          <Text style={[styles.lifecycleStepText, { color: typeColor }]}>Stage {item.stepIndex + 1} of 4</Text>
        </View>
        <View style={styles.stepTrackRow}>
          {LIFECYCLE_STEPS.map((step, idx) => {
            const isDone = idx < item.stepIndex;
            const isCurrent = idx === item.stepIndex;

            let dotStyle = styles.stepDotPending;
            let textStyle = { color: colors.textLight };

            if (isDone || isCurrent) {
              dotStyle = isCurrent ? styles.stepDotActive : styles.stepDotDone;
              textStyle = { color: colors.text, fontWeight: '700' };
            }

            return (
              <React.Fragment key={step}>
                <View style={styles.stepItem}>
                  <View style={[styles.stepDot, dotStyle]}>
                    {isDone && <MaterialCommunityIcons name="check" size={9} color="#FFFFFF" />}
                    {isCurrent && <View style={styles.stepDotInner} />}
                  </View>
                  <Text style={[styles.stepText, textStyle]}>{step}</Text>
                </View>
                {idx < LIFECYCLE_STEPS.length - 1 && (
                  <View
                    style={[
                      styles.stepLine,
                      idx < item.stepIndex ? styles.stepLineDone : null,
                    ]}
                  />
                )}
              </React.Fragment>
            );
          })}
        </View>
      </View>

      {/* Value-First Data Matrix */}
      <View style={[styles.dataMatrixBox, { backgroundColor: isDarkMode ? '#121C17' : '#F8FAF9', borderColor: colors.borderLight }]}>
        <View style={styles.matrixItem}>
          <Text style={[styles.matrixVal, { color: colors.text }]}>{item.inputs.lpd}</Text>
          <Text style={[styles.matrixLab, { color: colors.textSecondary }]}>Requirement</Text>
        </View>
        <View style={[styles.matrixDivider, { backgroundColor: colors.borderLight }]} />
        <View style={styles.matrixItem}>
          <Text style={[styles.matrixVal, { color: colors.text }]}>{item.inputs.temp}</Text>
          <Text style={[styles.matrixLab, { color: colors.textSecondary }]}>Temperature</Text>
        </View>
        <View style={[styles.matrixDivider, { backgroundColor: colors.borderLight }]} />
        <View style={styles.matrixItem}>
          <Text style={[styles.matrixVal, { color: colors.primary }]}>{item.capacity}</Text>
          <Text style={[styles.matrixLab, { color: colors.textSecondary }]}>Capacity Sized</Text>
        </View>
      </View>

      {/* Prominent Recommended Product Section */}
      <View style={[styles.recomBox, { backgroundColor: isDarkMode ? 'rgba(0,208,132,0.1)' : '#E6F4F0', borderColor: isDarkMode ? 'rgba(0,208,132,0.3)' : '#BCE3D6' }]}>
        <View style={styles.recomTopRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.recomTag, { color: isDarkMode ? '#00D084' : '#085F45' }]}>RECOMMENDED SYSTEM</Text>
            <Text style={[styles.recomModelName, { color: colors.text }]}>{item.model}</Text>
          </View>
          <View style={[styles.effBadge, { backgroundColor: isDarkMode ? '#083B2E' : '#FFFFFF' }]}>
            <MaterialCommunityIcons name="lightning-bolt" size={13} color="#00D084" />
            <Text style={[styles.effBadgeText, { color: isDarkMode ? '#00D084' : '#085F45' }]}>{item.efficiency} Efficiency</Text>
          </View>
        </View>

        <View style={styles.recomFinancialRow}>
          <View style={styles.finPill}>
            <Text style={styles.finPillText}>⚡ {item.annualSavings} Est. Savings</Text>
          </View>
          <View style={styles.finPill}>
            <Text style={styles.finPillText}>⏱️ ROI: {item.roi}</Text>
          </View>
        </View>
      </View>

      {/* Engineering Report Action Bar */}
      <View style={[styles.cardActionBar, { borderTopColor: colors.borderLight }]}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => viewPdfInViewer(item.rawReport)}>
          <MaterialCommunityIcons name="file-pdf-box" size={16} color="#E53935" />
          <Text style={[styles.actionBtnText, { color: colors.text }]}>PDF Report</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={() => sharePdfReport(item.rawReport)}>
          <MaterialCommunityIcons name="share-variant-outline" size={16} color={colors.primary} />
          <Text style={[styles.actionBtnText, { color: colors.text }]}>Share</Text>
        </TouchableOpacity>

        <View style={styles.mainViewLink}>
          <Text style={[styles.mainViewLinkText, { color: colors.primary }]}>View Assessment</Text>
          <Feather name="arrow-right" size={14} color={colors.primary} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function MyCalculationsScreen({ navigation }) {
  const { colors, isDarkMode } = useTheme();
  const { savedReports, viewPdfInViewer, sharePdfReport } = useReports();
  const [filter, setFilter] = useState('All');

  const handleOpenCalculator = () => {
    if (navigation && typeof navigation.navigate === 'function') {
      try {
        navigation.navigate('CalculatorScreen');
      } catch (err) {
        try {
          navigation.navigate('HomeTab', { screen: 'CalculatorScreen' });
        } catch (err2) {
          console.warn('Navigation error:', err2);
        }
      }
    }
  };

  // Convert real saved calculation reports from ReportsContext
  const formattedCalculations = savedReports.map((r, idx) => {
    const calc = r.calcResult || {};
    const reqKW = r.requiredKW || calc.requiredKW || 15;
    const lpdVal = calc.dailyHotWaterLiters || (calc.flats ? calc.flats * 150 : 1000);
    const catType = calc.type || (calc.flats ? 'Commercial' : 'Residential');

    return {
      id: r.id || `CALC-00${idx + 1}`,
      project: r.title || calc.projectName || `Heat Pump Sizing Assessment`,
      type: catType,
      typeIcon: catType === 'Industrial' ? 'factory' : catType === 'Commercial' ? 'office-building-outline' : 'home-outline',
      date: r.date || 'Today',
      inputs: {
        lpd: `${lpdVal} LPD`,
        temp: `${calc.inletTemp || 20}° → ${calc.targetTemp || 60}°C`,
        hours: `${calc.heatingHours || 8} hrs/day`,
      },
      capacity: `${reqKW} kW`,
      model: calc.recommendedModel || `VindSol Pro ${reqKW}kW Series`,
      efficiency: '94%',
      annualSavings: `₹${(reqKW * 2400).toLocaleString()}/yr`,
      roi: '2.5 Years',
      status: 'Calculation Saved',
      stepIndex: 1,
      rawReport: r,
    };
  });

  const totalKW = formattedCalculations.reduce((sum, item) => sum + parseFloat(item.capacity || 0), 0);
  const totalSavingsLakh = ((totalKW * 3600) / 100000).toFixed(2);

  const counts = {
    All: formattedCalculations.length,
    Residential: formattedCalculations.filter(c => c.type === 'Residential').length,
    Commercial: formattedCalculations.filter(c => c.type === 'Commercial').length,
    Industrial: formattedCalculations.filter(c => c.type === 'Industrial').length,
  };

  const filterTabs = [
    { label: `All (${counts.All})`, val: 'All' },
    { label: `🏠 Residential (${counts.Residential})`, val: 'Residential' },
    { label: `🏢 Commercial (${counts.Commercial})`, val: 'Commercial' },
    { label: `🏭 Industrial (${counts.Industrial})`, val: 'Industrial' },
  ];

  const filteredData = formattedCalculations.filter(c => filter === 'All' || c.type === filter);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Enterprise Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTextWrap}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Sizing Projects & Calculations</Text>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>Engineering energy assessments & heat pump reports</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Assessment Overview Score Card */}
        <View style={[styles.scoreCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <View style={styles.scoreTopRow}>
            <View>
              <Text style={[styles.scoreMetaLabel, { color: colors.textSecondary }]}>TOTAL POTENTIAL SAVINGS</Text>
              <Text style={[styles.scoreTotalText, { color: isDarkMode ? '#00D084' : '#085F45' }]}>
                ₹{totalSavingsLakh > 0 ? totalSavingsLakh : '0.00'} Lakh/year
              </Text>
            </View>
            <View style={styles.scoreBadge}>
              <MaterialCommunityIcons name="calculator-variant-outline" size={14} color="#00D084" />
              <Text style={styles.scoreBadgeText}>{totalKW.toFixed(1)} kW Sized</Text>
            </View>
          </View>

          <View style={styles.scoreStatsRow}>
            <View style={styles.scoreStatItem}>
              <Text style={[styles.scoreStatVal, { color: colors.text }]}>{counts.All}</Text>
              <Text style={[styles.scoreStatLab, { color: colors.textSecondary }]}>Projects</Text>
            </View>
            <View style={[styles.scoreStatDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.scoreStatItem}>
              <Text style={[styles.scoreStatVal, { color: colors.text }]}>{counts.Residential}</Text>
              <Text style={[styles.scoreStatLab, { color: colors.textSecondary }]}>Residential</Text>
            </View>
            <View style={[styles.scoreStatDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.scoreStatItem}>
              <Text style={[styles.scoreStatVal, { color: colors.text }]}>{counts.Commercial}</Text>
              <Text style={[styles.scoreStatLab, { color: colors.textSecondary }]}>Commercial</Text>
            </View>
            <View style={[styles.scoreStatDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.scoreStatItem}>
              <Text style={[styles.scoreStatVal, { color: colors.text }]}>{counts.Industrial}</Text>
              <Text style={[styles.scoreStatLab, { color: colors.textSecondary }]}>Industrial</Text>
            </View>
          </View>
        </View>

        {/* Category Filter Chips with Icons & Counts */}
        {formattedCalculations.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterBarContent}
          >
            {filterTabs.map((t) => {
              const active = filter === t.val;
              return (
                <TouchableOpacity
                  key={t.val}
                  style={[
                    styles.filterChip,
                    {
                      backgroundColor: active ? (isDarkMode ? '#00D084' : '#085F45') : colors.card,
                      borderColor: active ? (isDarkMode ? '#00D084' : '#085F45') : colors.borderLight,
                    },
                  ]}
                  onPress={() => setFilter(t.val)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      { color: active ? '#FFFFFF' : colors.textSecondary, fontWeight: active ? '800' : '600' },
                    ]}
                  >
                    {t.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}

        {/* Project Calculation Cards List or Empty State */}
        <View style={{ paddingHorizontal: 16, gap: 16 }}>
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <CalcCard
                key={item.id}
                item={item}
                isDarkMode={isDarkMode}
                colors={colors}
                onPress={() => viewPdfInViewer(item.rawReport)}
                viewPdfInViewer={viewPdfInViewer}
                sharePdfReport={sharePdfReport}
              />
            ))
          ) : (
            <View style={[styles.emptyBox, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <View style={[styles.emptyIconBg, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="calculator-variant-outline" size={42} color={colors.primary} />
              </View>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>No Sizing Calculations Saved Yet</Text>
              <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
                Calculations performed using the Sizing Tool will appear here automatically with complete energy assessments and PDF reports.
              </Text>
              <TouchableOpacity
                style={[styles.restoreBtn, { backgroundColor: colors.primary }]}
                onPress={handleOpenCalculator}
                activeOpacity={0.88}
              >
                <MaterialCommunityIcons name="calculator" size={18} color="#FFFFFF" />
                <Text style={styles.restoreBtnText}>Open Sizing Calculator</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: {
    padding: 6,
    marginRight: 10,
  },
  headerTextWrap: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerSub: {
    fontSize: 11,
    marginTop: 1,
  },

  /* Score Overview Card */
  scoreCard: {
    margin: 16,
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
  },
  scoreTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  scoreMetaLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  scoreTotalText: {
    fontSize: 22,
    fontWeight: '900',
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0, 208, 132, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  scoreBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#00D084',
  },
  scoreStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 14,
    paddingVertical: 10,
  },
  scoreStatItem: {
    alignItems: 'center',
  },
  scoreStatVal: {
    fontSize: 16,
    fontWeight: '800',
  },
  scoreStatLab: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  scoreStatDivider: {
    width: 1,
    height: 18,
  },

  /* Filter Bar */
  filterBarContent: {
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: 12,
  },

  /* Card */
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardTitleWrap: {
    flex: 1,
    paddingRight: 10,
  },
  projectName: {
    fontSize: 16,
    fontWeight: '800',
  },
  dateText: {
    fontSize: 11,
    marginTop: 2,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  typeSymbol: {
    fontSize: 12,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '800',
  },

  /* Lifecycle */
  lifecycleWrap: {
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
  },
  lifecycleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  lifecycleTitle: {
    fontSize: 12,
    fontWeight: '800',
  },
  lifecycleStepText: {
    fontSize: 11,
    fontWeight: '700',
  },
  stepTrackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepItem: {
    alignItems: 'center',
    gap: 4,
  },
  stepDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotDone: {
    backgroundColor: '#00A86B',
  },
  stepDotActive: {
    backgroundColor: '#00A86B',
    borderWidth: 2,
    borderColor: 'rgba(0, 168, 107, 0.3)',
  },
  stepDotInner: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#FFFFFF',
  },
  stepDotPending: {
    backgroundColor: '#CCCCCC',
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 4,
    marginBottom: 12,
  },
  stepLineDone: {
    backgroundColor: '#00A86B',
  },
  stepText: {
    fontSize: 9,
    fontWeight: '600',
  },

  /* Data Matrix */
  dataMatrixBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 6,
    marginBottom: 14,
  },
  matrixItem: {
    flex: 1,
    alignItems: 'center',
  },
  matrixVal: {
    fontSize: 15,
    fontWeight: '800',
  },
  matrixLab: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  matrixDivider: {
    width: 1,
    height: 20,
  },

  /* Prominent Recommended Product Container */
  recomBox: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    marginBottom: 14,
  },
  recomTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  recomTag: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  recomModelName: {
    fontSize: 16,
    fontWeight: '800',
  },
  effBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 3,
  },
  effBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  recomFinancialRow: {
    flexDirection: 'row',
    gap: 8,
  },
  finPill: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  finPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#085F45',
  },

  /* Action Bar */
  cardActionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  mainViewLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  mainViewLinkText: {
    fontSize: 12,
    fontWeight: '700',
  },

  /* Empty Box */
  emptyBox: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
    gap: 10,
    marginTop: 20,
  },
  emptyIconBg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  emptySub: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 280,
  },
  restoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 14,
    marginTop: 6,
  },
  restoreBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
});
