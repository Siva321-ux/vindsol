import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  SafeAreaView, Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { useReports } from '../context/ReportsContext';
import { exportCommercialPDF } from '../services/pdfGenerator';
import { VCHP_GLOBAL_SPECS, VCHP_FEATURES, VCHP_PROTECTIONS } from '../data/mockData';
import { RecommendationReasoningView } from '../components';

export default function RecommendationDetailScreen({ route, navigation }) {
  const { colors } = useTheme();
  const { saveReport } = useReports();
  const option = route.params?.option;
  const calcResult = route.params?.calcResult;

  React.useEffect(() => {
    if (calcResult) {
      saveReport(calcResult, option?.title);
    }
  }, [calcResult, option]);

  const handlePDFExport = () => {
    if (calcResult) {
      saveReport(calcResult, option?.title);
    }
    navigation.navigate('DownloadsScreen', { initialTab: 'reports' });
  };

  if (!option) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Recommendation Details</Text>
        </View>
        <View style={styles.errorContent}>
          <Text style={{ color: colors.textSecondary }}>No recommendation data selected.</Text>
          <TouchableOpacity style={styles.backBtnAction} onPress={() => navigation.goBack()}>
            <Text style={{ color: colors.primary, fontWeight: '700' }}>← Back to Recommendations</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const {
    title,
    strategy = 'System Strategy',
    badge = 'Recommended',
    badgeColor = '#0B7A3E',
    model,
    hybridModel2,
    isHybrid,
    unitsConfig = '1 Unit',
    totalOutputKW = 0,
    inputKW,
    totalInputKW = 0,
    storageTanksCount = 1,
    tankCapacityLiters = 1000,
  } = option;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* ── Top Header Navigation Bar with Clear Back Button ── */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={{ flex: 1, paddingRight: 8 }}>
          <Text style={[styles.headerTitle, { color: colors.text }]} numberOfLines={1}>{title}</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>Dedicated System Specification View</Text>
        </View>
        <TouchableOpacity style={styles.pdfHeaderIcon} onPress={handlePDFExport}>
          <MaterialCommunityIcons name="file-pdf-box" size={26} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* ── Top Sticky Back Bar Banner ── */}
        <TouchableOpacity
          style={[styles.backBanner, { backgroundColor: colors.primarySurface, borderColor: colors.borderLight }]}
          onPress={() => navigation.goBack()}
        >
          <MaterialCommunityIcons name="arrow-left" size={20} color={colors.primary} />
          <Text style={[styles.backBannerText, { color: colors.primary }]}>← Back to All Recommendation Options</Text>
        </TouchableOpacity>

        {/* ── Main Recommendation Hero Card ── */}
        <View style={[styles.heroCard, { backgroundColor: isHybrid ? '#880E4F' : '#0B7A3E' }]}>
          <View style={styles.badgeRow}>
            <View style={[styles.strategyBadge, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <Text style={styles.strategyBadgeText}>{strategy.toUpperCase()}</Text>
            </View>
            <View style={[styles.tagBadge, { backgroundColor: '#FFFFFF' }]}>
              <Text style={[styles.tagBadgeText, { color: isHybrid ? '#880E4F' : '#0B7A3E' }]}>{badge}</Text>
            </View>
          </View>

          <Text style={styles.heroModelTitle}>
            {isHybrid ? `${model?.model} + ${hybridModel2?.model}` : model?.model}
          </Text>

          <Text style={styles.heroConfigSub}>{unitsConfig}</Text>

          {/* Stats Bar */}
          <View style={styles.heroStatsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>System kW Capability</Text>
              <Text style={styles.statVal}>{totalOutputKW} kW</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Power Input</Text>
              <Text style={styles.statVal}>{totalInputKW} kW</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Storage Tanks</Text>
              <Text style={styles.statVal}>{storageTanksCount} Tanks</Text>
            </View>
          </View>
        </View>

        {/* ── Recommendation Reasoning & Enterprise UX Block ── */}
        <RecommendationReasoningView
          requiredKW={calcResult?.requiredKW || (totalOutputKW * 0.98).toFixed(2)}
          installedKW={totalOutputKW}
          optionTitle={title || 'Recommended Configuration'}
          badgeText={badge || 'Single Unit'}
          copVal={model?.cop || '4.30'}
          calcBreakdown={{
            totalKcal: calcResult?.energyKcalHr,
            totalKWH: calcResult?.dailyKWh,
            workingHours: calcResult?.workingHours || 7.5,
          }}
          type="commercial"
        />

        {/* ── Engineering Specification Breakdown Table ── */}
        <View style={[styles.cardSection, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="clipboard-text-outline" size={22} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Engineering Specifications</Text>
          </View>

          <View style={styles.specTable}>
            <View style={styles.specRow}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>System Specific kW Capability:</Text>
              <Text style={[styles.specVal, { color: '#059669', fontWeight: '800' }]}>
                {totalOutputKW} kW Output ({totalInputKW} kW Input)
              </Text>
            </View>

            <View style={styles.specRow}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>Heat Pump Unit(s):</Text>
              <Text style={[styles.specVal, { color: colors.text }]}>
                {isHybrid
                  ? `${model?.model} (${model?.heatingCapacityKW}kW) & ${hybridModel2?.model} (${hybridModel2?.heatingCapacityKW}kW)`
                  : `${model?.model} (${model?.heatingCapacityKW} kW Rated Output)`}
              </Text>
            </View>

            <View style={styles.specRow}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>Thermal BTU Output:</Text>
              <Text style={[styles.specVal, { color: colors.text }]}>
                {model?.heatingCapacityBTU?.toLocaleString()} BTU/hr
              </Text>
            </View>

            <View style={styles.specRow}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>COP Efficiency:</Text>
              <Text style={[styles.specVal, { color: '#0B7A3E', fontWeight: '800' }]}>{model?.cop || '4.3'}</Text>
            </View>

            <View style={styles.specRow}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>Power Input per Unit:</Text>
              <Text style={[styles.specVal, { color: colors.text }]}>{inputKW} kW</Text>
            </View>

            <View style={styles.specRow}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>Unit Count & Config:</Text>
              <Text style={[styles.specVal, { color: colors.primary, fontWeight: '700' }]}>{unitsConfig}</Text>
            </View>

            <View style={styles.specRow}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>Water Flow Rate:</Text>
              <Text style={[styles.specVal, { color: colors.text }]}>
                {model?.waterOutput?.test1_LPH ? `${model.waterOutput.test1_LPH} LPH (${model.waterOutput.flow_m3h} m³/h)` : '1,250 LPH'}
              </Text>
            </View>

            <View style={styles.specRow}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>Compressor Brand:</Text>
              <Text style={[styles.specVal, { color: colors.text }]}>{model?.compressor || 'Copeland / Danfoss'}</Text>
            </View>

            <View style={styles.specRow}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>Refrigerant Gas:</Text>
              <Text style={[styles.specVal, { color: colors.text }]}>R407c Eco-Friendly</Text>
            </View>

            <View style={styles.specRow}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>Expansion Valve:</Text>
              <Text style={[styles.specVal, { color: colors.text }]}>Electronic Expansion Valve (EEV)</Text>
            </View>

            <View style={styles.specRow}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>Pipe Connection:</Text>
              <Text style={[styles.specVal, { color: colors.text }]}>{model?.pipeSize || 'DN40 / DN50'}</Text>
            </View>

            <View style={styles.specRow}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>Storage Tank Count:</Text>
              <Text style={[styles.specVal, { color: colors.text }]}>{storageTanksCount} Units</Text>
            </View>

            <View style={[styles.specRow, { borderBottomWidth: 0 }]}>
              <Text style={[styles.specKey, { color: colors.textSecondary }]}>Tank Volume per Unit:</Text>
              <Text style={[styles.specVal, { color: colors.text }]}>{tankCapacityLiters.toLocaleString()} Liters each</Text>
            </View>
          </View>

          {/* Button to Open Model Catalog Details */}
          <TouchableOpacity
            style={[styles.catalogBtn, { backgroundColor: colors.primarySurface, borderColor: colors.primary }]}
            onPress={() => navigation.navigate('ProductDetail', { product: model })}
          >
            <MaterialCommunityIcons name="file-document-outline" size={20} color={colors.primary} />
            <Text style={[styles.catalogBtnText, { color: colors.primary }]}>View {model?.model} Catalog & Datasheet →</Text>
          </TouchableOpacity>
        </View>

        {/* ── System Features & Safety Protections ── */}
        <View style={[styles.cardSection, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="shield-check" size={22} color="#0B7A3E" />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Commercial Features & Safety Protections</Text>
          </View>

          <View style={{ gap: 8 }}>
            {VCHP_PROTECTIONS.map((p, i) => (
              <View key={i} style={styles.featureItem}>
                <MaterialCommunityIcons name="check-decagram" size={18} color="#0B7A3E" />
                <Text style={[styles.featureText, { color: colors.text }]}>{p}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── PDF Specification Report Action ── */}
        <TouchableOpacity
          style={[styles.pdfReportCard, { backgroundColor: '#0B7A3E' }]}
          activeOpacity={0.88}
          onPress={handlePDFExport}
        >
          <MaterialCommunityIcons name="file-pdf-box" size={32} color="#FFFFFF" />
          <View style={{ flex: 1 }}>
            <Text style={styles.pdfReportTitle}>Save & View PDF Specification Report</Text>
            <Text style={styles.pdfReportSub}>Saved to PDF Downloads • {title}</Text>
          </View>
          <MaterialCommunityIcons name="arrow-right" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        {/* ── Sticky Bottom Back Action Button ── */}
        <TouchableOpacity
          style={[styles.bottomBackBtn, { backgroundColor: colors.card, borderColor: colors.primary }]}
          onPress={() => navigation.goBack()}
        >
          <MaterialCommunityIcons name="arrow-left" size={20} color={colors.primary} />
          <Text style={[styles.bottomBackBtnText, { color: colors.primary }]}>← Back to Recommendations Screen</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.spacing16,
    paddingTop: Platform.OS === 'ios' ? 48 : 36,
    paddingBottom: SIZES.spacing16,
    borderBottomWidth: 1,
  },
  backButton: { marginRight: 12, padding: 4 },
  headerTitle: { fontSize: SIZES.md, fontWeight: '700' },
  headerSubtitle: { fontSize: 11, marginTop: 1 },
  pdfHeaderIcon: { padding: 6 },

  scrollContent: { padding: 16, paddingBottom: 60 },

  backBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 14,
  },
  backBannerText: {
    fontSize: 13,
    fontWeight: '700',
  },

  heroCard: {
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  strategyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  strategyBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  tagBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  tagBadgeText: {
    fontSize: 10,
    fontWeight: '800',
  },

  heroModelTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  heroConfigSub: {
    fontSize: 13,
    color: '#E8F5E9',
    marginBottom: 16,
  },

  heroStatsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    color: '#E8F5E9',
  },
  statVal: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: '80%',
    backgroundColor: 'rgba(255,255,255,0.3)',
  },

  cardSection: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
  },

  specTable: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 14,
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  specKey: {
    fontSize: 13,
    flex: 1,
  },
  specVal: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'right',
    flex: 1.2,
  },

  catalogBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  catalogBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },

  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureText: {
    fontSize: 13,
    flex: 1,
  },

  pdfReportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
  },
  pdfReportTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  pdfReportSub: {
    color: '#E8F5E9',
    fontSize: 11,
    marginTop: 2,
  },

  bottomBackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  bottomBackBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },

  errorContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 12,
  },
  backBtnAction: {
    padding: 12,
  },
});
