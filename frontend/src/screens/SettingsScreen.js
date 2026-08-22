import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Modal,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrdersContext';
import { useReports } from '../context/ReportsContext';

export default function SettingsScreen({ route, navigation }) {
  const { isDarkMode, toggleDarkMode, colors } = useTheme();
  const { user, isLoggedIn, logout } = useAuth();
  const { orders } = useOrders();
  const { savedReports } = useReports();

  const [themeMode, setThemeMode] = useState(isDarkMode ? 'Dark' : 'Light');
  const [language, setLanguage] = useState('English');
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [serviceAlerts, setServiceAlerts] = useState(true);
  const [warrantyAlerts, setWarrantyAlerts] = useState(true);
  const [calcAlerts, setCalcAlerts] = useState(true);
  const [promoAlerts, setPromoAlerts] = useState(false);
  const [biometric, setBiometric] = useState(true);
  const [cacheCleared, setCacheCleared] = useState(false);

  const [tempUnit, setTempUnit] = useState('°C');
  const [volumeUnit, setVolumeUnit] = useState('Litres');

  // Custom Modal State
  const [modalConfig, setModalConfig] = useState({
    visible: false,
    title: '',
    message: '',
    icon: 'information-outline',
    iconColor: '#00D084',
    iconBg: 'rgba(0, 208, 132, 0.12)',
    isConfirm: false,
    confirmText: 'OK',
    confirmColor: colors.primary,
    onConfirm: null,
  });

  const showCustomModal = ({ title, message, icon, iconColor, iconBg, isConfirm, confirmText, confirmColor, onConfirm }) => {
    setModalConfig({
      visible: true,
      title,
      message,
      icon: icon || 'information-outline',
      iconColor: iconColor || colors.primary,
      iconBg: iconBg || 'rgba(0, 208, 132, 0.12)',
      isConfirm: !!isConfirm,
      confirmText: confirmText || 'OK',
      confirmColor: confirmColor || colors.primary,
      onConfirm: onConfirm || null,
    });
  };

  const closeModal = () => {
    setModalConfig((prev) => ({ ...prev, visible: false }));
  };

  const displayName = isLoggedIn && user?.name ? user.name : 'VindSol User';
  const displayEmail = isLoggedIn && user?.email ? user.email : 'user@vindsol.com';

  const getInitials = (n) => {
    if (!n) return 'VU';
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
    setCacheCleared(true);
    showCustomModal({
      title: 'Cache Cleared',
      message: '12 MB of temporary app cache has been cleared successfully.',
      icon: 'database-check-outline',
      iconColor: '#00D084',
      iconBg: 'rgba(0, 208, 132, 0.12)',
    });
  };

  const handleLogout = () => {
    showCustomModal({
      title: 'Log Out of VindSol',
      message: 'Are you sure you want to log out of your VindSol customer portal session?',
      icon: 'logout',
      iconColor: '#EF5350',
      iconBg: 'rgba(239, 83, 80, 0.12)',
      isConfirm: true,
      confirmText: 'Log Out',
      confirmColor: '#EF5350',
      onConfirm: async () => {
        closeModal();
        await logout();
        navigation.navigate('Login');
      },
    });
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
        {options.map((opt) => {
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
                {['Light', 'Dark', 'System'].map((mode) => {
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
            {orders && orders.length > 0 ? (
              orders.map((prod, idx) => (
                <TouchableOpacity
                  key={prod.id}
                  style={[
                    styles.row,
                    { borderBottomWidth: idx === orders.length - 1 ? 0 : 1, borderBottomColor: colors.borderLight },
                  ]}
                  onPress={() => navigation.navigate('MyOrders')}
                  activeOpacity={0.88}
                >
                  <View style={styles.linkLeft}>
                    <MaterialCommunityIcons name="air-conditioner" size={20} color={colors.primary} />
                    <View style={{ flex: 1, marginRight: 8 }}>
                      <Text style={[styles.rowLabel, { color: colors.text }]} numberOfLines={1}>
                        {prod.product || prod.name}
                      </Text>
                      <Text style={[styles.rowSub, { color: colors.textSecondary }]} numberOfLines={1}>
                        {prod.model || prod.capacity || 'VindSol Heat Pump Unit'}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.warrantyPill}>
                    <Text style={styles.warrantyPillText} numberOfLines={1}>✓ {prod.warranty || 'Active'}</Text>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <TouchableOpacity
                style={[styles.row, { borderBottomWidth: 0 }]}
                onPress={() => navigation.navigate('MyOrders')}
                activeOpacity={0.88}
              >
                <View style={styles.linkLeft}>
                  <MaterialCommunityIcons name="package-variant-closed" size={20} color={colors.textSecondary} />
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={[styles.rowLabel, { color: colors.text }]}>No Connected Equipment</Text>
                    <Text style={[styles.rowSub, { color: colors.textSecondary }]}>Register or place an order to see equipment</Text>
                  </View>
                </View>
                <Feather name="chevron-right" size={18} color={colors.textLight} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* SECTION 3: Reports & Storage Usage */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Reports & Storage Usage</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <TouchableOpacity
              style={[styles.row, { borderBottomColor: colors.borderLight }]}
              onPress={() => navigation.navigate('DownloadsScreen')}
              activeOpacity={0.88}
            >
              <View style={styles.linkLeft}>
                <MaterialCommunityIcons name="folder-download-outline" size={20} color={colors.primary} />
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={[styles.rowLabel, { color: colors.text }]}>Saved Reports & Documents</Text>
                  <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                    {savedReports.length > 0
                      ? `${savedReports.length} Saved Report${savedReports.length !== 1 ? 's' : ''}`
                      : 'No Saved Reports'}
                  </Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color={colors.textLight} />
            </TouchableOpacity>

            <View style={[styles.row, { borderBottomWidth: 0 }]}>
              <View style={styles.linkLeft}>
                <MaterialCommunityIcons name="database-outline" size={20} color={colors.textSecondary} />
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={[styles.rowLabel, { color: colors.text }]}>Storage Usage</Text>
                  <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                    Reports: {savedReports.length > 0 ? (savedReports.length * 1.2).toFixed(1) : '0'} MB • Cache: {cacheCleared ? '0 KB' : '12 MB'}
                  </Text>
                </View>
              </View>
              <TouchableOpacity style={styles.clearCacheBtn} onPress={handleClearCache} activeOpacity={0.8}>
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

            <TouchableOpacity
              style={[styles.row, { borderBottomColor: colors.borderLight }]}
              onPress={() =>
                showCustomModal({
                  title: 'Change Password',
                  message: `Password reset instructions sent to ${displayEmail}.`,
                  icon: 'lock-reset',
                  iconColor: colors.primary,
                })
              }
            >
              <View style={styles.linkLeft}>
                <MaterialCommunityIcons name="lock-reset" size={18} color={colors.textSecondary} />
                <Text style={[styles.rowLabel, { color: colors.text }]}>Change Password</Text>
              </View>
              <Feather name="chevron-right" size={18} color={colors.textLight} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, { borderBottomWidth: 0 }]}
              onPress={() =>
                showCustomModal({
                  title: 'Active Sessions',
                  message: '1. Mobile App (Current Device)\n2. Web Portal (Bengaluru Office)',
                  icon: 'devices',
                  iconColor: colors.primary,
                })
              }
            >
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
              <TouchableOpacity
                onPress={() =>
                  showCustomModal({
                    title: 'System Up to Date',
                    message: 'Your VindSol Energy App is running the latest version v1.4.2.',
                    icon: 'check-decagram-outline',
                    iconColor: '#00D084',
                  })
                }
              >
                <Text style={[styles.updateLinkText, { color: colors.primary }]}>Check Updates</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* SECTION 8: Account Session / Logout */}
        {isLoggedIn && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>ACCOUNT SESSION</Text>
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <TouchableOpacity
                style={[styles.row, { borderBottomWidth: 0 }]}
                onPress={handleLogout}
                activeOpacity={0.88}
              >
                <View style={styles.linkLeft}>
                  <MaterialCommunityIcons name="logout" size={20} color={colors.primary} />
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.rowLabel, { color: colors.text }]}>Log Out of Account</Text>
                    <Text style={[styles.rowSub, { color: colors.textSecondary }]}>Sign out of your VindSol session on this device</Text>
                  </View>
                </View>
                <Feather name="chevron-right" size={18} color={colors.textLight} />
              </TouchableOpacity>
            </View>
          </View>
        )}

        <Text style={[styles.footerText, { color: colors.textLight }]}>
          VindSol Energy Platform • Engineered for Sustainable Performance
        </Text>
      </ScrollView>

      {/* Custom VindSol Modal Dialog */}
      <Modal visible={modalConfig.visible} transparent animationType="fade">
        <View style={styles.customModalOverlay}>
          <View style={[styles.customModalCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <View style={[styles.customModalIconWrap, { backgroundColor: modalConfig.iconBg }]}>
              <MaterialCommunityIcons name={modalConfig.icon} size={26} color={modalConfig.iconColor} />
            </View>
            <Text style={[styles.customModalTitle, { color: colors.text }]}>{modalConfig.title}</Text>
            <Text style={[styles.customModalSub, { color: colors.textSecondary }]}>{modalConfig.message}</Text>

            <View style={styles.customModalActionsRow}>
              {modalConfig.isConfirm ? (
                <>
                  <TouchableOpacity
                    style={[styles.customCancelBtn, { borderColor: colors.borderLight }]}
                    onPress={closeModal}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.customCancelBtnText, { color: colors.text }]}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.customConfirmBtn, { backgroundColor: modalConfig.confirmColor }]}
                    onPress={() => {
                      if (modalConfig.onConfirm) modalConfig.onConfirm();
                      else closeModal();
                    }}
                    activeOpacity={0.88}
                  >
                    <Text style={styles.customConfirmBtnText}>{modalConfig.confirmText}</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <TouchableOpacity
                  style={[styles.customConfirmBtn, { backgroundColor: colors.primary }]}
                  onPress={closeModal}
                  activeOpacity={0.88}
                >
                  <Text style={styles.customConfirmBtnText}>Got it</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </Modal>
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
    marginRight: 8,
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
    alignSelf: 'center',
    flexShrink: 0,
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
    flexShrink: 0,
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

  footerText: {
    textAlign: 'center',
    fontSize: 11,
  },

  /* Custom VindSol Modal Styles */
  customModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  customModalCard: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 24,
    borderWidth: 1,
    padding: 22,
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  customModalIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  customModalTitle: {
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  customModalSub: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: 10,
  },
  customModalActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 10,
  },
  customCancelBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  customCancelBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  customConfirmBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 14,
  },
  customConfirmBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
  },
});
