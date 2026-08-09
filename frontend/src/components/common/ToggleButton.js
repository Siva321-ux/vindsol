import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import theme from '../../theme/theme';
import { useTheme } from '../../context/ThemeContext';

/**
 * Production-Grade Responsive ToggleButton Component (Dark Theme Supported)
 */
const ToggleButton = ({ label, options = [], selected, onSelect }) => {
  const { colors } = useTheme();
  const getOptLabel = (opt) => (typeof opt === 'object' ? opt.label || opt.value : opt);
  const getOptVal   = (opt) => (typeof opt === 'object' ? opt.value : opt);

  return (
    <View style={styles.container}>
      {label ? <Text style={[styles.label, { color: colors.text }]}>{label}</Text> : null}

      <View style={[styles.segmentTrack, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
        {options.map((option) => {
          const val = getOptVal(option);
          const lbl = getOptLabel(option);
          const isActive = selected === val;

          return (
            <TouchableOpacity
              key={String(val)}
              style={[
                styles.button,
                isActive ? { backgroundColor: colors.primary } : null,
              ]}
              onPress={() => onSelect && onSelect(val)}
              activeOpacity={0.85}
            >
              <Text style={[styles.text, { color: isActive ? '#FFFFFF' : colors.textSecondary }, isActive && styles.activeText]}>
                {lbl}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    lineHeight: 18,
  },
  segmentTrack: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 4,
    minHeight: 48,
    alignItems: 'stretch',
    borderWidth: 1,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    paddingVertical: 10,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
  activeText: {
    fontWeight: '700',
  },
});

export default ToggleButton;
