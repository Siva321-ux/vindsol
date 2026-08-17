import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import theme from '../theme/theme';
import { CALCULATOR_TYPES } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

export default function CalculatorScreen({ navigation }) {
  const { colors, isDarkMode } = useTheme();

  const [quickLitres, setQuickLitres] = useState('1000');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');

  // Quick 1-field estimate equation: kW = (Litres * 4.186 * (55 - 15)) / (860 * 6)
  const calculateQuickKW = (l) => {
    const litresVal = parseFloat(l) || 0;
    if (litresVal <= 0) return '0.0';
    const kw = (litresVal * 4.186 * 40) / (860 * 6);
    return kw.toFixed(1);
  };

  const handlePress = (id) => {
    switch (id) {
      case 'commercial-sheet':
        navigation.navigate('CommercialSizingSheetScreen');
        break;
      case 'swimming-pool':
        navigation.navigate('SwimmingPoolCalc');
        break;
      case 'commercial':
        navigation.navigate('CommercialHotWaterCalc');
        break;
      default:
        break;
    }
  };

  const TOOLS = [
    {
      id: 'commercial',
      title: 'Commercial Hot Water Calculator',
      scope: 'Hotels, Hospitals, Hostels & Factories',
      outputs: ['Heating Capacity (kW)', 'COP Seasonal Curve', 'Financial ROI Estimate'],
      time: '⏱ 2–3 Mins',
      recommended: true,
      icon: 'office-building',
      color: '#00A86B',
      bgColor: 'rgba(0, 208, 132, 0.12)',
      category: 'commercial',
    },
    {
      id: 'swimming-pool',
      title: 'Swimming Pool & Spa Sizing Tool',
      scope: 'Residential Pools, Spa & Hydrotherapy Pools',
      outputs: ['Surface Heat Loss', 'Heat Pump Sizing', 'Evaporation Rate'],
      time: '⏱ 1–2 Mins',
      recommended: false,
      icon: 'pool',
      color: '#1565C0',
      bgColor: '#E3F2FD',
      category: 'pool',
    },
    {
      id: 'commercial-sheet',
      title: 'VCHP Cascade Industrial Sizing Sheet',
      scope: 'High-Temp Cascade Systems (80°C Output)',
      outputs: ['Multi-Module Cascade', 'Peak Thermal Demand', 'PDF Report Export'],
      time: '⏱ 3 Mins',
      recommended: false,
      icon: 'table-large',
      color: '#E65100',
      bgColor: '#FFF3E0',
      category: 'cascade',
    },
  ];

  const filteredTools = TOOLS.filter(t => {
    const matchesCat = selectedCat === 'all' || t.category === selectedCat;
    if (!matchesCat) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return t.title.toLowerCase().includes(q) || t.scope.toLowerCase().includes(q);
  });

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.headerContainer, { borderBottomColor: colors.borderLight }]}>
        {navigation?.canGoBack() && (
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} activeOpacity={0.7}>
            <Feather name="arrow-left" size={22} color={colors.text} />
          </TouchableOpacity>
        )}
        <View style={{ flex: 1 }}>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>ENGINEERING SIZING SUITE</Text>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Heat Pump Sizing Platform</Text>
        </View>
      </View>

      {/* Engineering Sizing Assistant Hero Card */}
      <View style={[styles.heroCard, { backgroundColor: '#062C21', borderColor: '#0E523E' }]}>
        <View style={styles.heroBadgeRow}>
          <View style={styles.heroBadgePill}>
            <MaterialCommunityIcons name="calculator-variant" size={12} color="#00D084" />
            <Text style={styles.heroBadgeText}>ENGINEERING SIZING ASSISTANT</Text>
          </View>
          <Text style={styles.heroTagRight}>OFFICIAL FORMULAS</Text>
        </View>

        <Text style={styles.heroTitle}>Calculate Ideal Heat Pump Capacity in &lt; 2 Mins</Text>
        <Text style={styles.heroSub}>
          Powered by VindSol thermodynamic energy equations, COP seasonal performance curve modeling, and instant PDF assessment report generation.
        </Text>

        <View style={styles.heroTrustPillsRow}>
          <View style={styles.trustPill}>
            <MaterialCommunityIcons name="check-circle" size={13} color="#00D084" />
            <Text style={styles.trustPillText}>VindSol Equations</Text>
          </View>
          <View style={styles.trustPill}>
            <MaterialCommunityIcons name="check-circle" size={13} color="#00D084" />
            <Text style={styles.trustPillText}>ROI Estimation</Text>
          </View>
          <View style={styles.trustPill}>
            <MaterialCommunityIcons name="check-circle" size={13} color="#00D084" />
            <Text style={styles.trustPillText}>Export PDF Report</Text>
          </View>
        </View>
      </View>

      {/* Interactive 1-Field Quick Estimator Widget */}
      <View style={[styles.quickCalcCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
        <View style={styles.quickHeaderRow}>
          <View style={styles.quickHeaderLeft}>
            <MaterialCommunityIcons name="lightning-bolt" size={18} color={colors.primary} />
            <Text style={[styles.quickTitle, { color: colors.text }]}>1-Field Quick Capacity Estimator</Text>
          </View>
          <Text style={[styles.quickBadge, { color: colors.primary }]}>Instant Result</Text>
        </View>

        <Text style={[styles.quickSub, { color: colors.textSecondary }]}>
          Enter daily hot water requirement to get an immediate kW capacity estimate:
        </Text>

        <View style={styles.quickInputRow}>
          <View style={[styles.quickInputWrap, { backgroundColor: isDarkMode ? '#121C17' : '#F4F7F5', borderColor: colors.borderLight }]}>
            <TextInput
              style={[styles.quickInput, { color: colors.text }]}
              value={quickLitres}
              onChangeText={setQuickLitres}
              keyboardType="numeric"
              placeholder="e.g. 1000"
              placeholderTextColor={colors.textLight}
            />
            <Text style={[styles.quickInputUnit, { color: colors.textSecondary }]}>Litres / Day</Text>
          </View>

          {/* Quick preset buttons */}
          <View style={styles.presetsRow}>
            {['500', '1000', '2500', '5000'].map((p) => (
              <TouchableOpacity
                key={p}
                style={[
                  styles.presetBtn,
                  { backgroundColor: quickLitres === p ? colors.primary : (isDarkMode ? '#121C17' : '#F4F7F5') },
                ]}
                onPress={() => setQuickLitres(p)}
              >
                <Text style={[styles.presetText, { color: quickLitres === p ? '#FFFFFF' : colors.textSecondary }]}>
                  {p}L
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Live Calculation Output Display */}
        <View style={[styles.quickOutputBox, { backgroundColor: isDarkMode ? 'rgba(0,208,132,0.12)' : '#E6F4F0' }]}>
          <View style={styles.quickOutputLeft}>
            <Text style={[styles.quickOutputLabel, { color: colors.textSecondary }]}>Estimated Capacity Required</Text>
            <Text style={[styles.quickOutputVal, { color: isDarkMode ? '#00D084' : '#085F45' }]}>
              ~{calculateQuickKW(quickLitres)} kW Heating Output
            </Text>
            <Text style={[styles.quickOutputRec, { color: colors.textSecondary }]}>
              Recommended: VindSol Pro {Math.ceil(parseFloat(calculateQuickKW(quickLitres)) || 15)}kW System
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.runFullBtn, { backgroundColor: colors.primary }]}
            onPress={() => navigation.navigate('CommercialHotWaterCalc')}
            activeOpacity={0.88}
          >
            <Text style={styles.runFullBtnText}>Run Full Sheet →</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Usage Statistics & Assessment Summary Bar */}
      <View style={[styles.statsCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
        <View style={styles.statsRow}>
          <View style={styles.statCol}>
            <Text style={[styles.statNum, { color: colors.primary }]}>12</Text>
            <Text style={[styles.statLab, { color: colors.textSecondary }]}>Saved Reports</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.borderLight }]} />
          <View style={styles.statCol}>
            <Text style={[styles.statNum, { color: colors.text }]}>4 Commercial</Text>
            <Text style={[styles.statLab, { color: colors.textSecondary }]}>5 Pool • 3 Industrial</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.borderLight }]} />
          <View style={styles.statCol}>
            <Text style={[styles.statNum, { color: isDarkMode ? '#00D084' : '#00A86B' }]}>68 kW</Text>
            <Text style={[styles.statLab, { color: colors.textSecondary }]}>Last: Hotel MG Road</Text>
          </View>
        </View>
      </View>

      {/* Recent Sizing Calculations Row */}
      <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>RECENT SIZING PROJECTS</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.recentRow}>
        <TouchableOpacity
          style={[styles.recentCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
          onPress={() => navigation.navigate('CommercialHotWaterCalc')}
          activeOpacity={0.88}
        >
          <View style={styles.recentTop}>
            <MaterialCommunityIcons name="office-building" size={18} color={colors.primary} />
            <Text style={styles.recentTag}>HOTEL</Text>
          </View>
          <Text style={[styles.recentTitle, { color: colors.text }]}>Hotel MG Road</Text>
          <Text style={[styles.recentMeta, { color: colors.textSecondary }]}>68 kW • 800 LPD • 55°C</Text>
          <Text style={[styles.recentSavings, { color: isDarkMode ? '#00D084' : '#00A86B' }]}>⚡ Est. Savings: ₹1.4L/yr</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.recentCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
          onPress={() => navigation.navigate('SwimmingPoolCalc')}
          activeOpacity={0.88}
        >
          <View style={styles.recentTop}>
            <MaterialCommunityIcons name="pool" size={18} color="#1565C0" />
            <Text style={[styles.recentTag, { color: '#1565C0', backgroundColor: '#E3F2FD' }]}>POOL</Text>
          </View>
          <Text style={[styles.recentTitle, { color: colors.text }]}>Villa Whitefield</Text>
          <Text style={[styles.recentMeta, { color: colors.textSecondary }]}>15 kW • Pool Hydro • 94% COP</Text>
          <Text style={[styles.recentSavings, { color: isDarkMode ? '#00D084' : '#00A86B' }]}>⚡ Est. Savings: ₹42k/yr</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Search Bar & Category Filter Bar */}
      <View style={[styles.searchWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
        <MaterialCommunityIcons name="magnify" size={20} color={colors.primary} />
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder="Search sizing tools or formulas..."
          placeholderTextColor={colors.textLight}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <MaterialCommunityIcons name="close-circle" size={18} color={colors.textLight} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
        {[
          { id: 'all', label: 'All Tools (3)' },
          { id: 'commercial', label: 'Commercial' },
          { id: 'pool', label: 'Pool & Spa' },
          { id: 'cascade', label: 'Cascade Industrial' },
        ].map((c) => (
          <TouchableOpacity
            key={c.id}
            style={[
              styles.catChip,
              {
                backgroundColor: selectedCat === c.id ? colors.primary : colors.card,
                borderColor: selectedCat === c.id ? colors.primary : colors.borderLight,
              },
            ]}
            onPress={() => setSelectedCat(c.id)}
          >
            <Text style={[styles.catChipText, { color: selectedCat === c.id ? '#FFFFFF' : colors.textSecondary }]}>
              {c.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Upgraded Engineering Calculator Cards */}
      <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>AVAILABLE CALCULATOR SUITE</Text>

      {filteredTools.map((t) => (
        <TouchableOpacity
          key={t.id}
          style={[
            styles.engCard,
            { backgroundColor: colors.card, borderColor: t.recommended ? colors.primary : colors.borderLight },
          ]}
          onPress={() => handlePress(t.id)}
          activeOpacity={0.88}
        >
          {/* Card Top Row */}
          <View style={styles.engTopRow}>
            <View style={[styles.engIconWrap, { backgroundColor: isDarkMode ? `${t.color}20` : t.bgColor }]}>
              <MaterialCommunityIcons name={t.icon} size={24} color={t.color} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.engTitleRow}>
                <Text style={[styles.engTitle, { color: colors.text }]}>{t.title}</Text>
                {t.recommended && (
                  <View style={styles.recomBadge}>
                    <Text style={styles.recomBadgeText}>RECOMMENDED</Text>
                  </View>
                )}
              </View>
              <Text style={[styles.engScope, { color: colors.textSecondary }]}>{t.scope}</Text>
            </View>
          </View>

          {/* Outputs List */}
          <View style={[styles.outputsBox, { backgroundColor: isDarkMode ? '#121C17' : '#F9FBF9', borderColor: colors.borderLight }]}>
            <Text style={[styles.outputsHeader, { color: colors.textSecondary }]}>ENGINEERING OUTPUTS:</Text>
            <View style={styles.outputsList}>
              {t.outputs.map((out) => (
                <View key={out} style={styles.outputItem}>
                  <MaterialCommunityIcons name="check-circle" size={13} color="#00A86B" />
                  <Text style={[styles.outputText, { color: colors.text }]}>{out}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Bottom Action Row */}
          <View style={styles.engBottomRow}>
            <View style={styles.timeWrap}>
              <MaterialCommunityIcons name="clock-outline" size={14} color={colors.textSecondary} />
              <Text style={[styles.timeText, { color: colors.textSecondary }]}>{t.time}</Text>
            </View>

            <TouchableOpacity style={[styles.startBtn, { backgroundColor: colors.primary }]} onPress={() => handlePress(t.id)}>
              <Text style={styles.startBtnText}>Start Calculation</Text>
              <Feather name="arrow-right" size={14} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      ))}

      <Text style={[styles.footerText, { color: colors.textLight }]}>
        VindSol Thermodynamic Energy Engine • Based on IS 1391 / EN 16147 Heat Pump Standards
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 110,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 12,
    marginBottom: 16,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: 6,
    marginRight: 10,
  },
  headerSub: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },

  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 10,
    marginTop: 8,
  },

  /* Hero Card */
  heroCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  heroBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  heroBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 208, 132, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(0, 208, 132, 0.3)',
    gap: 4,
  },
  heroBadgeText: {
    color: '#00D084',
    fontSize: 10,
    fontWeight: '800',
  },
  heroTagRight: {
    color: '#97CFC0',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 24,
    marginBottom: 6,
  },
  heroSub: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 14,
  },
  heroTrustPillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  trustPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    gap: 4,
  },
  trustPillText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },

  /* 1-Field Quick Estimator Card */
  quickCalcCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
    ...theme.SHADOWS.small,
  },
  quickHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  quickHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  quickTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  quickBadge: {
    fontSize: 11,
    fontWeight: '700',
  },
  quickSub: {
    fontSize: 12,
    marginBottom: 12,
  },
  quickInputRow: {
    marginBottom: 12,
  },
  quickInputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    height: 46,
    marginBottom: 8,
  },
  quickInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '800',
  },
  quickInputUnit: {
    fontSize: 12,
    fontWeight: '700',
  },
  presetsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  presetBtn: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: 'center',
  },
  presetText: {
    fontSize: 12,
    fontWeight: '700',
  },
  quickOutputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 16,
    padding: 12,
  },
  quickOutputLeft: {
    flex: 1,
    marginRight: 10,
  },
  quickOutputLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  quickOutputVal: {
    fontSize: 15,
    fontWeight: '900',
    marginVertical: 2,
  },
  quickOutputRec: {
    fontSize: 10,
  },
  runFullBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  runFullBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },

  /* Stats Card */
  statsCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 12,
    marginBottom: 16,
    ...theme.SHADOWS.small,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  statCol: {
    alignItems: 'center',
  },
  statNum: {
    fontSize: 13,
    fontWeight: '800',
  },
  statLab: {
    fontSize: 10,
    marginTop: 1,
  },
  statDivider: {
    width: 1,
    height: 20,
  },

  /* Recent Row */
  recentRow: {
    gap: 10,
    marginBottom: 16,
  },
  recentCard: {
    width: 180,
    borderRadius: 18,
    borderWidth: 1,
    padding: 12,
    ...theme.SHADOWS.small,
  },
  recentTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  recentTag: {
    fontSize: 9,
    fontWeight: '800',
    color: '#00A86B',
    backgroundColor: 'rgba(0, 208, 132, 0.12)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  recentTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  recentMeta: {
    fontSize: 11,
    marginBottom: 4,
  },
  recentSavings: {
    fontSize: 10,
    fontWeight: '800',
  },

  /* Search & Filter Bar */
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    marginBottom: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
  },
  catRow: {
    gap: 8,
    marginBottom: 16,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
  },
  catChipText: {
    fontSize: 12,
    fontWeight: '700',
  },

  /* Engineering Calculator Cards */
  engCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
    ...theme.SHADOWS.small,
  },
  engTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  engIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  engTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  engTitle: {
    fontSize: 15,
    fontWeight: '800',
    flex: 1,
  },
  recomBadge: {
    backgroundColor: '#062C21',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  recomBadgeText: {
    color: '#00D084',
    fontSize: 9,
    fontWeight: '800',
  },
  engScope: {
    fontSize: 11,
    marginTop: 2,
  },

  outputsBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 10,
    marginBottom: 12,
  },
  outputsHeader: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  outputsList: {
    gap: 4,
  },
  outputItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  outputText: {
    fontSize: 11,
    fontWeight: '600',
  },

  engBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  startBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    gap: 6,
  },
  startBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },

  footerText: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 10,
  },
});
