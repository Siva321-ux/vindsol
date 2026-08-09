import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../../theme/theme';

/**
 * CategoryChip Component
 * @param {Object} props
 * @param {string} props.label - Category label
 * @param {string} props.icon - MaterialCommunityIcons name
 * @param {boolean} props.active - Active state
 * @param {function} props.onPress - Press handler
 */
const CategoryChip = ({ label, icon, active, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.chip, active ? styles.activeChip : styles.inactiveChip]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <MaterialCommunityIcons
        name={icon}
        size={theme.SIZES.icon}
        color={active ? theme.COLORS.white : theme.COLORS.textSecondary}
        style={styles.icon}
      />
      <Text style={[styles.label, active ? styles.activeLabel : styles.inactiveLabel]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    height: theme.SIZES.chipHeight,
    paddingHorizontal: theme.SIZES.spacing16,
    borderRadius: theme.SIZES.radiusFull,
    marginRight: theme.SIZES.spacing8,
  },
  activeChip: {
    backgroundColor: theme.COLORS.primary,
    borderWidth: 1,
    borderColor: theme.COLORS.primary,
  },
  inactiveChip: {
    backgroundColor: theme.COLORS.white,
    borderWidth: 1,
    borderColor: theme.COLORS.border,
  },
  icon: {
    marginRight: theme.SIZES.spacing6,
  },
  label: {
    ...theme.FONTS.medium,
    fontSize: theme.SIZES.sm,
  },
  activeLabel: {
    color: theme.COLORS.white,
  },
  inactiveLabel: {
    color: theme.COLORS.textSecondary,
  },
});

export default CategoryChip;
