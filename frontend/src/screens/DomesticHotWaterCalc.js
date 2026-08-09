import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme/theme';
import { FormInput, StepIndicator, Button } from '../components';
import { useTheme } from '../context/ThemeContext';

export default function DomesticHotWaterCalc({ navigation }) {
  const [waterVolume, setWaterVolume] = useState('');
  const [currentTemp, setCurrentTemp] = useState('');
  const [targetTemp, setTargetTemp] = useState('');
  const [heatingTime, setHeatingTime] = useState('');
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Domestic Hot Water</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <StepIndicator 
          steps={['Application', 'Water Details', 'Installation', 'Review']} 
          currentStep={0} 
        />

        <View style={styles.formSection}>
          <FormInput
            label="Water Volume"
            placeholder="Example: 1000"
            unit="L"
            value={waterVolume}
            onChangeText={setWaterVolume}
            keyboardType="numeric"
          />
          <FormInput
            label="Current Water Temperature"
            placeholder="Example: 20"
            unit="°C"
            value={currentTemp}
            onChangeText={setCurrentTemp}
            keyboardType="numeric"
          />
          <FormInput
            label="Target Water Temperature"
            placeholder="Example: 60"
            unit="°C"
            value={targetTemp}
            onChangeText={setTargetTemp}
            keyboardType="numeric"
          />
          <FormInput
            label="Heating Time"
            placeholder="Example: 8"
            unit="Hours"
            value={heatingTime}
            onChangeText={setHeatingTime}
            keyboardType="numeric"
          />
        </View>

        <View style={[styles.infoBox, { backgroundColor: colors.primarySurface }]}>
          <MaterialCommunityIcons name="information" size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={[styles.infoText, { color: colors.text }]}>Required heating capacity will be calculated automatically.</Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.borderLight }]}>
        <Button 
          title="Continue" 
          icon="arrow-right" 
          iconPosition="right"
          onPress={() => navigation.navigate('InstallationDetails')} 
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
    paddingBottom: 100,
  },
  formSection: {
    marginTop: theme.SIZES.spacing24,
  },
  infoBox: {
    flexDirection: 'row',
    padding: theme.SIZES.spacing16,
    borderRadius: theme.SIZES.radius,
    marginTop: theme.SIZES.spacing16,
    alignItems: 'center',
  },
  infoIcon: {
    marginRight: theme.SIZES.spacing12,
  },
  infoText: {
    flex: 1,
    fontSize: theme.SIZES.sm,
    lineHeight: 18,
  },
  footer: {
    padding: theme.SIZES.spacing16,
    borderTopWidth: 1,
  },
  continueButton: {
    backgroundColor: theme.COLORS.primary,
  },
  fab: {
    position: 'absolute',
    bottom: 90,
    right: 16,
    backgroundColor: theme.COLORS.primary,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.SIZES.spacing12,
    paddingHorizontal: theme.SIZES.spacing16,
    ...theme.SHADOWS.medium,
  },
  fabText: {
    color: theme.COLORS.white,
    fontWeight: theme.FONTS.semiBold.fontWeight,
    marginLeft: theme.SIZES.spacing8,
  },
});
