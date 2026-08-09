import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../../theme/theme';

/**
 * Production-Grade Responsive Button Component
 */
const Button = ({ title, onPress, variant = 'primary', icon = 'arrow-right', iconPosition = 'right', style, disabled }) => {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isPrimary ? styles.primaryButton : styles.outlineButton,
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.88}
    >
      {icon && iconPosition === 'left' && (
        <MaterialCommunityIcons
          name={icon}
          size={20}
          color={isPrimary ? '#FFFFFF' : theme.COLORS.primary}
          style={styles.iconLeft}
        />
      )}
      <Text style={[styles.text, isPrimary ? styles.primaryText : styles.outlineText]}>
        {title}
      </Text>
      {icon && iconPosition === 'right' && (
        <MaterialCommunityIcons
          name={icon}
          size={20}
          color={isPrimary ? '#FFFFFF' : theme.COLORS.primary}
          style={styles.iconRight}
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  primaryButton: {
    backgroundColor: theme.COLORS.primary,
    shadowColor: theme.COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  outlineButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: theme.COLORS.primary,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  outlineText: {
    color: theme.COLORS.primary,
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});

export default Button;
