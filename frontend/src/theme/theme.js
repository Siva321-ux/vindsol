/**
 * VindSol Design System
 * Brand colors, typography, spacing, and shared style constants
 */

export const COLORS = {
  primary: '#085F45',
  primaryDark: '#054431',
  primaryLight: '#E6F4F0',
  primarySurface: '#F0F8F5',
  accent: '#00A86B',
  accentMint: '#E6F4F0',
  heroCardBg: '#085F45',
  gold: '#FFB800',
  goldLight: '#FFF8E1',

  background: '#F4F7F5',
  surface: '#FFFFFF',
  surfaceVariant: '#EDF3F0',
  card: '#FFFFFF',

  text: '#0F1715',
  textSecondary: '#5A736B',
  textLight: '#8EA49C',
  textOnPrimary: '#FFFFFF',

  border: '#E3EBE7',
  borderLight: '#EDF3F0',
  divider: '#EDF3F0',

  white: '#FFFFFF',
  black: '#000000',
  error: '#D32F2F',
  success: '#00A86B',
  warning: '#FF9800',
  info: '#2196F3',

  // Badge colors
  badgeBestMatch: '#FFB800',
  badgeBestMatchBg: '#FFF8E1',
  badgePremium: '#085F45',
  badgePremiumBg: '#E6F4F0',
  badgeValue: '#085F45',
  badgeValueBg: '#E6F4F0',
  badgeEcoFriendly: '#085F45',

  // Tab bar
  tabActive: '#00A86B',
  tabInactive: '#7E988F',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  shadow: 'rgba(11, 35, 27, 0.06)',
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
  radiusSm: 12,
  radius: 20,
  radiusMd: 24,
  radiusLg: 28,
  radiusXl: 32,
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
