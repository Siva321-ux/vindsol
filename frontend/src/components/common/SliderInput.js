import React, { useState } from 'react';
import { View, Text, StyleSheet, PanResponder, Dimensions } from 'react-native';
import theme from '../../theme/theme';

const { width } = Dimensions.get('window');

/**
 * Custom SliderInput Component
 * (A basic functional slider implementation for React Native without external dependencies)
 */
const SliderInput = ({ label, value, onValueChange, min, max, step = 1, unit = '' }) => {
  const [sliderWidth, setSliderWidth] = useState(0);

  const getPercentage = () => {
    return ((value - min) / (max - min)) * 100;
  };

  const handlePan = (dx, x0, eventWidth) => {
    if (eventWidth === 0) return;
    let newPercentage = (x0 / eventWidth) * 100;
    newPercentage = Math.max(0, Math.min(100, newPercentage));
    let newValue = min + (newPercentage / 100) * (max - min);
    
    // Apply step
    newValue = Math.round(newValue / step) * step;
    
    if (newValue !== value) {
      onValueChange(newValue);
    }
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (e) => {
      handlePan(0, e.nativeEvent.locationX, sliderWidth);
    },
    onPanResponderMove: (e, gestureState) => {
      // Simplistic handling for visual mock
      handlePan(gestureState.dx, e.nativeEvent.locationX, sliderWidth);
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.valueText}>{value}{unit}</Text>
      </View>
      
      <View 
        style={styles.sliderContainer} 
        onLayout={(e) => setSliderWidth(e.nativeEvent.layout.width)}
        {...panResponder.panHandlers}
      >
        <View style={styles.track} />
        <View style={[styles.activeTrack, { width: `${getPercentage()}%` }]} />
        <View style={[styles.thumb, { left: `${getPercentage()}%` }]} />
      </View>

      <View style={styles.labelsContainer}>
        <Text style={styles.minMaxText}>{min}{unit}</Text>
        <Text style={styles.minMaxText}>{max}{unit}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: theme.SIZES.spacing16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.SIZES.spacing12,
  },
  label: {
    ...theme.FONTS.medium,
    fontSize: theme.SIZES.sm,
    color: theme.COLORS.textSecondary,
  },
  valueText: {
    ...theme.FONTS.bold,
    fontSize: theme.SIZES.base,
    color: theme.COLORS.primary,
  },
  sliderContainer: {
    height: 30,
    justifyContent: 'center',
  },
  track: {
    height: 4,
    backgroundColor: theme.COLORS.surfaceVariant,
    borderRadius: 2,
    width: '100%',
    position: 'absolute',
  },
  activeTrack: {
    height: 4,
    backgroundColor: theme.COLORS.primary,
    borderRadius: 2,
    position: 'absolute',
  },
  thumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: theme.COLORS.primary,
    position: 'absolute',
    marginLeft: -10, // Center thumb
    ...theme.SHADOWS.medium,
  },
  labelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.SIZES.spacing4,
  },
  minMaxText: {
    ...theme.FONTS.regular,
    fontSize: theme.SIZES.xs,
    color: theme.COLORS.textLight,
  },
});

export default SliderInput;
