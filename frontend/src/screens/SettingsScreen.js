import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  ScrollView, TouchableOpacity, Switch,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';

export default function SettingsScreen({ navigation }) {
  const { isDarkMode, toggleDarkMode, colors } = useTheme();

  const [orderAlerts, setOrderAlerts] = useState(true);
  const [calcAlerts,  setCalcAlerts]  = useState(true);
  const [promoAlerts, setPromoAlerts] = useState(false);
  const [biometric,   setBiometric]   = useState(false);
  const [tempUnit,    setTempUnit]    = useState('°C');
  const [volumeUnit,  setVolumeUnit]  = useState('Litres');

  const toggleRow = (label, value, setter) => (
    <View style={[styles.row, { borderBottomColor: colors.borderLight }]}>
      <Text style={[styles.rowLabel, { color: colors.text }]}>{label}</Text>
      <Switch
        value={value}
        onValueChange={setter}
        trackColor={{ false: '#E0E0E0', true: colors.primaryLight }}
        thumbColor={value ? colors.primary : '#BDBDBD'}
      />
    </View>
  );

  const unitToggle = (label, options, current, setter) => (
    <View style={[styles.row, { borderBottomColor: colors.borderLight }]}>
      <Text style={[styles.rowLabel, { color: colors.text }]}>{label}</Text>
      <View style={[styles.unitToggle, { borderColor: colors.borderLight }]}>
        {options.map(opt => (
          <TouchableOpacity
            key={opt}
            style={[styles.unitBtn, current === opt && { backgroundColor: colors.primary }]}
            onPress={() => setter(opt)}
          >
            <Text style={[styles.unitText, { color: colors.textSecondary }, current === opt && { color: '#fff' }]}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const SECTIONS = [
    {
      title: 'Appearance',
      rows: () => toggleRow('Dark Mode', isDarkMode, toggleDarkMode),
    },
    {
      title: 'Downloads & PDF Reports',
      rows: () => (
        <TouchableOpacity
          style={[styles.row, { borderBottomColor: colors.borderLight }]}
          onPress={() => navigation.navigate('DownloadsScreen')}
        >
          <View style={styles.linkLeft}>
            <MaterialCommunityIcons name="folder-download-outline" size={20} color={colors.primary} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>Saved Reports & Datasheets</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={18} color={colors.textSecondary} />
        </TouchableOpacity>
      ),
    },
    {
      title: 'Units & Preferences',
      rows: () => (
        <>
          {unitToggle('Temperature', ['°C', '°F'], tempUnit, setTempUnit)}
          {unitToggle('Volume', ['Litres', 'Gallons'], volumeUnit, setVolumeUnit)}
        </>
      ),
    },
    {
      title: 'Notifications',
      rows: () => (
        <>
          {toggleRow('Order Alerts', orderAlerts, setOrderAlerts)}
          {toggleRow('Calculation Insights', calcAlerts, setCalcAlerts)}
          {toggleRow('Promotions & Offers', promoAlerts, setPromoAlerts)}
        </>
      ),
    },
    {
      title: 'Security',
      rows: () => toggleRow('Biometric Login', biometric, setBiometric),
    },
  ];

  const LINKS = [
    { label: 'Privacy Policy',   icon: 'lock-outline' },
    { label: 'Terms of Service', icon: 'file-document-outline' },
    { label: 'App Version',      icon: 'information-outline', value: 'v1.0.0' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {SECTIONS.map(sec => (
          <View key={sec.title} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>{sec.title}</Text>
            <View style={[styles.card, { backgroundColor: colors.card }]}>
              {sec.rows()}
            </View>
          </View>
        ))}

        {/* Legal Links */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Legal</Text>
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            {LINKS.map((l, i) => (
              <View key={l.label} style={[styles.row, { borderBottomColor: colors.borderLight }, i === LINKS.length - 1 && { borderBottomWidth: 0 }]}>
                <View style={styles.linkLeft}>
                  <MaterialCommunityIcons name={l.icon} size={18} color={colors.textSecondary} />
                  <Text style={[styles.rowLabel, { color: colors.text }]}>{l.label}</Text>
                </View>
                {l.value
                  ? <Text style={[styles.valueText, { color: colors.textSecondary }]}>{l.value}</Text>
                  : <MaterialCommunityIcons name="chevron-right" size={18} color={colors.textLight} />
                }
              </View>
            ))}
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.85}>
          <MaterialCommunityIcons name="logout" size={20} color="#fff" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={[styles.footer, { color: colors.textLight }]}>VindSol · Built with ❤ for sustainable energy</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1 },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1 },
  back:         { padding: 4 },
  headerTitle:  { fontSize: SIZES.lg, ...FONTS.bold },
  body:         { padding: 16, paddingBottom: 120 },

  section:      { marginBottom: 18 },
  sectionTitle: { fontSize: SIZES.xs, ...FONTS.bold, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 },
  card:         { borderRadius: 16, overflow: 'hidden', ...SHADOWS.small },
  row:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1 },
  rowLabel:     { fontSize: SIZES.base, ...FONTS.medium },

  unitToggle:   { flexDirection: 'row', borderRadius: 20, overflow: 'hidden', borderWidth: 1 },
  unitBtn:      { paddingHorizontal: 12, paddingVertical: 5 },
  unitText:     { fontSize: SIZES.sm, ...FONTS.medium },

  linkLeft:     { flexDirection: 'row', alignItems: 'center', gap: 10 },
  valueText:    { fontSize: SIZES.sm },

  logoutBtn:    { backgroundColor: '#D32F2F', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 15, borderRadius: 16, gap: 8, marginBottom: 16 },
  logoutText:   { fontSize: SIZES.base, ...FONTS.bold, color: '#fff' },
  footer:       { textAlign: 'center', fontSize: SIZES.xs },
});
