import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const ROUTE_MAP = {
  orders:        'MyOrders',
  calculations:  'MyCalculations',
  saved:         'SavedTab',
  notifications: 'Notifications',
  support:       'HelpSupport',
  about:         'AboutVindSol',
  settings:      'Settings',
};

const ProfileScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { user, isLoggedIn, logout } = useAuth();

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm('Are you sure you want to log out of your VindSol account?');
      if (confirmed) logout();
    } else {
      Alert.alert(
        'Log Out',
        'Are you sure you want to log out of your VindSol account?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Log Out',
            style: 'destructive',
            onPress: () => logout(),
          },
        ]
      );
    }
  };

  const menuItems = [
    { id: 'orders', title: 'My Orders', icon: 'package-variant-closed', badge: null },
    { id: 'calculations', title: 'My Calculations', icon: 'calculator-variant-outline', badge: '3' },
    { id: 'saved', title: 'Saved Products', icon: 'bookmark-outline', badge: null },
    { id: 'notifications', title: 'Notifications', icon: 'bell-outline', badge: null },
    { id: 'support', title: 'Help & Support', icon: 'help-circle-outline', badge: null },
    { id: 'about', title: 'About VindSol', icon: 'information-outline', badge: null },
    { id: 'settings', title: 'Settings', icon: 'cog-outline', badge: null },
  ];

  const renderMenuItem = (item) => (
    <TouchableOpacity
      key={item.id}
      style={[styles.menuItem, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}
      onPress={() => {
        if (ROUTE_MAP[item.id]) {
          navigation.navigate(ROUTE_MAP[item.id]);
        }
      }}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemLeft}>
        <View style={[styles.iconContainer, { backgroundColor: colors.primarySurface }]}>
          <MaterialCommunityIcons name={item.icon} size={22} color={colors.primary} />
        </View>
        <Text style={[styles.menuItemTitle, { color: colors.text }]}>{item.title}</Text>
      </View>
      <View style={styles.menuItemRight}>
        {item.badge && (
          <View style={[styles.badge, { backgroundColor: colors.primary }]}>
            <Text style={styles.badgeText}>{item.badge}</Text>
          </View>
        )}
        <Feather name="chevron-right" size={20} color={colors.textLight} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.headerBg }]}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Profile</Text>
        </View>

        {/* Profile Card (Logged In vs Guest) */}
        {isLoggedIn && user ? (
          <View style={[styles.profileSection, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
            <View style={[styles.avatarContainer, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="account" size={48} color={colors.primary} />
            </View>
            <Text style={[styles.userName, { color: colors.text }]}>{user.name || 'VindSol User'}</Text>
            <Text style={[styles.userEmail, { color: colors.textSecondary }]}>{user.email || 'user@example.com'}</Text>
            {user.address ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4, paddingHorizontal: 12 }}>
                <MaterialCommunityIcons name="map-marker-outline" size={14} color={colors.primary} style={{ marginRight: 4 }} />
                <Text style={{ fontSize: SIZES.xs, color: colors.textSecondary, textAlign: 'center' }} numberOfLines={2}>
                  {user.address}
                </Text>
              </View>
            ) : null}
            <TouchableOpacity
              style={[styles.editButton, { borderColor: colors.primary }]}
              onPress={() => navigation.navigate('EditProfile', { user })}
              activeOpacity={0.8}
            >
              <Text style={[styles.editButtonText, { color: colors.primary }]}>Edit Profile & Address</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={[styles.guestCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
            <View style={[styles.guestIconWrap, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="account-circle-outline" size={48} color={colors.primary} />
            </View>
            <Text style={[styles.guestTitle, { color: colors.text }]}>Welcome to VindSol</Text>
            <Text style={[styles.guestSub, { color: colors.textSecondary }]}>
              Sign in or create an account to save calculation projects and track orders.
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

        {/* Menu Section */}
        <View style={[styles.menuSection, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
          {menuItems.map(renderMenuItem)}
        </View>

        {/* Logout Button (if logged in) */}
        {isLoggedIn && (
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.8}>
            <MaterialCommunityIcons name="logout" size={22} color="#EF5350" />
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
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
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 28,
    marginHorizontal: 16,
    borderRadius: 20,
    ...SHADOWS.small,
    marginBottom: 16,
  },
  avatarContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    marginBottom: 16,
  },
  editButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  editButtonText: {
    fontSize: 13,
    fontWeight: '700',
  },
  menuSection: {
    borderRadius: 20,
    marginHorizontal: 16,
    overflow: 'hidden',
    marginBottom: 24,
    ...SHADOWS.small,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuItemTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    marginRight: 10,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    marginBottom: 40,
  },
  logoutText: {
    marginLeft: 8,
    fontSize: 15,
    fontWeight: '700',
    color: '#EF5350',
  },
  guestCard: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
    marginHorizontal: 16,
    borderRadius: 20,
    ...SHADOWS.small,
    marginBottom: 16,
  },
  guestIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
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
