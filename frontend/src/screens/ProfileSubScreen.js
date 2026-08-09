/**
 * Generic placeholder screen used for profile sub-pages.
 * Each screen gets a title, icon, and color so they look distinct.
 */
import React from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';

const PAGES = {
  MyOrders: {
    title: 'My Orders',
    icon: 'package-variant-closed',
    color: '#4CAF50',
    bg: '#E8F5E9',
    description: 'Track and manage your heat pump orders.',
  },
  MyCalculations: {
    title: 'My Calculations',
    icon: 'calculator-variant',
    color: '#2196F3',
    bg: '#E3F2FD',
    description: 'View your saved heat pump sizing calculations.',
  },
  Notifications: {
    title: 'Notifications',
    icon: 'bell',
    color: '#FF9800',
    bg: '#FFF3E0',
    description: 'Stay updated with product and order alerts.',
  },
  HelpSupport: {
    title: 'Help & Support',
    icon: 'help-circle',
    color: '#9C27B0',
    bg: '#F3E5F5',
    description: 'Find answers or contact our support team.',
  },
  AboutVindSol: {
    title: 'About VindSol',
    icon: 'information',
    color: '#0B7A3E',
    bg: '#E8F5E9',
    description: 'Learn about VindSol and our heat pump solutions.',
  },
  Settings: {
    title: 'Settings',
    icon: 'cog',
    color: '#607D8B',
    bg: '#ECEFF1',
    description: 'Manage your account preferences and settings.',
  },
};

const ProfileSubScreen = ({ route, navigation }) => {
  const page = PAGES[route.name] ?? {
    title: route.name,
    icon: 'file-outline',
    color: COLORS.primary,
    bg: COLORS.primarySurface,
    description: 'Coming soon.',
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{page.title}</Text>
      </View>

      {/* Body */}
      <View style={styles.body}>
        <View style={[styles.iconCircle, { backgroundColor: page.bg }]}>
          <MaterialCommunityIcons name={page.icon} size={52} color={page.color} />
        </View>
        <Text style={styles.title}>{page.title}</Text>
        <Text style={styles.desc}>{page.description}</Text>

        <View style={styles.card}>
          <MaterialCommunityIcons name="clock-outline" size={20} color={COLORS.textSecondary} />
          <Text style={styles.cardText}>This section is coming soon.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.spacing16,
    paddingVertical: SIZES.spacing16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    backgroundColor: COLORS.white,
  },
  back: { marginRight: SIZES.spacing16 },
  headerTitle: { fontSize: SIZES.lg, ...FONTS.semiBold, color: COLORS.text },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SIZES.spacing32,
  },
  iconCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SIZES.spacing24,
  },
  title: {
    fontSize: SIZES.xxl,
    ...FONTS.bold,
    color: COLORS.text,
    marginBottom: SIZES.spacing8,
    textAlign: 'center',
  },
  desc: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SIZES.spacing32,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SIZES.spacing16,
    borderRadius: SIZES.radiusMd,
    ...SHADOWS.small,
    gap: SIZES.spacing12,
  },
  cardText: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
    ...FONTS.medium,
  },
});

export default ProfileSubScreen;
