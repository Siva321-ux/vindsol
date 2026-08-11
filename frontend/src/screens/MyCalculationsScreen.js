import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, FlatList,
  TouchableOpacity, ScrollView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';

const FILTERS = ['All', 'Residential', 'Commercial', 'Industrial'];

const CALCULATIONS = [
  {
    id: 'CALC-001', project: 'Villa — Whitefield',
    type: 'Residential', date: '07 Aug 2026',
    inputs: { lpd: 800, tempIn: 20, tempOut: 60, hours: 8 },
    capacity: 12.5, model: 'VindSol Pro 15kW', efficiency: 94,
  },
  {
    id: 'CALC-002', project: 'Hotel — MG Road',
    type: 'Commercial', date: '04 Aug 2026',
    inputs: { lpd: 5000, tempIn: 18, tempOut: 65, hours: 6 },
    capacity: 68, model: 'VindSol Commercial 80kW', efficiency: 91,
  },
  {
    id: 'CALC-003', project: 'Factory — Peenya',
    type: 'Industrial', date: '01 Aug 2026',
    inputs: { lpd: 12000, tempIn: 15, tempOut: 70, hours: 10 },
    capacity: 140, model: 'VindSol Industrial 160kW', efficiency: 89,
  },
  {
    id: 'CALC-004', project: 'Apartment — Sarjapur',
    type: 'Residential', date: '28 Jul 2026',
    inputs: { lpd: 2400, tempIn: 22, tempOut: 60, hours: 8 },
    capacity: 35, model: 'VindSol Pro 40kW', efficiency: 93,
  },
];

const TYPE_COLOR = {
  Residential: { color: '#1B5E20', bg: '#E8F5E9' },
  Commercial:  { color: '#1565C0', bg: '#E3F2FD' },
  Industrial:  { color: '#6A1B9A', bg: '#F3E5F5' },
};

const CalcCard = ({ item, onPress }) => {
  const tc = TYPE_COLOR[item.type] || TYPE_COLOR.Commercial;
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(item)} activeOpacity={0.85}>
      <View style={styles.cardHeader}>
        <View style={styles.cardLeft}>
          <Text style={styles.projectName}>{item.project}</Text>
          <Text style={styles.calcId}>#{item.id} · {item.date}</Text>
        </View>
        <View style={[styles.typeBadge, { backgroundColor: tc.bg }]}>
          <Text style={[styles.typeText, { color: tc.color }]}>{item.type}</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Requirement</Text>
          <Text style={styles.statValue}>{item.inputs.lpd || 12000} LPD</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Temp Range</Text>
          <Text style={styles.statValue}>{item.inputs.tempIn || 12}°→{item.inputs.tempOut || 60}°C</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Capacity</Text>
          <Text style={styles.statValue}>{item.capacity} kW</Text>
        </View>
      </View>

      <View style={styles.cardFooter}>
        <View style={styles.modelWrap}>
          <MaterialCommunityIcons name="check-decagram" size={14} color={COLORS.primary} />
          <Text style={styles.modelText} numberOfLines={1}>{item.model}</Text>
        </View>
        <View style={styles.effWrap}>
          <Text style={styles.effText}>{item.efficiency}% eff.</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function MyCalculationsScreen({ navigation }) {
  const { token } = useAuth();
  const [calcList, setCalcList] = useState(CALCULATIONS);
  const [filter, setFilter]     = useState('All');

  useFocusEffect(
    React.useCallback(() => {
      let isMounted = true;
      const fetchHistory = async () => {
        if (!token) return;
        try {
          const res = await api.getCalculationHistory(token);
          if (isMounted && Array.isArray(res) && res.length > 0) {
            const mapped = res.map((c, i) => ({
              id: `CALC-${100 + i}`,
              project: `${c.calculatorType?.toUpperCase() || 'CALC'} Sizing`,
              type: (c.calculatorType === 'commercial' ? 'Commercial' : (c.calculatorType === 'domestic' ? 'Residential' : 'Industrial')),
              date: new Date(c.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
              inputs: c.inputs || { lpd: 12000, tempIn: 12, tempOut: 60, hours: 8 },
              capacity: c.result?.requiredCapacity || 58,
              model: c.recommendedProducts?.[0]?.name || 'VCHP Commercial Series',
              efficiency: 92,
            }));
            setCalcList([...mapped, ...CALCULATIONS]);
          }
        } catch (err) {
          console.warn('[MyCalculationsScreen] History fetch warning:', err.message);
        }
      };

      fetchHistory();
      return () => { isMounted = false; };
    }, [token])
  );

  const data = calcList.filter(c => filter === 'All' || c.type === filter);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Calculations</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}
        style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
        {FILTERS.map(f => (
          <TouchableOpacity key={f}
            style={[styles.chip, filter === f && styles.chipActive]}
            onPress={() => setFilter(f)}>
            <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={data}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <CalcCard item={item} onPress={c => navigation.navigate('CalculationDetail', { calc: c })} />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#F7F8FA' },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  back:         { padding: 4 },
  headerTitle:  { fontSize: SIZES.lg, ...FONTS.bold, color: COLORS.text },

  filterScroll:   { flexGrow: 0, marginTop: 12 },
  filterContent:  { paddingHorizontal: 16, paddingBottom: 12, gap: 8 },
  chip:           { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: COLORS.borderLight },
  chipActive:     { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText:       { fontSize: SIZES.sm, ...FONTS.medium, color: COLORS.textSecondary },
  chipTextActive: { color: '#fff' },

  list:         { paddingHorizontal: 16, paddingBottom: 24 },
  card:         { backgroundColor: '#fff', borderRadius: 18, marginBottom: 14, padding: 16, ...SHADOWS.card },
  cardHeader:   { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 },
  cardLeft:     { flex: 1, marginRight: 10 },
  projectName:  { fontSize: SIZES.base, ...FONTS.bold, color: COLORS.text, marginBottom: 3 },
  calcId:       { fontSize: SIZES.xs, color: COLORS.textSecondary },
  typeBadge:    { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  typeText:     { fontSize: 11, ...FONTS.semiBold },

  statsRow:     { flexDirection: 'row', backgroundColor: '#F7F8FA', borderRadius: 12, padding: 12, marginBottom: 12 },
  stat:         { flex: 1, alignItems: 'center' },
  statDivider:  { width: 1, backgroundColor: COLORS.borderLight },
  statLabel:    { fontSize: 10, color: COLORS.textSecondary, marginBottom: 4 },
  statValue:    { fontSize: SIZES.sm, ...FONTS.bold, color: COLORS.text },

  cardFooter:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  modelWrap:    { flexDirection: 'row', alignItems: 'center', gap: 5, flex: 1 },
  modelText:    { fontSize: SIZES.sm, ...FONTS.medium, color: COLORS.primary, flex: 1 },
  effWrap:      { backgroundColor: '#E8F5E9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  effText:      { fontSize: 11, ...FONTS.bold, color: '#1B5E20' },
});
