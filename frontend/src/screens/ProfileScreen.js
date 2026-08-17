import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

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

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getInitials = (name) => {
    if (!name) return 'SP';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of your VindSol customer portal?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => logout(),
        },
      ]
    );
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
      label: 'Register System',
      icon: 'plus-circle-outline',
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

  const registeredProducts = [
    {
      id: 'prod-1',
      name: 'Heat Pump Elite 18kW',
      model: 'ASHP-18KW • Inverter Monobloc',
      installedDate: 'Mar 2026',
      warrantyStatus: 'Warranty Active (thru 2031)',
      healthStatus: '100% Operational',
      icon: 'heat-pump-outline',
    },
    {
      id: 'prod-2',
      name: 'Solar Thermal Panel 300L',
      model: 'TD-Solar-300L • All-Weather',
      installedDate: 'Apr 2026',
      warrantyStatus: 'Warranty Active (thru 2036)',
      healthStatus: 'Active Solar Heating',
      icon: 'solar-power-variant-outline',
    },
  ];

  const resourcesGroup = [
    {
      id: 'downloads',
      title: 'Product Documentation',
      subtitle: '14 Spec sheets, manuals & schematics',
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
        if (ROUTE_MAP[item.id]) {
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

  const displayName = isLoggedIn && user?.name ? user.name : 'Sivaguru P';
  const displayEmail = isLoggedIn && user?.email ? user.email : 'sivaguru.p@vindsol.com';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Top Header */}
        <View style={[styles.header, { backgroundColor: colors.background }]}>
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
              <View>
                <Text style={styles.greetingText}>{getGreeting()},</Text>
                <Text style={styles.heroNameText}>{displayName}</Text>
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

            {/* Quick Stats Bar */}
            <View style={styles.statsBarContainer}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>3</Text>
                <Text style={styles.statLabel}>Projects</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>2</Text>
                <Text style={styles.statLabel}>Products</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>1</Text>
                <Text style={styles.statLabel}>Requests</Text>
              </View>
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
        {/* GROUP 1: CUSTOMER SERVICES (Top Money Features as Larger Cards) */}
        {/* ============================================================ */}
        <View style={styles.groupHeaderRow}>
          <Text style={[styles.groupTitle, { color: colors.textSecondary }]}>CUSTOMER SERVICES</Text>
        </View>

        <View style={styles.featuredCardsStack}>
          {/* Featured Card 1: After Sales Service with Progress Bar */}
          <TouchableOpacity
            style={[styles.featuredCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
            onPress={() => navigation.navigate('ServicesScreen')}
            activeOpacity={0.88}
          >
            <View style={styles.featuredCardHeader}>
              <View style={styles.featuredIconTitleRow}>
                <View style={[styles.featuredIconWrap, { backgroundColor: isDarkMode ? 'rgba(0,208,132,0.15)' : '#E6F4F0' }]}>
                  <MaterialCommunityIcons name="wrench-clock-outline" size={24} color={isDarkMode ? '#00D084' : '#00A86B'} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.featuredTitle, { color: colors.text }]}>After Sales Service</Text>
                  <Text style={[styles.featuredSub, { color: colors.textSecondary }]}>1 Active Request • Annual Inspection</Text>
                </View>
              </View>
              {renderBadge('● Active Request', 'green')}
            </View>

            {/* Progress Tracker Widget inside After Sales Card */}
            <View style={[styles.progressTrackerContainer, { backgroundColor: isDarkMode ? '#0E1713' : '#F4F8F6' }]}>
              <View style={styles.progressHeaderRow}>
                <Text style={[styles.progressTitle, { color: colors.text }]}>Service Progress</Text>
                <Text style={[styles.progressPercent, { color: isDarkMode ? '#00D084' : '#00A86B' }]}>75% Complete</Text>
              </View>

              {/* Progress Steps Track */}
              <View style={styles.stepTrackRow}>
                <View style={styles.stepItem}>
                  <View style={[styles.stepDot, styles.stepDotDone]}>
                    <MaterialCommunityIcons name="check" size={10} color="#FFFFFF" />
                  </View>
                  <Text style={[styles.stepText, { color: colors.text }]}>Submitted</Text>
                </View>

                <View style={[styles.stepLine, styles.stepLineDone]} />

                <View style={styles.stepItem}>
                  <View style={[styles.stepDot, styles.stepDotActive]}>
                    <View style={styles.stepDotInner} />
                  </View>
                  <Text style={[styles.stepText, { color: isDarkMode ? '#00D084' : '#00A86B', fontWeight: '700' }]}>Scheduled</Text>
                </View>

                <View style={styles.stepLine} />

                <View style={styles.stepItem}>
                  <View style={[styles.stepDot, styles.stepDotPending]} />
                  <Text style={[styles.stepText, { color: colors.textLight }]}>Completion</Text>
                </View>
              </View>

              <Text style={[styles.progressNoticeText, { color: colors.textSecondary }]}>
                📅 Appointment confirmed for <Text style={{ fontWeight: '700', color: colors.text }}>18 Aug 2026 (10:00 AM)</Text>
              </Text>
            </View>
          </TouchableOpacity>

          {/* Featured Card 2: My Orders & Warranties */}
          <TouchableOpacity
            style={[styles.featuredCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
            onPress={() => navigation.navigate('MyOrders')}
            activeOpacity={0.88}
          >
            <View style={styles.featuredCardHeader}>
              <View style={styles.featuredIconTitleRow}>
                <View style={[styles.featuredIconWrap, { backgroundColor: isDarkMode ? 'rgba(33,150,243,0.15)' : '#E3F2FD' }]}>
                  <MaterialCommunityIcons name="package-variant-closed" size={24} color={isDarkMode ? '#64B5F6' : '#1565C0'} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.featuredTitle, { color: colors.text }]}>My Orders & Warranties</Text>
                  <Text style={[styles.featuredSub, { color: colors.textSecondary }]}>2 Registered Systems • Full 10-Yr Warranty</Text>
                </View>
              </View>
              {renderBadge('2 Systems', 'blue')}
            </View>
          </TouchableOpacity>

          {/* Featured Card 3: Sizing Projects & Calculations */}
          <TouchableOpacity
            style={[styles.featuredCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
            onPress={() => navigation.navigate('MyCalculations')}
            activeOpacity={0.88}
          >
            <View style={styles.featuredCardHeader}>
              <View style={styles.featuredIconTitleRow}>
                <View style={[styles.featuredIconWrap, { backgroundColor: isDarkMode ? 'rgba(255,152,0,0.15)' : '#FFF3E0' }]}>
                  <MaterialCommunityIcons name="calculator-variant-outline" size={24} color={isDarkMode ? '#FFB74D' : '#E65100'} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.featuredTitle, { color: colors.text }]}>Sizing Projects</Text>
                  <Text style={[styles.featuredSub, { color: colors.textSecondary }]}>3 Saved Calculations • Heat Pump & Solar</Text>
                </View>
              </View>
              {renderBadge('3 Saved', 'blue')}
            </View>
          </TouchableOpacity>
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
          {registeredProducts.map((prod) => (
            <TouchableOpacity
              key={prod.id}
              style={[styles.productCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
              onPress={() => navigation.navigate('MyOrders')}
              activeOpacity={0.85}
            >
              <View style={styles.productCardHeader}>
                <View style={[styles.productIconWrap, { backgroundColor: colors.primarySurface }]}>
                  <MaterialCommunityIcons name={prod.icon} size={22} color={colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.productName, { color: colors.text }]}>{prod.name}</Text>
                  <Text style={[styles.productModel, { color: colors.textSecondary }]}>{prod.model}</Text>
                </View>
              </View>

              <View style={styles.productBadgesRow}>
                <View style={[styles.productBadgePill, { backgroundColor: isDarkMode ? 'rgba(0,208,132,0.12)' : '#E6F4F0' }]}>
                  <MaterialCommunityIcons name="shield-check" size={13} color={isDarkMode ? '#00D084' : '#00A86B'} />
                  <Text style={[styles.productBadgeText, { color: isDarkMode ? '#00D084' : '#00A86B' }]}>
                    {prod.warrantyStatus}
                  </Text>
                </View>
                <View style={[styles.productBadgePill, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.06)' : '#F4F7F5' }]}>
                  <View style={styles.greenStatusDot} />
                  <Text style={[styles.productBadgeText, { color: colors.text }]}>
                    {prod.healthStatus}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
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

        {/* Logout Button */}
        {isLoggedIn ? (
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.8}>
            <MaterialCommunityIcons name="logout" size={20} color="#EF5350" />
            <Text style={styles.logoutText}>Log Out of Account</Text>
          </TouchableOpacity>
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
});

export default ProfileScreen;
