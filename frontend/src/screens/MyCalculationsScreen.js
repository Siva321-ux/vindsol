import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';

export const CALCULATIONS = [
  {
    id: 'CALC-001',
    project: 'Villa — Whitefield',
    type: 'Residential',
    typeIcon: 'home-outline',
    date: '07 Aug 2026',
    inputs: { lpd: '800 LPD', temp: '20° → 60°C', hours: '8 hrs/day' },
    capacity: '12.5 kW',
    model: 'VindSol Pro 15kW',
    efficiency: '94%',
    annualSavings: '₹32,000/yr',
    roi: '2.8 Years',
    status: 'Quotation Sent',
    stepIndex: 1,
  },
  {
    id: 'CALC-002',
    project: 'Hotel — MG Road',
    type: 'Commercial',
    typeIcon: 'office-building-outline',
    date: '04 Aug 2026',
    inputs: { lpd: '5,000 LPD', temp: '18° → 65°C', hours: '12 hrs/day' },
    capacity: '68.0 kW',
    model: 'VindSol Commercial 80kW',
    efficiency: '91%',
    annualSavings: '₹2,15,000/yr',
    roi: '2.2 Years',
    status: 'Converted to Order',
    stepIndex: 2,
  },
  {
    id: 'CALC-003',
    project: 'Factory — Peenya',
    type: 'Industrial',
    typeIcon: 'factory',
    date: '01 Aug 2026',
    inputs: { lpd: '12,000 LPD', temp: '15° → 70°C', hours: '16 hrs/day' },
    capacity: '140.0 kW',
    model: 'VindSol Industrial 160kW',
    efficiency: '89%',
    annualSavings: '₹5,80,000/yr',
    roi: '1.9 Years',
    status: 'Installation Complete',
    stepIndex: 3,
  },
  {
    id: 'CALC-004',
    project: 'Apartment — Sarjapur',
    type: 'Residential',
    typeIcon: 'home-city-outline',
    date: '28 Jul 2026',
    inputs: { lpd: '2,400 LPD', temp: '22° → 60°C', hours: '8 hrs/day' },
    capacity: '35.0 kW',
    model: 'VindSol Pro 40kW',
    efficiency: '93%',
    annualSavings: '₹95,000/yr',
    roi: '2.5 Years',
    status: 'Calculation Saved',
    stepIndex: 0,
  },
];

const LIFECYCLE_STEPS = ['Assessment', 'Quotation', 'Order', 'Installation'];

const TYPE_CONFIG = {
  Residential: { color: '#00A86B', darkColor: '#00D084', bg: '#E6F4F0', darkBg: 'rgba(0, 208, 132, 0.15)', icon: 'home-outline', symbol: '🏠' },
  Commercial:  { color: '#1565C0', darkColor: '#64B5F6', bg: '#E3F2FD', darkBg: 'rgba(33, 150, 243, 0.15)', icon: 'office-building-outline', symbol: '🏢' },
  Industrial:  { color: '#6A1B9A', darkColor: '#BA68C8', bg: '#F3E5F5', darkBg: 'rgba(186, 104, 200, 0.15)', icon: 'factory', symbol: '🏭' },
};

const CalcCard = ({ item, onPress, isDarkMode, colors }) => {
  const tc = TYPE_CONFIG[item.type] || TYPE_CONFIG.Residential;
  const typeBg = isDarkMode ? tc.darkBg : tc.bg;
  const typeColor = isDarkMode ? tc.darkColor : tc.color;

  const handleDownloadPDF = () => {
    Alert.alert('PDF Assessment Generated', `Engineering sizing report for "${item.project}" (#${item.id}) has been prepared for download.`);
  };

  const handleShare = () => {
    Alert.alert('Share Assessment', `Link to engineering report for "${item.project}" copied to clipboard.`);
  };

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
        <TouchableOpacity style={styles.actionBtn} onPress={handleDownloadPDF}>
          <MaterialCommunityIcons name="file-pdf-box" size={16} color="#E53935" />
          <Text style={[styles.actionBtnText, { color: colors.text }]}>PDF Report</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={handleShare}>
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
  const [filter, setFilter] = useState('All');

  const counts = {
    All: CALCULATIONS.length,
    Residential: CALCULATIONS.filter(c => c.type === 'Residential').length,
    Commercial: CALCULATIONS.filter(c => c.type === 'Commercial').length,
    Industrial: CALCULATIONS.filter(c => c.type === 'Industrial').length,
  };

  const filterTabs = [
    { label: `All (${counts.All})`, val: 'All' },
    { label: `🏠 Residential (${counts.Residential})`, val: 'Residential' },
    { label: `🏢 Commercial (${counts.Commercial})`, val: 'Commercial' },
    { label: `🏭 Industrial (${counts.Industrial})`, val: 'Industrial' },
  ];

  const data = CALCULATIONS.filter(c => filter === 'All' || c.type === filter);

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
              <Text style={[styles.scoreTotalText, { color: isDarkMode ? '#00D084' : '#085F45' }]}>₹9.22 Lakh/year</Text>
            </View>
            <View style={styles.scoreBadge}>
              <MaterialCommunityIcons name="calculator-variant-outline" size={14} color="#00D084" />
              <Text style={styles.scoreBadgeText}>255.5 kW Sized</Text>
            </View>
          </View>

          <View style={styles.scoreStatsRow}>
            <View style={styles.scoreStatItem}>
              <Text style={[styles.scoreStatVal, { color: colors.text }]}>4</Text>
              <Text style={[styles.scoreStatLab, { color: colors.textSecondary }]}>Projects</Text>
            </View>
            <View style={[styles.scoreStatDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.scoreStatItem}>
              <Text style={[styles.scoreStatVal, { color: colors.text }]}>2</Text>
              <Text style={[styles.scoreStatLab, { color: colors.textSecondary }]}>Residential</Text>
            </View>
            <View style={[styles.scoreStatDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.scoreStatItem}>
              <Text style={[styles.scoreStatVal, { color: colors.text }]}>1</Text>
              <Text style={[styles.scoreStatLab, { color: colors.textSecondary }]}>Commercial</Text>
            </View>
            <View style={[styles.scoreStatDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.scoreStatItem}>
              <Text style={[styles.scoreStatVal, { color: colors.text }]}>1</Text>
              <Text style={[styles.scoreStatLab, { color: colors.textSecondary }]}>Industrial</Text>
            </View>
          </View>
        </View>

        {/* Category Filter Chips with Icons & Counts */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          {filterTabs.map(tab => {
            const isActive = filter === tab.val;
            return (
              <TouchableOpacity
                key={tab.val}
                style={[
                  styles.chip,
                  {
                    backgroundColor: isActive ? colors.primary : colors.card,
                    borderColor: isActive ? colors.primary : colors.borderLight,
                  },
                ]}
                onPress={() => setFilter(tab.val)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.chipText,
                    {
                      color: isActive ? '#FFFFFF' : colors.textSecondary,
                      fontWeight: isActive ? '700' : '600',
                    },
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Calculations Cards List */}
        <View style={styles.listContainer}>
          {data.map(item => (
            <CalcCard
              key={item.id}
              item={item}
              isDarkMode={isDarkMode}
              colors={colors}
              onPress={c => navigation.navigate('CalculationDetail', { calc: c })}
            />
          ))}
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
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerSub: {
    fontSize: 11,
    marginTop: 1,
  },

  /* Overview Score Card */
  scoreCard: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 14,
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    ...SHADOWS.small,
  },
  scoreTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  scoreMetaLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  scoreTotalText: {
    fontSize: 24,
    fontWeight: '900',
    marginTop: 2,
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 208, 132, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    gap: 4,
  },
  scoreBadgeText: {
    color: '#00A86B',
    fontSize: 11,
    fontWeight: '700',
  },
  scoreStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 6,
  },
  scoreStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  scoreStatVal: {
    fontSize: 14,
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

  /* Filters */
  filterScroll: {
    flexGrow: 0,
    marginBottom: 16,
  },
  filterContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
  },

  /* List & Cards */
  listContainer: {
    paddingHorizontal: 16,
    gap: 16,
  },
  card: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    ...SHADOWS.small,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cardTitleWrap: {
    flex: 1,
    marginRight: 10,
  },
  projectName: {
    fontSize: 17,
    fontWeight: '800',
  },
  dateText: {
    fontSize: 11,
    marginTop: 3,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 4,
  },
  typeSymbol: {
    fontSize: 12,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '700',
  },

  /* Lifecycle Progress Tracker */
  lifecycleWrap: {
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
  },
  lifecycleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  lifecycleTitle: {
    fontSize: 11,
    fontWeight: '700',
  },
  lifecycleStepText: {
    fontSize: 10,
    fontWeight: '700',
  },
  stepTrackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  stepItem: {
    alignItems: 'center',
  },
  stepDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 3,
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
});
