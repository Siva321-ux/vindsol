import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';

const VAIO_200_IMG = require('../../../assets/vaio_200_hp.jpg');
const VAIO_300_IMG = require('../../../assets/vaio_300_hp.jpg');
const VAIO_450_IMG = require('../../../assets/vaio_450_hp.jpg');

export const VAIO_SPEC_DATA = {
  models: ['VAIO-200-HP', 'VAIO-300-HP', 'VAIO-450-HP'],
  rows: [
    { key: 'Tank Capacity', v200: '200 L', v300: '300 L', v450: '420 L' },
    { key: 'Inner Tank Material', v200: 'Enamelled Steel', v300: 'Enamelled Steel', v450: 'Glass Lined Steel' },
    { key: 'Outer Casing', v200: 'Painted Galvanized Steel', v300: 'Painted Galvanized Steel', v450: 'Painted Galvanized Steel' },
    { key: 'Tank Rated Working Pressure', v200: '0.8 MPa', v300: '0.8 MPa', v450: '0.8 MPa' },
    { key: 'Waterproof Grade', v200: 'IPX4', v300: 'IPX4', v450: 'IPX4' },
    { key: 'Condenser', v200: 'Micro-Channel Heat Exchanger', v300: 'Micro-Channel Heat Exchanger', v450: 'Micro-Channel Heat Exchanger' },
    { key: 'Electric Element Power', v200: '2500 W', v300: '2500 W', v450: '2500 W' },
    { key: 'Heat Pump Rated Input', v200: '415 W', v300: '827 W', v450: '1300 W' },
    { key: 'Heat Pump Output', v200: '1600 W', v300: '3300 W', v450: '5300 W' },
    { key: 'Max. Input Power', v200: '3200 W', v300: '4000 W', v450: '5000 W' },
    { key: 'Heating Capacity', v200: '42 L/h', v300: '75 L/h', v450: '118 L/h' },
    { key: 'Max. Water Temperature', v200: '75°C', v300: '75°C', v450: '75°C' },
    { key: 'Voltage', v200: '~220–240 V / 50 Hz', v300: '~220–240 V / 50 Hz', v450: '~220–240 V / 50 Hz' },
    { key: 'Refrigerant', v200: 'R134a', v300: 'R134a', v450: 'R134a' },
    { key: 'COP', v200: '3.95', v300: '4.08', v450: '4.08' },
    { key: 'Inlet / Outlet Size', v200: '¾"', v300: '¾"', v450: '¾"' },
    { key: 'Control Method', v200: 'Remote Display', v300: 'Remote Display', v450: 'Remote Display' },
    { key: 'Noise Level', v200: '45 dB(A)', v300: '45 dB(A)', v450: '48 dB(A)' },
    { key: 'Dimensions', v200: 'Ø525 × 1955 mm', v300: 'Ø650 × 1950 mm', v450: '735 × 1006 × 1720 mm' },
  ],
};

export default function VaioSpecTable({ recommendations = null, highlightedModel = null, style }) {
  const { colors, isDarkMode } = useTheme();

  const hasRecommendations = Array.isArray(recommendations) && recommendations.length > 0;
  const topOpts = hasRecommendations ? recommendations.slice(0, 5) : null;

  const dynamicRows = hasRecommendations
    ? [
        { key: 'Strategy & Badge', getVal: (opt) => `${opt.strategy || 'Single Unit'} (${opt.badge || 'Best Match'})` },
        { key: 'Unit Configuration', getVal: (opt) => opt.unitsConfig || '1 Unit' },
        { key: 'Tank Capacity', getVal: (opt) => opt.model?.tankVolumeLtr ? `${opt.model.tankVolumeLtr} L` : `${opt.storageTanksCount || 1} × ${opt.tankCapacityLiters?.toLocaleString() || '1,000'} L` },
        { key: 'Inner Tank Material', getVal: (opt) => opt.model?.innerTankMaterial || 'Enamelled Steel' },
        { key: 'Outer Casing', getVal: (opt) => opt.model?.outerCasing || 'Painted Galvanized Steel' },
        { key: 'Tank Working Pressure', getVal: (opt) => opt.model?.tankWorkingPressure || '0.8 MPa' },
        { key: 'Waterproof Grade', getVal: (opt) => opt.model?.waterproofGrade || 'IPX4' },
        { key: 'Condenser', getVal: (opt) => opt.model?.condenser || 'Micro-Channel Heat Exchanger' },
        { key: 'Electric Element Power', getVal: (opt) => opt.model?.electricElementW ? `${opt.model.electricElementW} W` : '2500 W' },
        { key: 'Heat Pump Rated Input', getVal: (opt) => opt.model?.ratedInputW ? `${opt.model.ratedInputW} W` : `${(opt.totalInputKW || opt.inputKW || 12).toFixed(1)} kW` },
        { key: 'Heat Pump Output', getVal: (opt) => opt.model?.outputW ? `${opt.model.outputW} W` : `${opt.totalOutputKW} kW` },
        { key: 'Max. Input Power', getVal: (opt) => opt.model?.maxInputW ? `${opt.model.maxInputW} W` : `${((opt.totalInputKW || 10) * 1.25).toFixed(1)} kW` },
        { key: 'Heating Capacity', getVal: (opt) => opt.model?.heatingCapacityLPH ? `${opt.model.heatingCapacityLPH} L/h` : `${Math.round((opt.totalOutputKW * 860) / 40).toLocaleString()} L/h` },
        { key: 'Max. Water Temperature', getVal: (opt) => opt.model?.maxTemp || '75°C' },
        { key: 'Voltage', getVal: (opt) => opt.model?.voltage || '~220–240 V / 50 Hz' },
        { key: 'Refrigerant', getVal: (opt) => opt.model?.refrigerant || 'R134a Eco' },
        { key: 'COP', getVal: (opt) => `${opt.model?.cop || opt.cop || '4.08'}` },
        { key: 'Inlet / Outlet Size', getVal: (opt) => opt.model?.inletOutletSize || opt.model?.pipeSize || '¾"' },
        { key: 'Control Method', getVal: (opt) => opt.model?.controlMethod || 'Remote Display' },
        { key: 'Noise Level', getVal: (opt) => opt.model?.noiseLevel || '45 dB(A)' },
        { key: 'Dimensions', getVal: (opt) => opt.model?.dimensions || 'Ø525 × 1955 mm' },
      ]
    : null;

  const rows = hasRecommendations ? dynamicRows : VAIO_SPEC_DATA.rows;

  return (
    <View style={[styles.wrapper, style]}>
      <View style={styles.titleRow}>
        <View style={styles.titleBadge}>
          <MaterialCommunityIcons name="water-boiler" size={18} color="#0284C7" />
          <Text style={styles.titleBadgeText}>
            {hasRecommendations ? 'RECOMMENDED SYSTEMS' : 'ALL IN ONE HEAT PUMP'}
          </Text>
        </View>
        <Text style={[styles.mainHeading, { color: colors.text }]}>
          {hasRecommendations ? 'System Specification Matrix' : 'Technical Specification Matrix'}
        </Text>
      </View>

      {/* MATRIX TABLE BOX: FIXED LEFT KEY COLUMN + SCROLLABLE RIGHT DATA COLUMNS */}
      <View style={[styles.matrixTableBox, { borderColor: '#0284C7' }]}>
        {/* FIXED LEFT KEY COLUMN */}
        <View style={styles.fixedKeyColumn}>
          <View style={[styles.cellKeyHeader, { backgroundColor: '#0F3B55' }]}>
            <Text style={styles.cellHeaderText}>MODEL</Text>
          </View>
          {rows.map((row, index) => (
            <View key={row.key} style={styles.cellKey}>
              <Text style={styles.cellKeyText} numberOfLines={2}>{row.key}</Text>
            </View>
          ))}
        </View>

        {/* HORIZONTALLY SCROLLABLE DATA COLUMNS */}
        <ScrollView horizontal showsHorizontalScrollIndicator={true} style={{ flex: 1 }}>
          <View style={{ minWidth: hasRecommendations ? topOpts.length * 150 : 450 }}>
            {/* Header Row */}
            <View style={styles.headerRow}>
              {hasRecommendations ? (
                topOpts.map((opt, idx) => (
                  <View key={idx} style={[styles.cellValHeader, { backgroundColor: '#164E63' }, idx === 0 && styles.activeColHeader]}>
                    <Text style={styles.cellHeaderText} numberOfLines={1}>
                      {opt.model?.model || `System ${idx + 1}`}
                    </Text>
                  </View>
                ))
              ) : (
                <>
                  <View style={[styles.cellValHeader, { backgroundColor: '#164E63' }, highlightedModel === 'VAIO-200-HP' && styles.activeColHeader]}>
                    <Text style={styles.cellHeaderText}>VAIO-200-HP</Text>
                  </View>
                  <View style={[styles.cellValHeader, { backgroundColor: '#164E63' }, highlightedModel === 'VAIO-300-HP' && styles.activeColHeader]}>
                    <Text style={styles.cellHeaderText}>VAIO-300-HP</Text>
                  </View>
                  <View style={[styles.cellValHeader, { backgroundColor: '#164E63' }, highlightedModel === 'VAIO-450-HP' && styles.activeColHeader]}>
                    <Text style={styles.cellHeaderText}>VAIO-450-HP</Text>
                  </View>
                </>
              )}
            </View>

            {/* Specification Data Rows */}
            {hasRecommendations
              ? dynamicRows.map((row, index) => {
                  const isEven = index % 2 === 0;
                  const bgCell = isEven ? (isDarkMode ? '#1E293B' : '#F8FAFC') : (isDarkMode ? '#0F172A' : '#FFFFFF');

                  return (
                    <View key={row.key} style={styles.dataRow}>
                      {topOpts.map((opt, idx) => (
                        <View key={idx} style={[styles.cellVal, { backgroundColor: bgCell }, idx === 0 && styles.activeColCell]}>
                          <Text style={[styles.cellValText, { color: colors.text, fontWeight: idx === 0 ? '700' : '500' }]}>
                            {row.getVal(opt, idx)}
                          </Text>
                        </View>
                      ))}
                    </View>
                  );
                })
              : VAIO_SPEC_DATA.rows.map((row, index) => {
                  const isEven = index % 2 === 0;
                  const bgCell = isEven ? (isDarkMode ? '#1E293B' : '#F8FAFC') : (isDarkMode ? '#0F172A' : '#FFFFFF');

                  return (
                    <View key={row.key} style={styles.dataRow}>
                      <View style={[styles.cellVal, { backgroundColor: bgCell }, highlightedModel === 'VAIO-200-HP' && styles.activeColCell]}>
                        <Text style={[styles.cellValText, { color: colors.text }]}>{row.v200}</Text>
                      </View>
                      <View style={[styles.cellVal, { backgroundColor: bgCell }, highlightedModel === 'VAIO-300-HP' && styles.activeColCell]}>
                        <Text style={[styles.cellValText, { color: colors.text }]}>{row.v300}</Text>
                      </View>
                      <View style={[styles.cellVal, { backgroundColor: bgCell }, highlightedModel === 'VAIO-450-HP' && styles.activeColCell]}>
                        <Text style={[styles.cellValText, { color: colors.text }]}>{row.v450}</Text>
                      </View>
                    </View>
                  );
                })}
          </View>
        </ScrollView>
      </View>

      {/* Product Images & Warranty Badges Row */}
      <View style={styles.bottomSection}>
        {/* 3 Model Image Previews */}
        <View style={styles.imageGrid}>
          <View style={styles.imageCol}>
            <Image source={VAIO_200_IMG} style={styles.modelImg} resizeMode="contain" />
            <Text style={[styles.imgModelLabel, { color: colors.text }]}>VAIO-200-HP (200L)</Text>
          </View>
          <View style={styles.imageCol}>
            <Image source={VAIO_300_IMG} style={styles.modelImg} resizeMode="contain" />
            <Text style={[styles.imgModelLabel, { color: colors.text }]}>VAIO-300-HP (300L)</Text>
          </View>
          <View style={styles.imageCol}>
            <Image source={VAIO_450_IMG} style={styles.modelImg} resizeMode="contain" />
            <Text style={[styles.imgModelLabel, { color: colors.text }]}>VAIO-450-HP (420L)</Text>
          </View>
        </View>

        {/* 3 Warranty Badges */}
        <View style={styles.warrantyRow}>
          <View style={styles.warrantyBadgeCard}>
            <View style={styles.warrantyNumWrap}>
              <Text style={styles.warrantyNum}>2</Text>
              <View style={styles.warrantyTextSub}>
                <Text style={styles.warrantyYearWord}>YEARS</Text>
                <Text style={styles.warrantyWarrWord}>WARRANTY</Text>
              </View>
            </View>
            <Text style={styles.warrantyLabel}>For complete heat pump*</Text>
          </View>

          <View style={styles.warrantyBadgeCard}>
            <View style={styles.warrantyNumWrap}>
              <Text style={styles.warrantyNum}>3</Text>
              <View style={styles.warrantyTextSub}>
                <Text style={styles.warrantyYearWord}>YEARS</Text>
                <Text style={styles.warrantyWarrWord}>WARRANTY</Text>
              </View>
            </View>
            <Text style={styles.warrantyLabel}>For Hot water Tank*</Text>
          </View>

          <View style={styles.warrantyBadgeCard}>
            <View style={styles.warrantyNumWrap}>
              <Text style={styles.warrantyNum}>3</Text>
              <View style={styles.warrantyTextSub}>
                <Text style={styles.warrantyYearWord}>YEARS</Text>
                <Text style={styles.warrantyWarrWord}>WARRANTY</Text>
              </View>
            </View>
            <Text style={styles.warrantyLabel}>For Compressor*</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 16,
  },
  titleRow: {
    marginBottom: 12,
  },
  titleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  titleBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#0284C7',
    letterSpacing: 1,
  },
  mainHeading: {
    fontSize: 17,
    fontWeight: '800',
  },
  matrixTableBox: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1.5,
    overflow: 'hidden',
    marginTop: 8,
  },
  fixedKeyColumn: {
    width: 175,
    borderRightWidth: 1,
    borderRightColor: '#0284C7',
    zIndex: 10,
  },
  headerRow: {
    flexDirection: 'row',
    height: 44,
  },
  cellKeyHeader: {
    height: 44,
    paddingHorizontal: 12,
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#0F3B55',
  },
  cellValHeader: {
    flex: 1,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 140,
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.15)',
  },
  activeColHeader: {
    backgroundColor: '#0284C7',
  },
  cellHeaderText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
  dataRow: {
    flexDirection: 'row',
    height: 42,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  cellKey: {
    height: 42,
    paddingHorizontal: 12,
    backgroundColor: '#0284C7',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.15)',
  },
  cellKeyText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 11.5,
  },
  cellVal: {
    flex: 1,
    minWidth: 140,
    height: 42,
    paddingHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#E2E8F0',
  },
  activeColCell: {
    backgroundColor: 'rgba(2, 132, 199, 0.12)',
  },
  cellValText: {
    fontSize: 11.5,
    fontWeight: '600',
    textAlign: 'center',
  },
  bottomSection: {
    marginTop: 18,
    gap: 16,
  },
  imageGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 12,
  },
  imageCol: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  modelImg: {
    width: '100%',
    height: 110,
  },
  imgModelLabel: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 6,
    textAlign: 'center',
  },
  warrantyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  warrantyBadgeCard: {
    flex: 1,
    backgroundColor: '#FFFBEB',
    borderColor: '#FCD34D',
    borderWidth: 1.5,
    borderRadius: 10,
    padding: 8,
    alignItems: 'center',
  },
  warrantyNumWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  warrantyNum: {
    fontSize: 22,
    fontWeight: '900',
    color: '#D97706',
  },
  warrantyTextSub: {},
  warrantyYearWord: {
    fontSize: 9,
    fontWeight: '900',
    color: '#B45309',
    lineHeight: 10,
  },
  warrantyWarrWord: {
    fontSize: 8,
    fontWeight: '800',
    color: '#B45309',
    lineHeight: 9,
  },
  warrantyLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#92400E',
    marginTop: 4,
    textAlign: 'center',
  },
});
