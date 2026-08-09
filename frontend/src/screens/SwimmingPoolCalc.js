import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme/theme';
import { FormInput, ToggleButton, StepIndicator, Button } from '../components';
import { useTheme } from '../context/ThemeContext';

export default function SwimmingPoolCalc({ navigation }) {
  const [poolType, setPoolType] = useState('Outdoor');
  const [poolLength, setPoolLength] = useState('');
  const [poolWidth, setPoolWidth] = useState('');
  const [poolDepth, setPoolDepth] = useState('');
  const [poolVolume, setPoolVolume] = useState('');
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Swimming Pool Calculator</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <StepIndicator 
          steps={['Pool', 'Water', 'Environment', 'Review']} 
          currentStep={0} 
        />

        <View style={styles.formSection}>
          <ToggleButton 
            label="Pool Type"
            options={['Indoor', 'Outdoor']}
            selected={poolType}
            onSelect={setPoolType}
          />

          <FormInput
            label="Pool Length"
            placeholder="Example: 12.5"
            unit="m"
            value={poolLength}
            onChangeText={setPoolLength}
            keyboardType="numeric"
          />
          <FormInput
            label="Pool Width"
            placeholder="Example: 6.0"
            unit="m"
            value={poolWidth}
            onChangeText={setPoolWidth}
            keyboardType="numeric"
          />
          <FormInput
            label="Pool Average Depth"
            placeholder="Example: 1.5"
            unit="m"
            value={poolDepth}
            onChangeText={setPoolDepth}
            keyboardType="numeric"
          />

          <View style={styles.dividerContainer}>
            <View style={[styles.dividerLine, { backgroundColor: colors.borderLight }]} />
            <Text style={[styles.dividerText, { color: colors.textSecondary }]}>OR</Text>
            <View style={[styles.dividerLine, { backgroundColor: colors.borderLight }]} />
          </View>

          <FormInput
            label="Pool Volume"
            placeholder="Example: 112.5"
            unit="m³"
            value={poolVolume}
            onChangeText={setPoolVolume}
            keyboardType="numeric"
          />
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.borderLight }]}>
        <Button 
          title="Continue" 
          icon="arrow-right" 
          iconPosition="right"
          onPress={() => navigation.navigate('WaterConditionsScreen')} 
          style={styles.continueButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.SIZES.spacing16,
    borderBottomWidth: 1,
  },
  backButton: {
    marginRight: theme.SIZES.spacing16,
  },
  headerTitle: {
    fontSize: theme.SIZES.lg,
    fontWeight: theme.FONTS.semiBold.fontWeight,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: theme.SIZES.spacing16,
  },
  formSection: {
    marginTop: theme.SIZES.spacing24,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.SIZES.spacing16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: theme.SIZES.spacing12,
    fontSize: theme.SIZES.sm,
    fontWeight: theme.FONTS.medium.fontWeight,
  },
  footer: {
    padding: theme.SIZES.spacing16,
    borderTopWidth: 1,
  },
  continueButton: {
    backgroundColor: theme.COLORS.primary,
  },
});
