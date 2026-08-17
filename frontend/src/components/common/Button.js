import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';

const Button = ({ title, onPress, variant = 'primary', icon = 'arrow-right', iconPosition = 'right', style, disabled }) => {
  const { colors, isDarkMode } = useTheme();
  const isPrimary = variant === 'primary';
  const buttonBg = isPrimary ? colors.primary : colors.card;
  const textColor = isPrimary ? '#FFFFFF' : colors.primary;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: buttonBg,
          borderColor: isPrimary ? 'transparent' : colors.primary,
          borderWidth: isPrimary ? 0 : 1.5,
        },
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
          color={textColor}
          style={styles.iconLeft}
        />
      )}
      <Text style={[styles.text, { color: textColor }]}>
        {title}
      </Text>
      {icon && iconPosition === 'right' && (
        <MaterialCommunityIcons
          name={icon}
          size={20}
          color={textColor}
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
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 14,
    elevation: 3,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});

export default Button;
