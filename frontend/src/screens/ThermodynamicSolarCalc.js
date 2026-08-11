import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme/theme';
import { INSTALLATION_LOCATIONS } from '../constants/appConstants';
import { FormInput, DropdownSelect, ToggleButton, StepIndicator, Button } from '../components';
import { useTheme } from '../context/ThemeContext';

export default function ThermodynamicSolarCalc({ navigation }) {
  const [tankCapacity, setTankCapacity] = useState('');
  const [dailyUsage, setDailyUsage] = useState('');
  const [currentTemp, setCurrentTemp] = useState('');
  const [requiredTemp, setRequiredTemp] = useState('');
  const [location, setLocation] = useState('roof');
  const [roofArea, setRoofArea] = useState('');
  const [powerSupply, setPowerSupply] = useState('220V');
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Thermodynamic Solar</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <StepIndicator 
          steps={['Application', 'Details', 'Installation', 'Review']} 
          currentStep={0} 
        />
        
        <Text style={[styles.title, { color: colors.text }]}>Thermodynamic Solar Calculator</Text>

        <View style={styles.formSection}>
          <FormInput
            label="Storage Tank Capacity"
            placeholder="Example: 200"
            unit="Litres"
            value={tankCapacity}
            onChangeText={setTankCapacity}
            keyboardType="numeric"
          />
          <FormInput
            label="Daily Water Usage"
            placeholder="Example: 150"
            unit="Litres"
            value={dailyUsage}
            onChangeText={setDailyUsage}
            keyboardType="numeric"
          />
          <FormInput
            label="Current Temperature"
            placeholder="Example: 20"
            unit="°C"
            value={currentTemp}
            onChangeText={setCurrentTemp}
            keyboardType="numeric"
          />
          <FormInput
            label="Required Temperature"
            placeholder="Example: 60"
            unit="°C"
            value={requiredTemp}
            onChangeText={setRequiredTemp}
            keyboardType="numeric"
          />

          <DropdownSelect
            label="Installation Location"
            options={INSTALLATION_LOCATIONS}
            selectedValue={location}
            onValueChange={setLocation}
          />

          <FormInput
            label="Available Roof Area"
            placeholder="Example: 25"
            unit="m²"
            value={roofArea}
            onChangeText={setRoofArea}
            keyboardType="numeric"
          />

          <ToggleButton 
            label="Power Supply"
            options={['220V', '415V']}
            selected={powerSupply}
            onSelect={setPowerSupply}
          />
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
  title: {
    fontSize: theme.SIZES.xl,
    fontWeight: theme.FONTS.bold.fontWeight,
    marginTop: theme.SIZES.spacing16,
    marginBottom: theme.SIZES.spacing8,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: theme.SIZES.spacing16,
  },
  formSection: {
    marginTop: theme.SIZES.spacing16,
  },
  footer: {
    padding: theme.SIZES.spacing16,
    borderTopWidth: 1,
  },
  continueButton: {
    backgroundColor: theme.COLORS.primary,
  },
});
