import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList,
} from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme/theme';
import { PRODUCTS, WHY_SELECTED_REASONS, VCHP_GLOBAL_SPECS, VCHP_FEATURES, VCHP_PROTECTIONS } from '../data/mockData';
import ProductCard from '../components/common/ProductCard';

import { useTheme } from '../context/ThemeContext';

// ─── VCHP model detailed spec card ────────────────────────────────────────────
const VCHPModelCard = ({ model, label = 'Recommended', onPress }) => {
  const { colors } = useTheme();
  if (!model) return null;
  const specs = [
    { icon: 'lightning-bolt',   label: 'Heating Capacity', value: `${model.heatingCapacityKW} kW` },
    { icon: 'fire',             label: 'BTU',              value: `${model.heatingCapacityBTU.toLocaleString()} BTU/hr` },
    { icon: 'leaf',             label: 'COP',              value: model.cop },
    { icon: 'power-plug',       label: 'Power Input',      value: `${model.powerKW} kW` },
    { icon: 'lightning-bolt-circle', label: 'Current',     value: `${model.currentA} A` },
    { icon: 'cog',              label: 'Compressor',       value: model.compressor },
    { icon: 'fan',              label: 'Fan',              value: `${model.fan.count}× ${model.fan.powerW}W @ ${model.fan.speedRPM} rpm` },
    { icon: 'pipe',             label: 'Pipe Size',        value: model.pipeSize },
    { icon: 'water-pump',       label: 'Flow Rate',        value: `${model.flowRate} m³/hr` },
    { icon: 'ruler',            label: 'Dimensions',       value: model.dimensions },
    { icon: 'weight-kilogram',  label: 'Weight',           value: `${model.weightKG} kg` },
    { icon: 'water-outline',    label: 'Water Output',     value: `${model.waterOutput.test1_LPH} LPH` },
  ];

  return (
    <TouchableOpacity style={[styles.vchpCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]} onPress={onPress} activeOpacity={0.88}>
      {/* Card header */}
      <View style={styles.vchpHeader}>
        <View style={[styles.vchpIconWrap, { backgroundColor: colors.primarySurface }]}>
          <MaterialCommunityIcons name="air-conditioner" size={32} color={colors.primary} />
        </View>
        <View style={styles.vchpHeaderText}>
          <Text style={[styles.vchpLabel, { color: colors.primary }]}>{label}</Text>
          <Text style={[styles.vchpModel, { color: colors.text }]}>{model.model}</Text>
          <Text style={[styles.vchpPrice, { color: colors.primary }]}>{model.priceRange}</Text>
        </View>
        {model.badge && (
          <View style={styles.vchpBadge}>
            <Text style={styles.vchpBadgeText}>{model.badge}</Text>
          </View>
        )}
      </View>

      {/* Specs grid */}
      <View style={styles.specsGrid}>
        {specs.map(s => (
          <View key={s.label} style={[styles.specItem, { backgroundColor: colors.surface }]}>
            <MaterialCommunityIcons name={s.icon} size={16} color={colors.primary} />
            <Text style={[styles.specLabel, { color: colors.textSecondary }]}>{s.label}</Text>
            <Text style={[styles.specValue, { color: colors.text }]}>{s.value}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
};

// ─── Calculation summary banner ────────────────────────────────────────────────
const CalcSummary = ({ result }) => {
  const { colors } = useTheme();
  if (!result) return null;
  const rows = [
    { label: 'Volume',      value: `${result.volumeLitres} L/day` },
    { label: 'Inlet Temp',  value: `${result.inletTemp}°C` },
    { label: 'Outlet Temp', value: `${result.outletTemp}°C` },
    { label: 'Temp Rise',   value: `${result.deltaT}°C` },
    { label: 'Energy/Day',  value: `${result.energyKWh} kWh` },
    { label: 'Required',    value: `${result.requiredKW} kW` },
  ];
  return (
    <View style={[styles.calcSummary, { backgroundColor: colors.primarySurface, borderColor: colors.borderLight, borderWidth: 1 }]}>
      <Text style={[styles.calcSummaryTitle, { color: colors.primary }]}>Calculation Breakdown</Text>
      <View style={styles.calcGrid}>
        {rows.map(r => (
          <View key={r.label} style={[styles.calcItem, { backgroundColor: colors.card }]}>
            <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>{r.label}</Text>
            <Text style={[styles.calcValue, { color: colors.text }]}>{r.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

// ─── Main ResultScreen ─────────────────────────────────────────────────────────
const ResultScreen = () => {
  const navigation  = useNavigation();
  const route       = useRoute();
  const { colors }  = useTheme();
  const calcResult  = route.params?.calcResult;
  const type        = route.params?.type || 'generic';
  const isCommercial = type === 'commercial' && calcResult;

  // For generic (non-commercial) use legacy display
  const requiredCapacity = calcResult?.requiredKW
    ? `${calcResult.requiredKW} kW`
    : route.params?.capacity || '62.86 kW';
  const recommendedProducts = PRODUCTS.slice(0, 3);
  const alternativeProducts = PRODUCTS.slice(3, 7);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity style={styles.headerButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          {isCommercial ? 'VCHP Recommendation' : 'Result Screen'}
        </Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="share-social-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* Capacity banner */}
        <View style={styles.capacityBanner}>
          <View style={styles.capacityHeader}>
            <Text style={styles.capacityLabel}>Required Heating Capacity</Text>
            <MaterialCommunityIcons name="lightning-bolt" size={24} color={COLORS.white} />
          </View>
          <Text style={styles.capacityValue}>{requiredCapacity}</Text>
          <Text style={styles.capacitySubtitle}>
            {isCommercial
              ? `Formula: V × ΔT × 1.163 / 1000 / hrs × 1.15 safety`
              : 'Total heating capacity required for your project'}
          </Text>
        </View>

        {/* ── COMMERCIAL PATH ── */}
        {isCommercial && (
          <>
            {/* Calculation breakdown */}
            <CalcSummary result={calcResult} />

            {/* Recommended VCHP model */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Recommended Model</Text>
              <VCHPModelCard
                model={calcResult.recommendedModel}
                label="Best Match"
                onPress={() => navigation.navigate('ProductDetail', { product: calcResult.recommendedModel })}
              />
            </View>

            {/* Alternative models */}
            {calcResult.alternativeModels?.length > 0 && (
              <View style={styles.sectionContainer}>
                <Text style={styles.sectionTitle}>Alternative Models</Text>
                {calcResult.alternativeModels.map(m => (
                  <VCHPModelCard
                    key={m.id}
                    model={m}
                    label="Alternative"
                    onPress={() => navigation.navigate('ProductDetail', { product: m })}
                  />
                ))}
              </View>
            )}

            {/* Global specs */}
            <View style={styles.sectionContainer}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>VCHP Series Specifications</Text>
              <View style={[styles.globalCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
                {Object.entries(VCHP_GLOBAL_SPECS)
                  .filter(([, v]) => typeof v === 'string')
                  .map(([k, v]) => (
                    <View key={k} style={[styles.globalRow, { borderBottomColor: colors.borderLight }]}>
                      <Text style={[styles.globalKey, { color: colors.textSecondary }]}>
                        {k.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}
                      </Text>
                      <Text style={[styles.globalVal, { color: colors.text }]}>{v}</Text>
                    </View>
                  ))}
              </View>
            </View>

            {/* Features */}
            <View style={styles.sectionContainer}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Key Features</Text>
              <View style={[styles.featureCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
                {VCHP_FEATURES.map((f, i) => (
                  <View key={i} style={styles.featureRow}>
                    <MaterialCommunityIcons name="check-circle-outline" size={16} color={colors.primary} />
                    <Text style={[styles.featureText, { color: colors.text }]}>{f}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Protections */}
            <View style={styles.sectionContainer}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Safety Protections</Text>
              <View style={[styles.featureCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
                {VCHP_PROTECTIONS.map((p, i) => (
                  <View key={i} style={styles.featureRow}>
                    <MaterialCommunityIcons name="shield-check-outline" size={16} color="#42A5F5" />
                    <Text style={[styles.featureText, { color: colors.text }]}>{p}</Text>
                  </View>
                ))}
              </View>
            </View>
          </>
        )}

        {/* ── GENERIC PATH ── */}
        {!isCommercial && (
          <>
            <View style={styles.sectionContainer}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recommended Products</Text>
                <Text style={styles.itemCountText}>3 Products</Text>
              </View>
              <FlatList horizontal showsHorizontalScrollIndicator={false}
                data={recommendedProducts} keyExtractor={i => i.id}
                contentContainerStyle={styles.productList}
                renderItem={({ item }) => (
                  <View style={styles.productCardWrapper}>
                    <ProductCard
                      product={item}
                      onPress={() => navigation.navigate('ProductDetail', { product: item })}
                    />
                  </View>
                )}
              />
            </View>

            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Why This Product Is Selected</Text>
              <FlatList horizontal showsHorizontalScrollIndicator={false}
                data={WHY_SELECTED_REASONS} keyExtractor={i => i.id.toString()}
                contentContainerStyle={styles.reasonsList}
                renderItem={({ item }) => (
                  <View style={styles.reasonItem}>
                    <View style={styles.reasonIconContainer}>
                      <MaterialCommunityIcons name={item.icon} size={24} color={COLORS.primary} />
                    </View>
                    <Text style={styles.reasonText} numberOfLines={2}>{item.title}</Text>
                  </View>
                )}
              />
            </View>

            <View style={styles.sectionContainer}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Alternative Products</Text>
                <TouchableOpacity><Text style={styles.viewAllText}>View all</Text></TouchableOpacity>
              </View>
              <FlatList horizontal showsHorizontalScrollIndicator={false}
                data={alternativeProducts} keyExtractor={i => i.id}
                contentContainerStyle={styles.productList}
                renderItem={({ item }) => (
                  <View style={styles.altProductCardWrapper}>
                    <ProductCard product={item} compact={true} onPress={() => {}} />
                  </View>
                )}
              />
            </View>
          </>
        )}
      </ScrollView>

      {/* Recalculate bar */}
      <View style={[styles.recalculateBar, { backgroundColor: colors.card, borderTopColor: colors.borderLight }]}>
        <View style={styles.recalculateContent}>
          <View style={[styles.recalculateIconContainer, { backgroundColor: colors.primarySurface }]}>
            <MaterialCommunityIcons name="calculator-variant-outline" size={24} color={colors.primary} />
          </View>
          <View style={styles.recalculateTextContainer}>
            <Text style={[styles.recalculateTitle, { color: colors.text }]}>Want to adjust your inputs?</Text>
            <Text style={[styles.recalculateDesc, { color: colors.textSecondary }]}>Go back and change your project details.</Text>
          </View>
        </View>
        <TouchableOpacity style={[styles.recalculateBtn, { backgroundColor: colors.card, borderColor: colors.primary }]} onPress={() => navigation.goBack()}>
          <Text style={[styles.recalculateBtnText, { color: colors.primary }]}>Recalculate</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ResultScreen;

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: COLORS.background },
  header:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: SIZES.spacing16, paddingTop: SIZES.spacing40, paddingBottom: SIZES.spacing16, backgroundColor: COLORS.background, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  headerButton: { padding: SIZES.spacing8 },
  headerTitle:  { ...FONTS.semiBold, fontSize: SIZES.lg, color: COLORS.text },
  scrollContent:{ paddingBottom: 120 },

  capacityBanner:   { margin: SIZES.spacing24, backgroundColor: COLORS.primary, borderRadius: SIZES.radiusLg, padding: SIZES.spacing24, ...SHADOWS.medium },
  capacityHeader:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SIZES.spacing8 },
  capacityLabel:    { ...FONTS.medium, fontSize: SIZES.sm, color: COLORS.primaryLight },
  capacityValue:    { ...FONTS.bold, fontSize: SIZES.hero, color: COLORS.white, marginBottom: SIZES.spacing8 },
  capacitySubtitle: { ...FONTS.regular, fontSize: SIZES.xs, color: COLORS.primaryLight },

  calcSummary:      { marginHorizontal: SIZES.spacing24, marginBottom: SIZES.spacing24, backgroundColor: '#fff', borderRadius: 16, padding: 16, ...SHADOWS.small },
  calcSummaryTitle: { fontSize: SIZES.sm, ...FONTS.bold, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 },
  calcGrid:         { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  calcItem:         { width: '30%', alignItems: 'center', backgroundColor: '#F7F8FA', borderRadius: 10, padding: 10, flexGrow: 1 },
  calcLabel:        { fontSize: 10, color: COLORS.textSecondary, marginBottom: 3 },
  calcValue:        { fontSize: SIZES.sm, ...FONTS.bold, color: COLORS.text },

  sectionContainer: { marginBottom: SIZES.spacing24, paddingHorizontal: SIZES.spacing24 },
  sectionHeader:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SIZES.spacing16 },
  sectionTitle:     { ...FONTS.bold, fontSize: SIZES.lg, color: COLORS.text, marginBottom: 12 },
  itemCountText:    { ...FONTS.medium, fontSize: SIZES.sm, color: COLORS.textSecondary },
  viewAllText:      { ...FONTS.medium, fontSize: SIZES.sm, color: COLORS.primary },

  // VCHP card
  vchpCard:       { backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 12, ...SHADOWS.card },
  vchpHeader:     { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  vchpIconWrap:   { width: 60, height: 60, borderRadius: 14, backgroundColor: COLORS.primarySurface, alignItems: 'center', justifyContent: 'center' },
  vchpHeaderText: { flex: 1 },
  vchpLabel:      { fontSize: 10, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5 },
  vchpModel:      { fontSize: SIZES.lg, ...FONTS.bold, color: COLORS.text },
  vchpPrice:      { fontSize: SIZES.sm, color: COLORS.primary, ...FONTS.medium },
  vchpBadge:      { backgroundColor: COLORS.primarySurface, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  vchpBadgeText:  { fontSize: 11, ...FONTS.bold, color: COLORS.primary },
  specsGrid:      { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  specItem:       { width: '47%', flexGrow: 1, backgroundColor: '#F7F8FA', borderRadius: 10, padding: 10, gap: 3 },
  specLabel:      { fontSize: 10, color: COLORS.textSecondary },
  specValue:      { fontSize: SIZES.sm, ...FONTS.semiBold, color: COLORS.text },

  // Global specs
  globalCard:  { backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', ...SHADOWS.small },
  globalRow:   { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  globalKey:   { fontSize: SIZES.sm, color: COLORS.textSecondary, flex: 1 },
  globalVal:   { fontSize: SIZES.sm, ...FONTS.semiBold, color: COLORS.text, textAlign: 'right', flex: 1 },

  // Features
  featureCard: { backgroundColor: '#fff', borderRadius: 16, padding: 14, ...SHADOWS.small, gap: 10 },
  featureRow:  { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  featureText: { fontSize: SIZES.sm, color: COLORS.text, flex: 1, lineHeight: 18 },

  // Generic products
  productList:          { paddingHorizontal: 0, gap: SIZES.spacing16 },
  productCardWrapper:   { width: 280 },
  altProductCardWrapper:{ width: 240 },
  reasonsList:          { paddingHorizontal: 0, gap: SIZES.spacing16, marginTop: SIZES.spacing16 },
  reasonItem:           { alignItems: 'center', width: 80 },
  reasonIconContainer:  { width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.primarySurface, justifyContent: 'center', alignItems: 'center', marginBottom: SIZES.spacing12 },
  reasonText:           { ...FONTS.regular, fontSize: SIZES.xs, color: COLORS.textSecondary, textAlign: 'center' },

  // Recalculate bar
  recalculateBar:            { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.white, paddingHorizontal: SIZES.spacing24, paddingTop: SIZES.spacing16, paddingBottom: SIZES.spacing32, borderTopWidth: 1, borderTopColor: COLORS.borderLight, ...SHADOWS.large },
  recalculateContent:        { flexDirection: 'row', alignItems: 'center', marginBottom: SIZES.spacing16 },
  recalculateIconContainer:  { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primarySurface, justifyContent: 'center', alignItems: 'center', marginRight: SIZES.spacing12 },
  recalculateTextContainer:  { flex: 1 },
  recalculateTitle:          { ...FONTS.semiBold, fontSize: SIZES.sm, color: COLORS.text },
  recalculateDesc:           { ...FONTS.regular, fontSize: SIZES.xs, color: COLORS.textSecondary },
  recalculateBtn:            { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.primary, borderRadius: SIZES.radius, paddingVertical: SIZES.spacing12, alignItems: 'center' },
  recalculateBtnText:        { ...FONTS.semiBold, fontSize: SIZES.sm, color: COLORS.primary },
});
