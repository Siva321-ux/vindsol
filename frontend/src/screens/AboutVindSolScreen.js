import React from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  ScrollView, TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';

const STATS = [
  { value: '12,000+', label: 'Installations',   icon: 'lightning-bolt' },
  { value: '3,500+',  label: 'Happy Clients',   icon: 'account-group' },
  { value: '18 Yrs',  label: 'Experience',      icon: 'calendar-star' },
  { value: '28+',     label: 'Countries',        icon: 'earth' },
];

const CERTS = [
  { name: 'ISO 9001:2015',   icon: 'certificate', color: '#1565C0', bg: '#E3F2FD' },
  { name: 'BEE Star Rated',  icon: 'star',         color: '#E65100', bg: '#FFF3E0' },
  { name: 'CE Certified',    icon: 'check-decagram', color: '#1B5E20', bg: '#E8F5E9' },
  { name: 'MNRE Approved',   icon: 'solar-power',  color: '#6A1B9A', bg: '#F3E5F5' },
];

const MISSION = [
  { icon: 'leaf',          title: 'Sustainable Energy',  desc: 'Every product is engineered to reduce carbon footprint and maximise solar-assisted efficiency.' },
  { icon: 'cog-outline',   title: 'Precision Engineering', desc: 'Designed for the harshest industrial conditions with aerospace-grade components.' },
  { icon: 'handshake',     title: 'Customer First',       desc: 'End-to-end support from sizing to installation to after-sales service.' },
];

export default function AboutVindSolScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About VindSol</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.logoWrap}>
            <MaterialCommunityIcons name="air-conditioner" size={44} color="#fff" />
          </View>
          <Text style={styles.brandName}>VINDSOL</Text>
          <Text style={styles.brandTagline}>Advanced Heat Pump Solutions</Text>
          <Text style={styles.brandDesc}>
            VindSol is India's leading manufacturer of high-efficiency heat pumps for domestic,
            commercial, and industrial applications — engineered for reliability, sustainability, and performance.
          </Text>
        </View>

        {/* Stats */}
        <Text style={styles.sectionLabel}>By the Numbers</Text>
        <View style={styles.statsGrid}>
          {STATS.map(s => (
            <View key={s.label} style={styles.statCard}>
              <MaterialCommunityIcons name={s.icon} size={22} color={COLORS.primary} />
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Mission */}
        <Text style={styles.sectionLabel}>Our Mission</Text>
        {MISSION.map(m => (
          <View key={m.title} style={styles.missionCard}>
            <View style={styles.missionIcon}>
              <MaterialCommunityIcons name={m.icon} size={22} color={COLORS.primary} />
            </View>
            <View style={styles.missionText}>
              <Text style={styles.missionTitle}>{m.title}</Text>
              <Text style={styles.missionDesc}>{m.desc}</Text>
            </View>
          </View>
        ))}

        {/* Certifications */}
        <Text style={styles.sectionLabel}>Certifications</Text>
        <View style={styles.certsGrid}>
          {CERTS.map(c => (
            <View key={c.name} style={[styles.certCard, { backgroundColor: c.bg }]}>
              <MaterialCommunityIcons name={c.icon} size={24} color={c.color} />
              <Text style={[styles.certName, { color: c.color }]}>{c.name}</Text>
            </View>
          ))}
        </View>

        {/* Website */}
        <TouchableOpacity style={styles.websiteBtn} activeOpacity={0.85}>
          <MaterialCommunityIcons name="web" size={20} color="#fff" />
          <Text style={styles.websiteText}>Visit www.vindsol.com</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#F7F8FA' },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  back:         { padding: 4 },
  headerTitle:  { fontSize: SIZES.lg, ...FONTS.bold, color: COLORS.text },
  body:         { padding: 16, paddingBottom: 36 },

  hero:         { backgroundColor: COLORS.primary, borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 20 },
  logoWrap:     { width: 80, height: 80, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  brandName:    { fontSize: 28, ...FONTS.extraBold, color: '#fff', letterSpacing: 4 },
  brandTagline: { fontSize: SIZES.sm, color: 'rgba(255,255,255,0.75)', marginBottom: 14, letterSpacing: 0.5 },
  brandDesc:    { fontSize: SIZES.sm, color: 'rgba(255,255,255,0.85)', lineHeight: 20, textAlign: 'center' },

  sectionLabel: { fontSize: SIZES.sm, ...FONTS.bold, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 },

  statsGrid:    { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  statCard:     { flex: 1, minWidth: '45%', backgroundColor: '#fff', borderRadius: 16, padding: 16, alignItems: 'center', gap: 4, ...SHADOWS.small },
  statValue:    { fontSize: SIZES.xxl, ...FONTS.extraBold, color: COLORS.text },
  statLabel:    { fontSize: SIZES.xs, color: COLORS.textSecondary },

  missionCard:  { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 10, ...SHADOWS.small, gap: 12, alignItems: 'flex-start' },
  missionIcon:  { width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.primarySurface, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  missionText:  { flex: 1 },
  missionTitle: { fontSize: SIZES.base, ...FONTS.bold, color: COLORS.text, marginBottom: 4 },
  missionDesc:  { fontSize: SIZES.sm, color: COLORS.textSecondary, lineHeight: 18 },

  certsGrid:    { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  certCard:     { flex: 1, minWidth: '44%', borderRadius: 14, padding: 14, alignItems: 'center', gap: 6 },
  certName:     { fontSize: SIZES.xs, ...FONTS.bold, textAlign: 'center' },

  websiteBtn:   { backgroundColor: COLORS.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 15, borderRadius: 16, gap: 8 },
  websiteText:  { fontSize: SIZES.base, ...FONTS.bold, color: '#fff' },
});
