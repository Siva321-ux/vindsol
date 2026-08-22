import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';

/**
 * Custom Installation Sizing Card
 * Matches exact UI mockup provided by the user.
 */
export const SizingToolCard = ({ onPress, style }) => {
  const { colors, isDarkMode } = useTheme();

  return (
    <View
      style={[
        styles.cardContainer,
        {
          backgroundColor: isDarkMode ? '#131F19' : '#FFFFFF',
          borderColor: isDarkMode ? 'rgba(0, 208, 132, 0.25)' : '#E5E7EB',
        },
        style,
      ]}
    >
      <View style={styles.cardHeaderRow}>
        <View
          style={[
            styles.iconWrap,
            {
              backgroundColor: isDarkMode ? 'rgba(0, 208, 132, 0.15)' : '#EDF7F2',
            },
          ]}
        >
          <MaterialCommunityIcons
            name="calculator-variant"
            size={24}
            color={isDarkMode ? '#00D084' : '#0B7A3E'}
          />
        </View>
        <View style={styles.cardTextWrap}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Need custom installation sizing?
          </Text>
          <Text style={[styles.cardSub, { color: colors.textSecondary || '#6B7280' }]}>
            Calculate required kW using official VindSol sizing formulas.
          </Text>
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.88}
        onPress={onPress}
        style={[
          styles.actionBtn,
          {
            backgroundColor: isDarkMode ? '#00D084' : '#0E7A53',
          },
        ]}
      >
        <Text style={[styles.actionBtnText, { color: isDarkMode ? '#051E14' : '#FFFFFF' }]}>
          Use Sizing Tool →
        </Text>
      </TouchableOpacity>
    </View>
  );
};

/**
 * Floating Sizing Tool Badge (FAB)
 * Provides persistent, floating easy access to the calculation page.
 */
export const FloatingSizingBadge = ({ onPress, bottom = 24, right = 16, style }) => {
  const { isDarkMode } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={[
        styles.floatingBadge,
        {
          bottom,
          right,
          backgroundColor: isDarkMode ? '#00D084' : '#0E7A53',
        },
        style,
      ]}
    >
      <View style={styles.floatingIconCircle}>
        <MaterialCommunityIcons
          name="calculator"
          size={14}
          color={isDarkMode ? '#051E14' : '#FFFFFF'}
        />
      </View>
      <Text style={[styles.floatingBadgeText, { color: isDarkMode ? '#051E14' : '#FFFFFF' }]}>
        Sizing Tool →
      </Text>
    </TouchableOpacity>
  );
};

export default SizingToolCard;

const styles = StyleSheet.create({
  cardContainer: {
    borderWidth: 1.5,
    borderRadius: 20,
    padding: 20,
    marginVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTextWrap: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardSub: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 19,
  },
  actionBtn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionBtnText: {
    fontWeight: '700',
    fontSize: 14,
  },
  floatingBadge: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 28,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    zIndex: 9999,
    gap: 8,
  },
  floatingIconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingBadgeText: {
    fontWeight: '700',
    fontSize: 13,
  },
});
