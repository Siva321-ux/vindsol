import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../../theme/theme';

/**
 * QuickActionCard Component
 * @param {Object} props
 * @param {string} props.title - Action title
 * @param {string} props.description - Action description
 * @param {string} props.icon - MaterialCommunityIcons name
 * @param {string} props.iconBg - Icon background color
 * @param {string} props.iconColor - Icon color
 * @param {function} props.onPress - Press handler
 */
const QuickActionCard = ({ title, description, icon, iconBg, iconColor, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.iconContainer, { backgroundColor: iconBg }]}>
        <MaterialCommunityIcons name={icon} size={theme.SIZES.iconLg} color={iconColor} />
      </View>
      
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description} numberOfLines={1}>{description}</Text>
      </View>

      <MaterialCommunityIcons 
        name="chevron-right" 
        size={theme.SIZES.iconMd} 
        color={theme.COLORS.textLight} 
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.COLORS.white,
    padding: theme.SIZES.spacing16,
    borderRadius: theme.SIZES.radiusMd,
    marginBottom: theme.SIZES.spacing12,
    ...theme.SHADOWS.small,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.SIZES.spacing16,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    ...theme.FONTS.semiBold,
    fontSize: theme.SIZES.md,
    color: theme.COLORS.text,
    marginBottom: 2,
  },
  description: {
    ...theme.FONTS.regular,
    fontSize: theme.SIZES.sm,
    color: theme.COLORS.textSecondary,
  },
});

export default QuickActionCard;
