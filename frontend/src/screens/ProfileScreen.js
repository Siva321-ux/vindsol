import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTickets } from '../context/TicketsContext';
import { useReports } from '../context/ReportsContext';
import { useSaved } from '../context/SavedContext';
import { useOrders } from '../context/OrdersContext';

const ROUTE_MAP = {
  services:      'ServicesScreen',
  orders:        'MyOrders',
  calculations:  'MyCalculations',
  downloads:     'DownloadsScreen',
  notifications: 'Notifications',
  support:       'HelpSupport',
  about:         'AboutVindSol',
  settings:      'Settings',
};

const ProfileScreen = ({ navigation }) => {
  const { colors, isDarkMode } = useTheme();
  const { user, isLoggedIn, logout } = useAuth();
  const { tickets } = useTickets();
  const { savedReports } = useReports();
  const { savedItems } = useSaved();
  const { orders } = useOrders();
  const insets = useSafeAreaInsets();

  const requestsCount = tickets ? tickets.length : 0;
  const calculationsCount = savedReports ? savedReports.length : 0;
  const productsCount = (orders ? orders.length : 0) + (savedItems ? savedItems.length : 0);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getInitials = (name) => {
    if (!name) return 'VU';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  const handleLogout = () => {
    setLogoutModalVisible(true);
  };

  const confirmLogout = async () => {
    setLogoutModalVisible(false);
    await logout();
    navigation.navigate('Login');
  };

  const quickActions = [
    {
      id: 'book_service',
      label: 'Book Service',
      icon: 'wrench-outline',
      color: '#00A86B',
      route: 'ServiceBookingScreen',
    },
    {
      id: 'register_prod',
      label: 'My Orders',
      icon: 'package-variant-closed',
      color: '#085F45',
      route: 'MyOrders',
    },
    {
      id: 'warranty',
      label: 'Warranty Hub',
      icon: 'shield-check-outline',
      color: '#1565C0',
      route: 'MyOrders',
    },
    {
      id: 'sizing_tool',
      label: 'Sizing Tool',
      icon: 'calculator-variant-outline',
      color: '#E65100',
      route: 'MyCalculations',
    },
  ];


  const resourcesGroup = [
    {
      id: 'downloads',
      title: 'Product Documentation',
      subtitle: 'Catalogs, manuals & sizing reports',
      icon: 'file-pdf-box',
      badgeText: null,
    },
    {
      id: 'notifications',
      title: 'Notifications & Alerts',
      subtitle: '2 Maintenance alerts & reminders',
      icon: 'bell-outline',
      badgeText: '● 2 New',
      badgeColorType: 'orange',
    },
  ];

  const accountGroup = [
    {
      id: 'support',
      title: 'Priority Support',
      subtitle: '24/7 Technical assistance',
      icon: 'headset',
      badgeText: null,
    },
    {
      id: 'about',
      title: 'About Platform',
      subtitle: 'v1.4.2 • Certified Green Partner',
      icon: 'information-outline',
      badgeText: null,
    },
    {
      id: 'settings',
      title: 'Account Settings',
      subtitle: 'Security & display preferences',
      icon: 'cog-outline',
      badgeText: null,
    },
  ];

  const renderBadge = (text, type) => {
    if (!text) return null;
    let bg = isDarkMode ? 'rgba(33, 150, 243, 0.18)' : '#E3F2FD';
    let textColor = isDarkMode ? '#64B5F6' : '#1565C0';

    if (type === 'green') {
      bg = isDarkMode ? 'rgba(0, 208, 132, 0.18)' : '#E6F4F0';
      textColor = isDarkMode ? '#00D084' : '#00A86B';
    } else if (type === 'orange') {
      bg = isDarkMode ? 'rgba(255, 152, 0, 0.18)' : '#FFF3E0';
      textColor = isDarkMode ? '#FFB74D' : '#E65100';
    }

    return (
      <View style={[styles.badge, { backgroundColor: bg }]}>
        <Text style={[styles.badgeText, { color: textColor }]}>{text}</Text>
      </View>
    );
  };

  const renderRowItem = (item) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.menuRow,
        {
          backgroundColor: colors.card,
          borderBottomColor: isDarkMode ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)',
        },
      ]}
      onPress={() => {
        if (item.id === 'services') {
          navigation.navigate('ServicesTab');
        } else if (ROUTE_MAP[item.id]) {
          navigation.navigate(ROUTE_MAP[item.id]);
        }
      }}
      activeOpacity={0.7}
    >
      <View style={styles.menuRowLeft}>
        <View style={[styles.iconWrap, { backgroundColor: colors.primarySurface }]}>
          <MaterialCommunityIcons name={item.icon} size={20} color={colors.primary} />
        </View>
        <View style={styles.menuRowText}>
          <Text style={[styles.menuTitle, { color: colors.text }]}>{item.title}</Text>
          <Text style={[styles.menuSub, { color: colors.textSecondary }]}>{item.subtitle}</Text>
        </View>
      </View>
      <View style={styles.menuRowRight}>
        {renderBadge(item.badgeText, item.badgeColorType || 'blue')}
        <Feather name="chevron-right" size={18} color={colors.textLight} />
      </View>
    </TouchableOpacity>
  );

  const displayName = isLoggedIn && user?.name ? user.name : 'VindSol User';
  const displayEmail = isLoggedIn && user?.email ? user.email : 'user@vindsol.com';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Top Header */}
        <View style={[styles.header, { backgroundColor: colors.background, paddingTop: Math.max(insets.top + 8, 24) }]}>
          <View>
            <Text style={[styles.headerSub, { color: colors.textSecondary }]}>CUSTOMER PORTAL</Text>
            <Text style={[styles.headerTitle, { color: colors.text }]}>My Account</Text>
          </View>
          <TouchableOpacity
            style={[styles.headerIconBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('Settings')}
          >
            <MaterialCommunityIcons name="cog-outline" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Dark Hero Section Card */}
        <View style={styles.heroWrapper}>
          <View style={styles.heroCard}>
            <View style={styles.heroTopRow}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.greetingText}>{getGreeting()},</Text>
                <Text style={styles.heroNameText} numberOfLines={1}>{displayName}</Text>
              </View>
              <View style={styles.customerTypeBadge}>
                <MaterialCommunityIcons name="check-decagram" size={14} color="#00D084" />
                <Text style={styles.customerTypeBadgeText}>Residential Customer</Text>
              </View>
            </View>

            <View style={styles.profileMetaRow}>
              <View style={styles.avatarWrap}>
                <View style={styles.avatarGlassBorder}>
                  <Text style={styles.avatarInitials}>{getInitials(displayName)}</Text>
                </View>
              </View>

              <View style={styles.metaDetails}>
                <Text style={styles.userRoleTag}>Premium Energy Account</Text>
                <Text style={styles.userEmailText}>{displayEmail}</Text>

                <TouchableOpacity
                  style={styles.manageAccountBtn}
                  onPress={() => navigation.navigate('EditProfile', { user: user || { name: displayName, email: displayEmail } })}
                  activeOpacity={0.8}
                >
                  <MaterialCommunityIcons name="square-edit-outline" size={14} color="#FFFFFF" style={{ marginRight: 5 }} />
                  <Text style={styles.manageAccountBtnText}>Manage Account</Text>
                  <Feather name="chevron-right" size={14} color="#FFFFFF" style={{ marginLeft: 2 }} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Real Reactive Quick Stats Bar */}
            <View style={styles.statsBarContainer}>
              <TouchableOpacity
                style={styles.statBox}
                onPress={() => navigation.navigate('MyCalculations')}
                activeOpacity={0.7}
              >
                <Text style={styles.statNumber}>{calculationsCount}</Text>
                <Text style={styles.statLabel}>Calculations</Text>
              </TouchableOpacity>

              <View style={styles.statDivider} />

              <TouchableOpacity
                style={styles.statBox}
                onPress={() => navigation.navigate('MyOrders')}
                activeOpacity={0.7}
              >
                <Text style={styles.statNumber}>{productsCount}</Text>
                <Text style={styles.statLabel}>Products</Text>
              </TouchableOpacity>

              <View style={styles.statDivider} />

              <TouchableOpacity
                style={styles.statBox}
                onPress={() => navigation.navigate('MyServiceRequestsScreen')}
                activeOpacity={0.7}
              >
                <Text style={styles.statNumber}>{requestsCount}</Text>
                <Text style={styles.statLabel}>Requests</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Sticky Customer Status Card */}
        <View style={[styles.statusSummaryCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <Text style={[styles.statusSummaryTitle, { color: colors.text }]}>Customer Status Overview</Text>
          <View style={styles.statusChipRow}>
            <View style={styles.statusChip}>
              <MaterialCommunityIcons name="shield-check" size={15} color="#00A86B" />
              <Text style={[styles.statusChipText, { color: colors.text }]}>Warranty Active</Text>
            </View>
            <View style={styles.statusChip}>
              <MaterialCommunityIcons name="check-circle-outline" size={15} color="#00A86B" />
              <Text style={[styles.statusChipText, { color: colors.text }]}>Installation Verified</Text>
            </View>
            <View style={styles.statusChip}>
              <MaterialCommunityIcons name="calendar-clock-outline" size={15} color="#1565C0" />
              <Text style={[styles.statusChipText, { color: colors.text }]}>Service Scheduled</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={[
                styles.quickActionCard,
                { backgroundColor: colors.card, borderColor: colors.borderLight },
              ]}
              onPress={() => navigation.navigate(action.route)}
              activeOpacity={0.8}
            >
              <View style={[styles.quickActionIconWrap, { backgroundColor: `${action.color}15` }]}>
                <MaterialCommunityIcons name={action.icon} size={22} color={action.color} />
              </View>
              <Text style={[styles.quickActionLabel, { color: colors.text }]}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ============================================================ */}
        {/* GROUP 2: REGISTERED PRODUCTS */}
        {/* ============================================================ */}
        <View style={styles.groupHeaderRow}>
          <Text style={[styles.groupTitle, { color: colors.textSecondary }]}>REGISTERED PRODUCTS</Text>
          <TouchableOpacity onPress={() => navigation.navigate('MyOrders')}>
            <Text style={[styles.groupActionText, { color: colors.primary }]}>+ Register New</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.productsStack}>
          {orders && orders.length > 0 ? (
            orders.map((prod) => (
              <TouchableOpacity
                key={prod.id}
                style={[styles.productCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
                onPress={() => navigation.navigate('MyOrders')}
                activeOpacity={0.85}
              >
                <View style={styles.productCardHeader}>
                  <View style={[styles.productIconWrap, { backgroundColor: colors.primarySurface }]}>
                    <MaterialCommunityIcons name="air-conditioner" size={22} color={colors.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.productName, { color: colors.text }]}>{prod.product || prod.name || prod.model}</Text>
                    <Text style={[styles.productModel, { color: colors.textSecondary }]}>{prod.model || prod.capacity || 'VindSol Heat Pump Unit'}</Text>
                  </View>
                </View>

                <View style={styles.productBadgesRow}>
                  <View style={[styles.productBadgePill, { backgroundColor: isDarkMode ? 'rgba(0,208,132,0.12)' : '#E6F4F0' }]}>
                    <MaterialCommunityIcons name="shield-check" size={13} color={isDarkMode ? '#00D084' : '#00A86B'} />
                    <Text style={[styles.productBadgeText, { color: isDarkMode ? '#00D084' : '#00A86B' }]}>
                      {prod.warranty || 'Warranty Active (thru 2031)'}
                    </Text>
                  </View>
                  <View style={[styles.productBadgePill, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.06)' : '#F4F7F5' }]}>
                    <View style={styles.greenStatusDot} />
                    <Text style={[styles.productBadgeText, { color: colors.text }]}>
                      {prod.status || '100% Operational'}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={[styles.productCard, { backgroundColor: colors.card, borderColor: colors.borderLight, padding: 20, alignItems: 'center', justifyContent: 'center' }]}>
              <MaterialCommunityIcons name="package-variant-closed" size={36} color={colors.textSecondary} style={{ marginBottom: 8 }} />
              <Text style={[styles.productName, { color: colors.text, marginBottom: 4 }]}>No Registered Systems</Text>
              <Text style={[styles.productModel, { color: colors.textSecondary, textAlign: 'center', marginBottom: 12 }]}>
                Systems you order or register will appear here with warranty & status telemetry.
              </Text>
              <TouchableOpacity
                style={{ backgroundColor: colors.primary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 6 }}
                onPress={() => navigation.navigate('MyOrders')}
                activeOpacity={0.88}
              >
                <MaterialCommunityIcons name="plus-circle-outline" size={16} color="#FFFFFF" />
                <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '800' }}>Register / Order System</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* ============================================================ */}
        {/* GROUP 3: RESOURCES */}
        {/* ============================================================ */}
        <View style={styles.groupHeaderRow}>
          <Text style={[styles.groupTitle, { color: colors.textSecondary }]}>RESOURCES</Text>
        </View>

        <View style={[styles.groupContainerCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          {resourcesGroup.map(renderRowItem)}
        </View>

        {/* ============================================================ */}
        {/* GROUP 4: ACCOUNT */}
        {/* ============================================================ */}
        <View style={styles.groupHeaderRow}>
          <Text style={[styles.groupTitle, { color: colors.textSecondary }]}>ACCOUNT</Text>
        </View>

        <View style={[styles.groupContainerCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          {accountGroup.map(renderRowItem)}
        </View>

        {/* Logout Section */}
        {isLoggedIn ? (
          <View style={{ marginTop: 20 }}>
            <View style={styles.groupHeaderRow}>
              <Text style={[styles.groupTitle, { color: colors.textSecondary }]}>ACCOUNT SESSION</Text>
            </View>
            <View style={[styles.groupContainerCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <TouchableOpacity
                style={[styles.menuRow, { backgroundColor: colors.card, borderBottomWidth: 0 }]}
                onPress={handleLogout}
                activeOpacity={0.88}
              >
                <View style={styles.menuRowLeft}>
                  <View style={[styles.iconWrap, { backgroundColor: colors.primarySurface }]}>
                    <MaterialCommunityIcons name="logout" size={20} color={colors.primary} />
                  </View>
                  <View style={styles.menuRowText}>
                    <Text style={[styles.menuTitle, { color: colors.text }]}>Log Out of Account</Text>
                    <Text style={[styles.menuSub, { color: colors.textSecondary }]}>Sign out of your VindSol session on this device</Text>
                  </View>
                </View>
                <View style={styles.menuRowRight}>
                  <Feather name="chevron-right" size={18} color={colors.textLight} />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={[styles.guestCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <Text style={[styles.guestTitle, { color: colors.text }]}>Sign In for Full Access</Text>
            <Text style={[styles.guestSub, { color: colors.textSecondary }]}>
              Sign in to manage registered warranties, save sizing projects, and track active service requests.
            </Text>
            <View style={styles.authBtnRow}>
              <TouchableOpacity
                style={[styles.authBtn, styles.loginBtn, { backgroundColor: colors.primary }]}
                onPress={() => navigation.navigate('Login')}
              >
                <Text style={styles.loginBtnText}>Sign In</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.authBtn, styles.registerBtn, { borderColor: colors.primary }]}
                onPress={() => navigation.navigate('Register')}
              >
                <Text style={[styles.registerBtnText, { color: colors.primary }]}>Create Account</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Custom VindSol Log Out Confirmation Modal */}
      <Modal visible={logoutModalVisible} transparent animationType="fade">
        <View style={styles.customModalOverlay}>
          <View style={[styles.customModalCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <View style={[styles.customModalIconWrap, { backgroundColor: 'rgba(239, 83, 80, 0.12)' }]}>
              <MaterialCommunityIcons name="logout" size={26} color="#EF5350" />
            </View>
            <Text style={[styles.customModalTitle, { color: colors.text }]}>Log Out of VindSol</Text>
            <Text style={[styles.customModalSub, { color: colors.textSecondary }]}>
              Are you sure you want to log out of your VindSol customer portal on this device?
            </Text>

            <View style={styles.customModalActionsRow}>
              <TouchableOpacity
                style={[styles.customCancelBtn, { borderColor: colors.borderLight }]}
                onPress={() => setLogoutModalVisible(false)}
                activeOpacity={0.8}
              >
                <Text style={[styles.customCancelBtnText, { color: colors.text }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.customConfirmBtn, { backgroundColor: '#EF5350' }]}
                onPress={confirmLogout}
                activeOpacity={0.88}
              >
                <Text style={styles.customConfirmBtnText}>Log Out</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerSub: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Hero Card */
  heroWrapper: {
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  heroCard: {
    backgroundColor: '#062C21',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#0E523E',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  greetingText: {
    color: '#97CFC0',
    fontSize: 13,
    fontWeight: '600',
  },
  heroNameText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 2,
  },
  customerTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 208, 132, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(0, 208, 132, 0.3)',
    gap: 4,
    flexShrink: 0,
  },
  customerTypeBadgeText: {
    color: '#00D084',
    fontSize: 11,
    fontWeight: '700',
  },
  profileMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarWrap: {
    marginRight: 16,
  },
  avatarGlassBorder: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#00D084',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  avatarInitials: {
    color: '#062C21',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 1,
  },
  metaDetails: {
    flex: 1,
  },
  userRoleTag: {
    color: '#00D084',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  userEmailText: {
    color: '#A3D9C9',
    fontSize: 13,
    marginBottom: 10,
  },
  manageAccountBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  manageAccountBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  statsBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  statLabel: {
    color: '#97CFC0',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },

  /* Customer Status Card */
  statusSummaryCard: {
    marginHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
    marginBottom: 16,
    ...SHADOWS.small,
  },
  statusSummaryTitle: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 10,
    letterSpacing: -0.2,
  },
  statusChipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 5,
  },
  statusChipText: {
    fontSize: 11,
    fontWeight: '700',
  },

  /* Quick Actions Grid */
  quickActionsGrid: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  quickActionCard: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderRadius: 18,
    borderWidth: 1,
    ...SHADOWS.small,
  },
  quickActionIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },

  /* Section Groups */
  groupHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 10,
    marginTop: 6,
  },
  groupTitle: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  groupActionText: {
    fontSize: 12,
    fontWeight: '700',
  },

  /* Featured Larger Cards Stack */
  featuredCardsStack: {
    paddingHorizontal: 16,
    marginBottom: 24,
    gap: 14,
  },
  featuredCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    ...SHADOWS.small,
  },
  featuredCardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  featuredIconTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  featuredIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  featuredSub: {
    fontSize: 12,
    marginTop: 2,
  },

  /* Progress Tracker Widget */
  progressTrackerContainer: {
    marginTop: 14,
    borderRadius: 16,
    padding: 14,
  },
  progressHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  progressPercent: {
    fontSize: 12,
    fontWeight: '800',
  },
  stepTrackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  stepItem: {
    alignItems: 'center',
  },
  stepDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  stepDotDone: {
    backgroundColor: '#00A86B',
  },
  stepDotActive: {
    backgroundColor: '#00A86B',
    borderWidth: 3,
    borderColor: 'rgba(0, 168, 107, 0.3)',
  },
  stepDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  stepDotPending: {
    backgroundColor: '#CCCCCC',
  },
  stepLine: {
    flex: 1,
    height: 3,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 6,
    marginBottom: 16,
  },
  stepLineDone: {
    backgroundColor: '#00A86B',
  },
  stepText: {
    fontSize: 10,
    fontWeight: '600',
  },
  progressNoticeText: {
    fontSize: 11,
    marginTop: 4,
  },

  /* Products Stack */
  productsStack: {
    paddingHorizontal: 16,
    marginBottom: 24,
    gap: 12,
  },
  productCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    ...SHADOWS.small,
  },
  productCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  productIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  productName: {
    fontSize: 15,
    fontWeight: '800',
  },
  productModel: {
    fontSize: 12,
    marginTop: 2,
  },
  productBadgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  productBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 5,
  },
  productBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  greenStatusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#00A86B',
  },

  /* Standard Group Card Container */
  groupContainerCard: {
    borderRadius: 22,
    marginHorizontal: 16,
    overflow: 'hidden',
    marginBottom: 24,
    borderWidth: 1,
    ...SHADOWS.small,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  menuRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuRowText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  menuSub: {
    fontSize: 11,
    marginTop: 2,
  },
  menuRowRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },

  /* Logout / Guest */
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    marginHorizontal: 16,
    marginBottom: 30,
    borderRadius: 16,
    backgroundColor: 'rgba(239, 83, 80, 0.08)',
  },
  logoutText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '700',
    color: '#EF5350',
  },
  guestCard: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
    marginHorizontal: 16,
    marginBottom: 30,
    borderRadius: 22,
    borderWidth: 1,
    ...SHADOWS.small,
  },
  guestTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  guestSub: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 18,
    lineHeight: 18,
  },
  authBtnRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  authBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  registerBtn: {
    borderWidth: 1.5,
  },
  registerBtnText: {
    fontSize: 14,
    fontWeight: '700',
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

export default ProfileScreen;
