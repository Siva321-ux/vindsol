import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { VINDSOL_BRAND_LOGO } from '../data/mockData';

const STATS = [
  { value: '12,000+', label: 'Installations Worldwide', icon: 'lightning-bolt' },
  { value: '3,500+',  label: 'Enterprise & Residential Clients', icon: 'account-group' },
  { value: '18 Yrs',  label: 'HVAC Engineering Expertise', icon: 'calendar-star' },
  { value: '28+',     label: 'Countries Distributed', icon: 'earth' },
];

const INDUSTRIES = [
  { name: 'Hospitality & Hotels', sub: 'Centralised hot water systems', icon: 'office-building-outline', color: '#1565C0', bg: '#E3F2FD' },
  { name: 'Healthcare & Hospitals', sub: 'Sterile temperature control', icon: 'hospital-building', color: '#00A86B', bg: '#E6F4F0' },
  { name: 'Manufacturing & Plants', sub: 'High-temperature process water', icon: 'factory', color: '#E65100', bg: '#FFF3E0' },
  { name: 'Residential Communities', sub: 'Efficient space & water heating', icon: 'home-group', color: '#6A1B9A', bg: '#F3E5F5' },
];

const TECH_STACK = [
  { title: 'Inverter Monobloc Control', desc: 'Dynamic load matching for maximum COP seasonal efficiency.', icon: 'tune' },
  { title: 'R32 Eco Refrigerant', desc: 'Low GWP refrigerant with +8% higher heat transfer performance.', icon: 'leaf' },
  { title: 'Smart Telemetry & Cloud', desc: '24/7 Remote monitoring, diagnostics, and predictive alerts.', icon: 'cloud-sync' },
  { title: 'Thermodynamic Solar Tech', desc: 'All-weather 24/7 solar thermal ambient heat absorption.', icon: 'solar-power' },
];

const CERTS = [
  { name: 'ISO 9001:2015', sub: 'Quality Management Certified', icon: 'certificate', color: '#1565C0', bg: '#E3F2FD' },
  { name: 'BEE 5-Star Rated', sub: 'Bureau of Energy Efficiency Rating', icon: 'star', color: '#E65100', bg: '#FFF3E0' },
  { name: 'CE Certified', sub: 'European Health & Safety Compliance', icon: 'check-decagram', color: '#00A86B', bg: '#E6F4F0' },
  { name: 'MNRE Approved', sub: 'Ministry of New & Renewable Energy', icon: 'solar-power', color: '#6A1B9A', bg: '#F3E5F5' },
];

const TIMELINE = [
  { year: '2008', title: 'Company Founded', desc: 'Established with focus on eco-friendly heat pump innovation.' },
  { year: '2014', title: 'Commercial Expansion', desc: 'Launched multi-module cascade systems for hotels & factories.' },
  { year: '2018', title: 'Thermodynamic Solar', desc: 'Pioneered 24/7 all-weather solar-assisted heat pumps.' },
  { year: '2024', title: 'Global Distribution', desc: 'Expanded direct distribution across 28+ countries worldwide.' },
  { year: '2026', title: '12,000+ Installations', desc: 'Reached milestone of 12,000+ active energy installations.' },
];

const MISSION = [
  { icon: 'leaf', title: 'Sustainable Energy', desc: 'Every system is engineered to minimize carbon emissions and maximize COP efficiency.', color: '#00A86B' },
  { icon: 'cog-outline', title: 'Precision Engineering', desc: 'Designed for harsh industrial environments with industrial-grade heat exchangers.', color: '#1565C0' },
  { icon: 'handshake-outline', title: 'Customer Partnership', desc: 'End-to-end lifecycle support from sizing calculation to installation and after-sales service.', color: '#E65100' },
];

export default function AboutVindSolScreen({ navigation }) {
  const { colors, isDarkMode } = useTheme();

  const handleWebsitePress = () => {
    Alert.alert('Corporate Website', 'Redirecting to VindSol corporate portal at www.vindsol.com');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTextWrap}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>About VindSol</Text>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>High-Tech Heat Pump & Solar Energy Platform</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* High-Tech Hero Section */}
        <View style={styles.heroCard}>
          <Image
            source={VINDSOL_BRAND_LOGO}
            style={{ width: 210, height: 48, marginBottom: 12, tintColor: '#FFFFFF' }}
            resizeMode="contain"
          />
          <Text style={styles.brandTagline}>Engineering Sustainable Heating Solutions</Text>
          <Text style={styles.brandDesc}>
            VindSol is India's leading manufacturer of high-efficiency heat pumps and thermodynamic solar platforms — engineered for industrial reliability, zero-carbon heating, and maximum seasonal COP efficiency.
          </Text>

          {/* Key Metric Highlight embedded inside Hero */}
          <View style={styles.heroMetricPill}>
            <MaterialCommunityIcons name="earth" size={16} color="#00D084" />
            <Text style={styles.heroMetricText}>12,000+ Global Installations Across 28 Countries</Text>
          </View>
        </View>

        {/* Key Statistics Grid */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>BY THE NUMBERS</Text>
        <View style={styles.statsGrid}>
          {STATS.map(s => (
            <View key={s.label} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <View style={[styles.statIconWrap, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name={s.icon} size={22} color={colors.primary} />
              </View>
              <Text style={[styles.statValue, { color: colors.text }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Industries & Applications Served */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>INDUSTRIES & APPLICATIONS SERVED</Text>
        <View style={styles.industriesGrid}>
          {INDUSTRIES.map(ind => {
            const indBg = isDarkMode ? `${ind.color}15` : ind.bg;
            return (
              <View key={ind.name} style={[styles.indCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
                <View style={[styles.indIconWrap, { backgroundColor: indBg }]}>
                  <MaterialCommunityIcons name={ind.icon} size={22} color={ind.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.indName, { color: colors.text }]}>{ind.name}</Text>
                  <Text style={[styles.indSub, { color: colors.textSecondary }]}>{ind.sub}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Core Technology Stack */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>OUR TECHNOLOGY STACK</Text>
        <View style={[styles.techStackCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          {TECH_STACK.map((t, idx) => (
            <View
              key={t.title}
              style={[
                styles.techRow,
                { borderBottomColor: colors.borderLight },
                idx === TECH_STACK.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <View style={[styles.techIconWrap, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name={t.icon} size={20} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.techTitle, { color: colors.text }]}>{t.title}</Text>
                <Text style={[styles.techDesc, { color: colors.textSecondary }]}>{t.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Mission & Core Values */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>OUR MISSION</Text>
        <View style={styles.missionStack}>
          {MISSION.map(m => (
            <View key={m.title} style={[styles.missionCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderLeftColor: m.color }]}>
              <View style={[styles.missionIcon, { backgroundColor: `${m.color}15` }]}>
                <MaterialCommunityIcons name={m.icon} size={22} color={m.color} />
              </View>
              <View style={styles.missionText}>
                <Text style={[styles.missionTitle, { color: colors.text }]}>{m.title}</Text>
                <Text style={[styles.missionDesc, { color: colors.textSecondary }]}>{m.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Certifications with Subtitles */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>CERTIFICATIONS & COMPLIANCE</Text>
        <View style={styles.certsGrid}>
          {CERTS.map(c => {
            const certBg = isDarkMode ? `${c.color}15` : c.bg;
            return (
              <View key={c.name} style={[styles.certCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
                <View style={[styles.certIconWrap, { backgroundColor: certBg }]}>
                  <MaterialCommunityIcons name={c.icon} size={24} color={c.color} />
                </View>
                <Text style={[styles.certName, { color: colors.text }]}>{c.name}</Text>
                <Text style={[styles.certSub, { color: colors.textSecondary }]}>{c.sub}</Text>
              </View>
            );
          })}
        </View>

        {/* Company History Timeline */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>COMPANY MILESTONES</Text>
        <View style={[styles.timelineCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          {TIMELINE.map((t, idx) => (
            <View key={t.year} style={styles.timelineRow}>
              <View style={styles.timelineYearCol}>
                <View style={[styles.yearBadge, { backgroundColor: colors.primarySurface }]}>
                  <Text style={[styles.yearBadgeText, { color: colors.primary }]}>{t.year}</Text>
                </View>
                {idx < TIMELINE.length - 1 && <View style={[styles.timelineLine, { backgroundColor: colors.borderLight }]} />}
              </View>

              <View style={styles.timelineContent}>
                <Text style={[styles.timelineTitle, { color: colors.text }]}>{t.title}</Text>
                <Text style={[styles.timelineDesc, { color: colors.textSecondary }]}>{t.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Corporate Website Action */}
        <TouchableOpacity style={[styles.websiteBtn, { backgroundColor: colors.primary }]} onPress={handleWebsitePress} activeOpacity={0.88}>
          <MaterialCommunityIcons name="web" size={20} color="#FFFFFF" />
          <Text style={styles.websiteText}>Explore VindSol Corporate Website →</Text>
        </TouchableOpacity>

        <Text style={[styles.footerText, { color: colors.textLight }]}>
          VindSol Energy Platform • Registered Trademark of VindSol Industrial Systems Pvt Ltd
        </Text>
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
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerSub: {
    fontSize: 11,
    marginTop: 1,
  },

  body: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 10,
    marginTop: 8,
  },

  /* Hero Section */
  heroCard: {
    backgroundColor: '#062C21',
    borderRadius: 24,
    padding: 22,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#0E523E',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  brandTagline: {
    fontSize: 13,
    fontWeight: '700',
    color: '#97CFC0',
    marginBottom: 10,
  },
  brandDesc: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.85)',
    lineHeight: 19,
    textAlign: 'center',
    marginBottom: 16,
  },
  heroMetricPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 208, 132, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(0, 208, 132, 0.3)',
    gap: 6,
  },
  heroMetricText: {
    color: '#00D084',
    fontSize: 11,
    fontWeight: '700',
  },

  /* Stats Grid */
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  statIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 2,
  },

  /* Industries Grid */
  industriesGrid: {
    gap: 10,
    marginBottom: 20,
  },
  indCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    gap: 12,
    ...SHADOWS.small,
  },
  indIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indName: {
    fontSize: 14,
    fontWeight: '800',
  },
  indSub: {
    fontSize: 11,
    marginTop: 2,
  },

  /* Tech Stack Card */
  techStackCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
    gap: 14,
    ...SHADOWS.small,
  },
  techRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingBottom: 12,
    borderBottomWidth: 1,
    gap: 12,
  },
  techIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  techTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  techDesc: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },

  /* Mission */
  missionStack: {
    gap: 10,
    marginBottom: 20,
  },
  missionCard: {
    flexDirection: 'row',
    borderRadius: 18,
    borderWidth: 1,
    borderLeftWidth: 4,
    padding: 14,
    gap: 12,
    alignItems: 'flex-start',
    ...SHADOWS.small,
  },
  missionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  missionText: {
    flex: 1,
  },
  missionTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 3,
  },
  missionDesc: {
    fontSize: 12,
    lineHeight: 18,
  },

  /* Certifications */
  certsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  certCard: {
    flex: 1,
    minWidth: '45%',
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  certIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  certName: {
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },
  certSub: {
    fontSize: 10,
    textAlign: 'center',
    marginTop: 2,
  },

  /* Timeline */
  timelineCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
    ...SHADOWS.small,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  timelineYearCol: {
    alignItems: 'center',
    marginRight: 14,
    width: 50,
  },
  yearBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  yearBadgeText: {
    fontSize: 11,
    fontWeight: '800',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: 4,
  },
  timelineContent: {
    flex: 1,
    paddingTop: 2,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  timelineDesc: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },

  /* Website CTA */
  websiteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 18,
    gap: 8,
    marginBottom: 16,
    ...SHADOWS.small,
  },
  websiteText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 11,
  },
});
