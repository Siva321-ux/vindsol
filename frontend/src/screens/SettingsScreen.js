import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function SettingsScreen({ navigation }) {
  const { isDarkMode, toggleDarkMode, colors } = useTheme();
  const { user, isLoggedIn, logout } = useAuth();

  const [themeMode, setThemeMode]   = useState(isDarkMode ? 'Dark' : 'Light');
  const [language, setLanguage]     = useState('English');
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [serviceAlerts, setServiceAlerts] = useState(true);
  const [warrantyAlerts, setWarrantyAlerts] = useState(true);
  const [calcAlerts, setCalcAlerts]  = useState(true);
  const [promoAlerts, setPromoAlerts] = useState(false);
  const [biometric, setBiometric]   = useState(true);

  const [tempUnit, setTempUnit]     = useState('°C');
  const [volumeUnit, setVolumeUnit] = useState('Litres');

  const displayName = isLoggedIn && user?.name ? user.name : 'Sivaguru P';
  const displayEmail = isLoggedIn && user?.email ? user.email : 'sivaguru.p@vindsol.com';

  const getInitials = (n) => {
    if (!n) return 'SP';
    const parts = n.trim().split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return n.slice(0, 2).toUpperCase();
  };

  const handleSelectTheme = (mode) => {
    setThemeMode(mode);
    if ((mode === 'Dark' && !isDarkMode) || (mode === 'Light' && isDarkMode)) {
      toggleDarkMode();
    }
  };

  const handleClearCache = () => {
    Alert.alert('Cache Cleared', '12 MB of temporary app cache has been cleared successfully.');
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of your account?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Log Out', style: 'destructive', onPress: () => logout() },
      ]
    );
  };

  const toggleRow = (label, value, setter, sub) => (
    <View style={[styles.row, { borderBottomColor: colors.borderLight }]}>
      <View style={{ flex: 1, marginRight: 10 }}>
        <Text style={[styles.rowLabel, { color: colors.text }]}>{label}</Text>
        {sub && <Text style={[styles.rowSub, { color: colors.textSecondary }]}>{sub}</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={setter}
        trackColor={{ false: isDarkMode ? '#333' : '#E0E0E0', true: 'rgba(0, 208, 132, 0.3)' }}
        thumbColor={value ? (isDarkMode ? '#00D084' : '#085F45') : '#BDBDBD'}
      />
    </View>
  );

  const unitSegmentedControl = (label, options, current, setter) => (
    <View style={[styles.rowColumn, { borderBottomColor: colors.borderLight }]}>
      <Text style={[styles.rowLabel, { color: colors.text, marginBottom: 8 }]}>{label}</Text>
      <View style={[styles.segmentedBg, { backgroundColor: isDarkMode ? '#121C17' : '#F4F7F5', borderColor: colors.borderLight }]}>
        {options.map(opt => {
          const isSelected = current === opt;
          return (
            <TouchableOpacity
              key={opt}
              style={[
                styles.segmentBtn,
                isSelected && { backgroundColor: colors.primary },
              ]}
              onPress={() => setter(opt)}
            >
              <Text style={[styles.segmentText, { color: isSelected ? '#FFFFFF' : colors.textSecondary, fontWeight: isSelected ? '700' : '600' }]}>
                {opt}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTextWrap}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>Enterprise energy platform preferences</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Account Summary Header Card */}
        <TouchableOpacity
          style={[styles.accountSummaryCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
          onPress={() => navigation.navigate('EditProfile', { user })}
          activeOpacity={0.88}
        >
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarInitials}>{getInitials(displayName)}</Text>
          </View>
          <View style={styles.accountTextWrap}>
            <View style={styles.accountTitleRow}>
              <Text style={[styles.accountName, { color: colors.text }]}>{displayName}</Text>
              <View style={styles.accountVerifiedPill}>
                <MaterialCommunityIcons name="check-decagram" size={13} color="#00D084" />
                <Text style={styles.accountVerifiedText}>Verified</Text>
              </View>
            </View>
            <Text style={[styles.accountSubText, { color: colors.textSecondary }]}>
              Residential Customer • VS-2026-1048
            </Text>
          </View>
          <Feather name="chevron-right" size={18} color={colors.textLight} />
        </TouchableOpacity>

        {/* SECTION 1: Appearance & Display */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Appearance & Language</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            {/* Theme Segmented Control */}
            <View style={[styles.rowColumn, { borderBottomColor: colors.borderLight }]}>
              <Text style={[styles.rowLabel, { color: colors.text, marginBottom: 8 }]}>Theme Mode</Text>
              <View style={[styles.segmentedBg, { backgroundColor: isDarkMode ? '#121C17' : '#F4F7F5', borderColor: colors.borderLight }]}>
                {['Light', 'Dark', 'System'].map(mode => {
                  const isSelected = themeMode === mode;
                  let icon = 'sun';
                  if (mode === 'Dark') icon = 'moon';
                  if (mode === 'System') icon = 'monitor';

                  return (
                    <TouchableOpacity
                      key={mode}
                      style={[styles.segmentBtn, isSelected && { backgroundColor: colors.primary }]}
                      onPress={() => handleSelectTheme(mode)}
                    >
                      <Feather name={icon} size={14} color={isSelected ? '#FFFFFF' : colors.textSecondary} style={{ marginRight: 5 }} />
                      <Text style={[styles.segmentText, { color: isSelected ? '#FFFFFF' : colors.textSecondary, fontWeight: isSelected ? '700' : '600' }]}>
                        {mode}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Language Selector */}
            <View style={[styles.row, { borderBottomWidth: 0 }]}>
              <View style={styles.linkLeft}>
                <MaterialCommunityIcons name="translate" size={18} color={colors.primary} />
                <Text style={[styles.rowLabel, { color: colors.text }]}>Display Language</Text>
              </View>
              <View style={styles.languagePill}>
                <Text style={[styles.languagePillText, { color: colors.primary }]}>{language}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* SECTION 2: Registered Connected Systems */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Registered Connected Equipment</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <TouchableOpacity style={[styles.row, { borderBottomColor: colors.borderLight }]} onPress={() => navigation.navigate('MyOrders')}>
              <View style={styles.linkLeft}>
                <MaterialCommunityIcons name="heat-pump-outline" size={20} color={colors.primary} />
                <View>
                  <Text style={[styles.rowLabel, { color: colors.text }]}>VindSol Pro 15kW Heat Pump</Text>
                  <Text style={[styles.rowSub, { color: colors.textSecondary }]}>ASHP-18KW • Inverter Monobloc</Text>
                </View>
              </View>
              <View style={styles.warrantyPill}>
                <Text style={styles.warrantyPillText}>✓ Warranty Active</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.row, { borderBottomWidth: 0 }]} onPress={() => navigation.navigate('MyOrders')}>
              <View style={styles.linkLeft}>
                <MaterialCommunityIcons name="solar-power-variant-outline" size={20} color={colors.primary} />
                <View>
                  <Text style={[styles.rowLabel, { color: colors.text }]}>Thermodynamic Solar Panel 300L</Text>
                  <Text style={[styles.rowSub, { color: colors.textSecondary }]}>TD-Solar-300L • All-Weather</Text>
                </View>
              </View>
              <View style={styles.warrantyPill}>
                <Text style={styles.warrantyPillText}>✓ Warranty Active</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* SECTION 3: Reports & Storage Usage */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Reports & Storage Usage</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <TouchableOpacity
              style={[styles.row, { borderBottomColor: colors.borderLight }]}
              onPress={() => navigation.navigate('DownloadsScreen')}
            >
              <View style={styles.linkLeft}>
                <MaterialCommunityIcons name="folder-download-outline" size={20} color={colors.primary} />
                <View>
                  <Text style={[styles.rowLabel, { color: colors.text }]}>Saved Reports & Documents</Text>
                  <Text style={[styles.rowSub, { color: colors.textSecondary }]}>12 Reports • 8 Datasheets • 4 Certificates</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color={colors.textLight} />
            </TouchableOpacity>

            <View style={[styles.row, { borderBottomWidth: 0 }]}>
              <View style={styles.linkLeft}>
                <MaterialCommunityIcons name="database-outline" size={20} color={colors.textSecondary} />
                <View>
                  <Text style={[styles.rowLabel, { color: colors.text }]}>Storage Usage</Text>
                  <Text style={[styles.rowSub, { color: colors.textSecondary }]}>Reports: 48 MB • Cache: 12 MB</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.clearCacheBtn} onPress={handleClearCache}>
                <Text style={styles.clearCacheText}>Clear Cache</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* SECTION 4: Units & Engineering Preferences */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Units & Engineering Preferences</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            {unitSegmentedControl('Temperature Unit', ['°C Celsius', '°F Fahrenheit'], tempUnit, setTempUnit)}
            {unitSegmentedControl('Volume Unit', ['Litres', 'Gallons'], volumeUnit, setVolumeUnit)}
          </View>
        </View>

        {/* SECTION 5: Notification Intelligence */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Notification Intelligence</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            {toggleRow('Order Updates', orderAlerts, setOrderAlerts, 'Real-time order dispatch and delivery tracking')}
            {toggleRow('Service Reminders', serviceAlerts, setServiceAlerts, 'Scheduled annual maintenance & inspection alerts')}
            {toggleRow('Warranty Alerts', warrantyAlerts, setWarrantyAlerts, 'Warranty registration & renewal notifications')}
            {toggleRow('Calculation Insights', calcAlerts, setCalcAlerts, 'Sizing recommendations & energy efficiency tips')}
            {toggleRow('Promotions & Offers', promoAlerts, setPromoAlerts, 'New heat pump models & eco partner offers')}
          </View>
        </View>

        {/* SECTION 6: Security & Privacy */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Security & Privacy</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            {toggleRow('Biometric Touch/Face ID', biometric, setBiometric, 'Require Face ID or fingerprint to open app')}

            <TouchableOpacity style={[styles.row, { borderBottomColor: colors.borderLight }]} onPress={() => Alert.alert('Change Password', 'Password reset instructions sent to your email.')}>
              <View style={styles.linkLeft}>
                <MaterialCommunityIcons name="lock-reset" size={18} color={colors.textSecondary} />
                <Text style={[styles.rowLabel, { color: colors.text }]}>Change Password</Text>
              </View>
              <Feather name="chevron-right" size={18} color={colors.textLight} />
            </TouchableOpacity>

            <TouchableOpacity style={[styles.row, { borderBottomWidth: 0 }]} onPress={() => Alert.alert('Active Sessions', 'Active Sessions:\n1. iPhone 15 Pro (Current)\n2. Chrome Windows (PEENYA Office)')}>
              <View style={styles.linkLeft}>
                <MaterialCommunityIcons name="devices" size={18} color={colors.textSecondary} />
                <View>
                  <Text style={[styles.rowLabel, { color: colors.text }]}>Active Sessions</Text>
                  <Text style={[styles.rowSub, { color: colors.textSecondary }]}>2 Active Devices</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color={colors.textLight} />
            </TouchableOpacity>
          </View>
        </View>

        {/* SECTION 7: Legal & App Version */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Legal & Platform Version</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <TouchableOpacity style={[styles.row, { borderBottomColor: colors.borderLight }]} onPress={() => navigation.navigate('AboutVindSol')}>
              <View style={styles.linkLeft}>
                <MaterialCommunityIcons name="information-outline" size={18} color={colors.textSecondary} />
                <Text style={[styles.rowLabel, { color: colors.text }]}>About VindSol Platform</Text>
              </View>
              <Feather name="chevron-right" size={18} color={colors.textLight} />
            </TouchableOpacity>

            <View style={[styles.row, { borderBottomWidth: 0 }]}>
              <View style={styles.linkLeft}>
                <MaterialCommunityIcons name="shield-outline" size={18} color={colors.textSecondary} />
                <View>
                  <Text style={[styles.rowLabel, { color: colors.text }]}>App Version</Text>
                  <Text style={[styles.rowSub, { color: colors.textSecondary }]}>v1.4.2 (Build 2026.08) • Updated 15 Aug 2026</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => Alert.alert('Check Updates', 'Your VindSol app is up to date (v1.4.2).')}>
                <Text style={[styles.updateLinkText, { color: colors.primary }]}>Check Updates</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Redesigned Outlined Logout Action Button */}
        {isLoggedIn && (
          <TouchableOpacity style={styles.outlinedLogoutBtn} onPress={handleLogout} activeOpacity={0.8}>
            <MaterialCommunityIcons name="logout" size={18} color="#EF5350" />
            <Text style={styles.outlinedLogoutText}>Log Out of Account</Text>
          </TouchableOpacity>
        )}

        <Text style={[styles.footerText, { color: colors.textLight }]}>
          VindSol Energy Platform • Engineered for Sustainable Performance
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

  /* Account Summary Header Card */
  accountSummaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 22,
    borderWidth: 1,
    padding: 14,
    marginBottom: 20,
    ...SHADOWS.small,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#00D084',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarInitials: {
    color: '#062C21',
    fontSize: 18,
    fontWeight: '900',
  },
  accountTextWrap: {
    flex: 1,
  },
  accountTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  accountName: {
    fontSize: 16,
    fontWeight: '800',
  },
  accountVerifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 208, 132, 0.12)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 3,
  },
  accountVerifiedText: {
    color: '#00A86B',
    fontSize: 10,
    fontWeight: '700',
  },
  accountSubText: {
    fontSize: 12,
    marginTop: 2,
  },

  /* Sections */
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 8,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  rowColumn: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  rowLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  rowSub: {
    fontSize: 11,
    marginTop: 2,
  },

  /* Segmented Controls */
  segmentedBg: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    padding: 3,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 13,
  },
  segmentText: {
    fontSize: 12,
  },

  linkLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  languagePill: {
    backgroundColor: 'rgba(8, 95, 69, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  languagePillText: {
    fontSize: 12,
    fontWeight: '700',
  },

  warrantyPill: {
    backgroundColor: 'rgba(0, 208, 132, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  warrantyPillText: {
    color: '#00A86B',
    fontSize: 10,
    fontWeight: '700',
  },

  clearCacheBtn: {
    backgroundColor: 'rgba(0,0,0,0.05)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  clearCacheText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D32F2F',
  },

  updateLinkText: {
    fontSize: 11,
    fontWeight: '700',
  },

  /* Outlined Logout */
  outlinedLogoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(239, 83, 80, 0.3)',
    backgroundColor: 'rgba(239, 83, 80, 0.06)',
    gap: 8,
    marginBottom: 20,
  },
  outlinedLogoutText: {
    color: '#EF5350',
    fontSize: 14,
    fontWeight: '700',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 11,
  },
});
