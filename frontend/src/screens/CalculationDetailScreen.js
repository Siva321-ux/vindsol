import React from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  ScrollView, TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';

const SECTION_DATA = [
  { key: 'inputs',  label: 'Inputs',  icon: 'tray-arrow-down',  color: '#1565C0', bg: '#E3F2FD' },
  { key: 'process', label: 'Process', icon: 'cog',              color: '#6A1B9A', bg: '#F3E5F5' },
  { key: 'output',  label: 'Output',  icon: 'tray-arrow-up',    color: '#1B5E20', bg: '#E8F5E9' },
];

export default function CalculationDetailScreen({ route, navigation }) {
  const calc = route?.params?.calc || {
    id: 'CALC-001',
    project: 'Heat Pump Calculation Project',
    type: 'Residential',
    date: '07 Aug 2026',
    inputs: { lpd: 800, tempIn: 20, tempOut: 60, hours: 8 },
    capacity: 12.5,
    model: 'VindSol Pro 15kW',
    efficiency: 94,
  };

  const inputRows = [
    { label: 'Daily Requirement', value: `${calc.inputs.lpd} LPD` },
    { label: 'Inlet Temperature', value: `${calc.inputs.tempIn} °C` },
    { label: 'Required Temperature', value: `${calc.inputs.tempOut} °C` },
    { label: 'Heating Duration', value: `${calc.inputs.hours} hrs/day` },
  ];
  const processRows = [
    { label: 'ΔT (Temp Rise)', value: `${calc.inputs.tempOut - calc.inputs.tempIn} °C` },
    { label: 'Energy Required', value: `${((calc.inputs.lpd * 4.18 * (calc.inputs.tempOut - calc.inputs.tempIn)) / 3600).toFixed(1)} kWh/day` },
    { label: 'COP Assumed', value: '4.2' },
    { label: 'Electrical Input', value: `${(calc.capacity / 4.2).toFixed(1)} kW` },
  ];
  const outputRows = [
    { label: 'Required Capacity', value: `${calc.capacity} kW` },
    { label: 'Recommended Model', value: calc.model },
    { label: 'Efficiency Score', value: `${calc.efficiency}%` },
    { label: 'Est. Annual Saving', value: '₹48,000 vs. electric' },
  ];

  const sectionRows = { inputs: inputRows, process: processRows, output: outputRows };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{calc.project}</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Summary hero */}
        <View style={styles.hero}>
          <View style={styles.heroLeft}>
            <Text style={styles.heroCapacity}>{calc.capacity} kW</Text>
            <Text style={styles.heroLabel}>Required Capacity</Text>
          </View>
          <View style={styles.heroRight}>
            <View style={styles.effBadge}>
              <MaterialCommunityIcons name="leaf" size={14} color="#1B5E20" />
              <Text style={styles.effText}>{calc.efficiency}% efficiency</Text>
            </View>
            <Text style={styles.heroDate}>{calc.date}</Text>
          </View>
        </View>

        {/* Recommendation */}
        <View style={styles.recommendCard}>
          <MaterialCommunityIcons name="check-decagram" size={24} color={COLORS.primary} />
          <View style={styles.recommendInfo}>
            <Text style={styles.recommendLabel}>Recommended Model</Text>
            <Text style={styles.recommendModel}>{calc.model}</Text>
          </View>
          <TouchableOpacity style={styles.viewBtn}>
            <Text style={styles.viewBtnText}>View</Text>
          </TouchableOpacity>
        </View>

        {/* Sections: Inputs / Process / Output */}
        {SECTION_DATA.map(sec => (
          <View key={sec.key} style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, { backgroundColor: sec.bg }]}>
                <MaterialCommunityIcons name={sec.icon} size={18} color={sec.color} />
              </View>
              <Text style={styles.sectionTitle}>{sec.label}</Text>
            </View>
            {sectionRows[sec.key].map(row => (
              <View key={row.label} style={styles.row}>
                <Text style={styles.rowLabel}>{row.label}</Text>
                <Text style={styles.rowValue}>{row.value}</Text>
              </View>
            ))}
          </View>
        ))}

        {/* CTAs */}
        <View style={styles.ctaRow}>
          <TouchableOpacity style={styles.pdfBtn}>
            <MaterialCommunityIcons name="file-pdf-box" size={20} color={COLORS.primary} />
            <Text style={styles.pdfText}>Download PDF</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.editBtn}>
            <MaterialCommunityIcons name="pencil" size={20} color="#fff" />
            <Text style={styles.editText}>Edit & Recalculate</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#F7F8FA' },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  back:        { padding: 4 },
  headerTitle: { fontSize: SIZES.md, ...FONTS.bold, color: COLORS.text, flex: 1, textAlign: 'center' },
  body:        { padding: 16, paddingBottom: 36 },

  hero:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: COLORS.primary, borderRadius: 18, padding: 20, marginBottom: 12 },
  heroLeft:    {},
  heroCapacity:{ fontSize: 36, ...FONTS.extraBold, color: '#fff' },
  heroLabel:   { fontSize: SIZES.sm, color: 'rgba(255,255,255,0.7)' },
  heroRight:   { alignItems: 'flex-end', gap: 8 },
  effBadge:    { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F5E9', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, gap: 4 },
  effText:     { fontSize: 12, ...FONTS.bold, color: '#1B5E20' },
  heroDate:    { fontSize: SIZES.xs, color: 'rgba(255,255,255,0.6)' },

  recommendCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 12, ...SHADOWS.card, gap: 12 },
  recommendInfo: { flex: 1 },
  recommendLabel:{ fontSize: SIZES.xs, color: COLORS.textSecondary },
  recommendModel:{ fontSize: SIZES.base, ...FONTS.bold, color: COLORS.text },
  viewBtn:       { backgroundColor: COLORS.primarySurface, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20 },
  viewBtnText:   { fontSize: SIZES.sm, ...FONTS.semiBold, color: COLORS.primary },

  section:      { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12, ...SHADOWS.small },
  sectionHeader:{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  sectionIcon:  { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { fontSize: SIZES.base, ...FONTS.bold, color: COLORS.text },
  row:          { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  rowLabel:     { fontSize: SIZES.sm, color: COLORS.textSecondary },
  rowValue:     { fontSize: SIZES.sm, ...FONTS.semiBold, color: COLORS.text, maxWidth: '50%', textAlign: 'right' },

  ctaRow:  { flexDirection: 'row', gap: 10 },
  pdfBtn:  { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 14, backgroundColor: COLORS.primarySurface, gap: 6 },
  pdfText: { fontSize: SIZES.sm, ...FONTS.semiBold, color: COLORS.primary },
  editBtn: { flex: 1.3, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 14, backgroundColor: COLORS.primary, gap: 6 },
  editText:{ fontSize: SIZES.sm, ...FONTS.semiBold, color: '#fff' },
});
