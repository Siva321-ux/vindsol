import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../../theme/theme';

/**
 * CTABanner Component
 * @param {Object} props
 * @param {string} props.title - Banner title
 * @param {string} props.description - Banner description
 * @param {string} props.buttonText - Button text
 * @param {function} props.onPress - Button press handler
 */
const CTABanner = ({ title, description, buttonText, onPress }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        
        <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.8}>
          <Text style={styles.buttonText}>{buttonText}</Text>
          <MaterialCommunityIcons name="arrow-right" size={theme.SIZES.icon} color={theme.COLORS.primary} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.illustrationContainer}>
        {/* Abstract representation of checklist/calculator */}
        <MaterialCommunityIcons name="clipboard-check-outline" size={80} color="rgba(255,255,255,0.2)" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.COLORS.primary,
    borderRadius: theme.SIZES.radiusMd,
    padding: theme.SIZES.spacing20,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
    ...theme.SHADOWS.medium,
  },
  content: {
    flex: 1,
    zIndex: 2,
  },
  title: {
    ...theme.FONTS.bold,
    fontSize: theme.SIZES.lg,
    color: theme.COLORS.white,
    marginBottom: theme.SIZES.spacing8,
  },
  description: {
    ...theme.FONTS.regular,
    fontSize: theme.SIZES.sm,
    color: theme.COLORS.white,
    opacity: 0.9,
    marginBottom: theme.SIZES.spacing16,
    lineHeight: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.COLORS.white,
    alignSelf: 'flex-start',
    paddingVertical: theme.SIZES.spacing8,
    paddingHorizontal: theme.SIZES.spacing16,
    borderRadius: theme.SIZES.radiusFull,
  },
  buttonText: {
    ...theme.FONTS.semiBold,
    fontSize: theme.SIZES.sm,
    color: theme.COLORS.primary,
    marginRight: theme.SIZES.spacing4,
  },
  illustrationContainer: {
    position: 'absolute',
    right: -10,
    bottom: -10,
    zIndex: 1,
  },
});

export default CTABanner;
