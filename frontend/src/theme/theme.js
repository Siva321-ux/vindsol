/**
 * VindSol Design System
 * Brand colors, typography, spacing, and shared style constants
 */

export const COLORS = {
  primary: '#0B7A3E',
  primaryDark: '#065A2D',
  primaryLight: '#E8F5E9',
  primarySurface: '#F0FAF4',
  accent: '#FF9800',
  gold: '#FFB800',
  goldLight: '#FFF8E1',

  background: '#FFFFFF',
  surface: '#F5F5F5',
  surfaceVariant: '#F0F0F0',
  card: '#FFFFFF',

  text: '#1A1A1A',
  textSecondary: '#666666',
  textLight: '#999999',
  textOnPrimary: '#FFFFFF',

  border: '#E0E0E0',
  borderLight: '#F0F0F0',
  divider: '#EEEEEE',

  white: '#FFFFFF',
  black: '#000000',
  error: '#D32F2F',
  success: '#4CAF50',
  warning: '#FF9800',
  info: '#2196F3',

  // Badge colors
  badgeBestMatch: '#FFB800',
  badgeBestMatchBg: '#FFF8E1',
  badgePremium: '#0B7A3E',
  badgePremiumBg: '#E8F5E9',
  badgeValue: '#0B7A3E',
  badgeValueBg: '#E8F5E9',
  badgeEcoFriendly: '#0B7A3E',

  // Tab bar
  tabActive: '#0B7A3E',
  tabInactive: '#999999',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  shadow: 'rgba(0, 0, 0, 0.08)',
};

export const FONTS = {
  regular: {
    fontWeight: '400',
  },
  medium: {
    fontWeight: '500',
  },
  semiBold: {
    fontWeight: '600',
  },
  bold: {
    fontWeight: '700',
  },
  extraBold: {
    fontWeight: '800',
  },
};

export const SIZES = {
  // Font sizes
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  display: 32,
  hero: 40,

  // Spacing
  spacing2: 2,
  spacing4: 4,
  spacing6: 6,
  spacing8: 8,
  spacing10: 10,
  spacing12: 12,
  spacing16: 16,
  spacing20: 20,
  spacing24: 24,
  spacing32: 32,
  spacing40: 40,
  spacing48: 48,

  // Border Radius
  radiusSm: 8,
  radius: 12,
  radiusMd: 16,
  radiusLg: 20,
  radiusXl: 24,
  radiusFull: 999,

  // Icon sizes
  iconSm: 16,
  icon: 20,
  iconMd: 24,
  iconLg: 28,
  iconXl: 32,

  // Component heights
  inputHeight: 52,
  buttonHeight: 52,
  chipHeight: 38,
  tabBarHeight: 60,
  headerHeight: 56,
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
};

const theme = {
  COLORS,
  FONTS,
  SIZES,
  SHADOWS,
};

export default theme;
