import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../../theme/theme';
import { useTheme } from '../../context/ThemeContext';

/**
 * Badge Component (Dark Mode & Dynamic Theme Supported)
 * @param {Object} props
 * @param {string} props.label - Badge text
 * @param {'bestMatch' | 'premium' | 'value' | 'ecoFriendly'} props.variant - Badge style variant
 * @param {Object} [props.style] - Additional container styles
 */
const Badge = ({ label, variant, style }) => {
  const { colors, isDarkMode } = useTheme();
  if (!label) return null;

  const getVariantStyles = () => {
    switch (variant) {
      case 'bestMatch':
        return {
          container: {
            backgroundColor: isDarkMode ? '#064E3B' : theme.COLORS.badgeBestMatchBg,
            borderWidth: isDarkMode ? 1 : 0,
            borderColor: isDarkMode ? '#10B981' : 'transparent',
          },
          text: { color: isDarkMode ? '#A7F3D0' : theme.COLORS.badgeBestMatch },
          icon: 'star',
        };
      case 'premium':
        return {
          container: {
            backgroundColor: isDarkMode ? '#312E81' : theme.COLORS.badgePremiumBg,
            borderWidth: isDarkMode ? 1 : 0,
            borderColor: isDarkMode ? '#818CF8' : 'transparent',
          },
          text: { color: isDarkMode ? '#C7D2FE' : theme.COLORS.badgePremium },
          icon: 'shield-star',
        };
      case 'value':
        return {
          container: {
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.primary,
          },
          text: { color: colors.primary },
          icon: 'tag',
        };
      case 'ecoFriendly':
        return {
          container: {
            backgroundColor: colors.primarySurface,
            borderWidth: 1,
            borderColor: colors.primary,
          },
          text: { color: colors.primary },
          icon: 'leaf',
        };
      default:
        return {
          container: {
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.borderLight,
          },
          text: { color: colors.textSecondary },
          icon: null,
        };
    }
  };

  const { container, text, icon } = getVariantStyles();

  return (
    <View style={[styles.badge, container, style]}>
      {icon && (
        <MaterialCommunityIcons
          name={icon}
          size={theme.SIZES.iconSm}
          color={text.color}
          style={styles.icon}
        />
      )}
      <Text style={[styles.label, text]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.SIZES.spacing8,
    paddingVertical: theme.SIZES.spacing4,
    borderRadius: theme.SIZES.radiusSm,
    alignSelf: 'flex-start',
  },
  icon: {
    marginRight: theme.SIZES.spacing4,
  },
  label: {
    ...theme.FONTS.semiBold,
    fontSize: theme.SIZES.xs,
  },
});

export default Badge;
