import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../../theme/theme';

/**
 * Badge Component
 * @param {Object} props
 * @param {string} props.label - Badge text
 * @param {'bestMatch' | 'premium' | 'value' | 'ecoFriendly'} props.variant - Badge style variant
 * @param {Object} [props.style] - Additional container styles
 */
const Badge = ({ label, variant, style }) => {
  if (!label) return null;

  const getVariantStyles = () => {
    switch (variant) {
      case 'bestMatch':
        return {
          container: { backgroundColor: theme.COLORS.badgeBestMatchBg },
          text: { color: theme.COLORS.badgeBestMatch },
          icon: 'star',
        };
      case 'premium':
        return {
          container: { backgroundColor: theme.COLORS.badgePremiumBg },
          text: { color: theme.COLORS.badgePremium },
          icon: 'shield-star',
        };
      case 'value':
        return {
          container: { 
            backgroundColor: theme.COLORS.white,
            borderWidth: 1,
            borderColor: theme.COLORS.primary 
          },
          text: { color: theme.COLORS.primary },
          icon: 'tag',
        };
      case 'ecoFriendly':
        return {
          container: { backgroundColor: theme.COLORS.primarySurface },
          text: { color: theme.COLORS.primary },
          icon: 'leaf',
        };
      default:
        return {
          container: { backgroundColor: theme.COLORS.surface },
          text: { color: theme.COLORS.textSecondary },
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
