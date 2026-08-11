import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme/theme';
import { PRODUCT_SERIES, REFRIGERANT_OPTIONS } from '../constants/appConstants';
import { ToggleButton, DropdownSelect, StepIndicator, Button, SliderInput } from '../components';
import { useTheme } from '../context/ThemeContext';

export default function InstallationDetails({ navigation }) {
  const [powerSupply, setPowerSupply] = useState('Three Phase');
  const [installLocation, setInstallLocation] = useState('Outdoor');
  const [budget, setBudget] = useState(500000);
  const [productSeries, setProductSeries] = useState('any');
  const [refrigerant, setRefrigerant] = useState('any');
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Installation Details</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <StepIndicator 
          steps={['Application', 'Water Details', 'Installation', 'Review']} 
          currentStep={2} 
        />

        <View style={styles.formSection}>
          <ToggleButton 
            label="Power Supply"
            options={['Single Phase', 'Three Phase']}
            selected={powerSupply}
            onSelect={setPowerSupply}
          />

          <ToggleButton 
            label="Installation Location"
            options={['Indoor', 'Outdoor']}
            selected={installLocation}
            onSelect={setInstallLocation}
          />

          <View style={styles.budgetSection}>
            <View style={styles.budgetHeader}>
              <Text style={[styles.budgetLabel, { color: colors.text }]}>Optional Budget</Text>
              <MaterialCommunityIcons name="information" size={18} color={colors.textSecondary} />
            </View>
            <SliderInput 
              min={0}
              max={1000000}
              value={budget}
              onValueChange={setBudget}
              prefix="₹"
              step={10000}
            />
            <View style={styles.budgetRange}>
              <Text style={[styles.budgetRangeText, { color: colors.textSecondary }]}>₹0</Text>
              <Text style={[styles.budgetRangeText, { color: colors.textSecondary }]}>₹10,00,000</Text>
            </View>
          </View>

          <DropdownSelect
            label="Preferred Product Series"
            options={PRODUCT_SERIES}
            selectedValue={productSeries}
            onValueChange={setProductSeries}
          />

          <DropdownSelect
            label="Preferred Refrigerant"
            options={REFRIGERANT_OPTIONS}
            selectedValue={refrigerant}
            onValueChange={setRefrigerant}
          />
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.borderLight }]}>
        <Button 
          title="Previous" 
          variant="outline"
          onPress={() => navigation.goBack()} 
          style={styles.previousButton}
        />
        <Button 
          title="Calculate & View Results" 
          onPress={() => navigation.navigate('ResultScreen', { type: 'generic' })} 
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
  budgetSection: {
    marginBottom: theme.SIZES.spacing24,
  },
  budgetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.SIZES.spacing12,
  },
  budgetLabel: {
    fontSize: theme.SIZES.base,
    fontWeight: theme.FONTS.medium.fontWeight,
    marginRight: theme.SIZES.spacing8,
  },
  budgetRange: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.SIZES.spacing8,
  },
  budgetRangeText: {
    fontSize: theme.SIZES.sm,
  },
  footer: {
    flexDirection: 'row',
    padding: theme.SIZES.spacing16,
    borderTopWidth: 1,
    gap: theme.SIZES.spacing12,
  },
  previousButton: {
    flex: 1,
  },
  continueButton: {
    flex: 1,
    backgroundColor: theme.COLORS.primary,
  }
});
