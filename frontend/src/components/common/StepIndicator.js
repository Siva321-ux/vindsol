import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../../theme/theme';
import { useTheme } from '../../context/ThemeContext';

/**
 * StepIndicator Component — Production Grade Responsive Flexbox (Dark Theme Supported)
 */
const StepIndicator = ({ steps, currentStep, onStepPress }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {/* Circles & Connecting Lines Row */}
      <View style={styles.stepsRow}>
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isActive    = index === currentStep;
          const isLast      = index === steps.length - 1;

          return (
            <React.Fragment key={index}>
              {/* Step Circle */}
              <TouchableOpacity
                style={styles.circleWrap}
                activeOpacity={onStepPress ? 0.7 : 1}
                onPress={() => onStepPress && onStepPress(index)}
              >
                <View
                  style={[
                    styles.circle,
                    isCompleted && { backgroundColor: colors.primary },
                    isActive && { backgroundColor: colors.primary, borderWidth: 3, borderColor: colors.primarySurface },
                    !isCompleted && !isActive && { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.borderLight },
                  ]}
                >
                  {isCompleted ? (
                    <MaterialCommunityIcons name="check" size={16} color="#fff" />
                  ) : (
                    <Text style={[styles.stepNumber, { color: (isCompleted || isActive) ? '#fff' : colors.textSecondary }]}>
                      {index + 1}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>

              {/* Connecting Line (if not last step) */}
              {!isLast && (
                <View style={[styles.lineTrack, { backgroundColor: colors.borderLight }]}>
                  <View style={[styles.lineFill, isCompleted ? { backgroundColor: colors.primary, width: '100%' } : { width: '0%' }]} />
                </View>
              )}
            </React.Fragment>
          );
        })}
      </View>

      {/* Step Labels Row */}
      <View style={styles.labelsRow}>
        {steps.map((step, index) => {
          const isActive    = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <TouchableOpacity
              key={index}
              style={styles.labelWrap}
              activeOpacity={onStepPress ? 0.7 : 1}
              onPress={() => onStepPress && onStepPress(index)}
            >
              <Text
                style={[
                  styles.stepLabel,
                  { color: isActive ? colors.primary : isCompleted ? colors.text : colors.textSecondary },
                  isActive && styles.stepLabelActive,
                  isCompleted && styles.stepLabelCompleted,
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.8}
              >
                {step}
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
    paddingTop: 16,
    paddingBottom: 14,
    paddingHorizontal: 4,
    marginTop: 4,
    marginBottom: 16,
  },
  stepsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 12,
  },
  circleWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumber: {
    fontSize: 13,
    fontWeight: '700',
  },
  lineTrack: {
    flex: 1,
    height: 3,
    marginHorizontal: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  lineFill: {
    height: '100%',
  },
  labelsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 6,
  },
  labelWrap: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: '500',
    textAlign: 'center',
  },
  stepLabelActive: {
    fontWeight: '800',
  },
  stepLabelCompleted: {
    fontWeight: '600',
  },
});

export default StepIndicator;
