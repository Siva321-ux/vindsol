import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme/theme';
import { FormInput, SliderInput, StepIndicator, Button } from '../components';
import { useTheme } from '../context/ThemeContext';

export default function WaterConditionsScreen({ navigation }) {
  const [currentTemp, setCurrentTemp] = useState('');
  const [targetTemp, setTargetTemp] = useState('');
  const [freshWaterReplace, setFreshWaterReplace] = useState('');
  const [ambientTemp, setAmbientTemp] = useState('');
  const [humidity, setHumidity] = useState(50);
  const [windSpeed, setWindSpeed] = useState(1);
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Water Conditions</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <StepIndicator 
          steps={['Pool', 'Water', 'Environment', 'Review']} 
          currentStep={1} 
        />

        <View style={styles.formSection}>
          <FormInput
            label="Current Water Temperature"
            placeholder="Example: 20"
            unit="°C"
            value={currentTemp}
            onChangeText={setCurrentTemp}
            keyboardType="numeric"
          />
          <FormInput
            label="Target Temperature"
            placeholder="Example: 28"
            unit="°C"
            value={targetTemp}
            onChangeText={setTargetTemp}
            keyboardType="numeric"
          />
          <FormInput
            label="Fresh Water Replacement"
            placeholder="Example: 5"
            unit="%"
            value={freshWaterReplace}
            onChangeText={setFreshWaterReplace}
            keyboardType="numeric"
          />
          <FormInput
            label="Ambient Temperature"
            placeholder="Example: 32"
            unit="°C"
            value={ambientTemp}
            onChangeText={setAmbientTemp}
            keyboardType="numeric"
          />

          <View style={styles.sliderContainer}>
            <Text style={[styles.sliderLabel, { color: colors.text }]}>Relative Humidity</Text>
            <SliderInput 
              min={30}
              max={70}
              value={humidity}
              onValueChange={setHumidity}
              suffix="%"
              step={10}
            />
            <View style={styles.sliderMarkers}>
              {[30, 40, 50, 60, 70].map((val) => (
                <Text key={val} style={[styles.markerText, { color: colors.textSecondary }]}>{val}</Text>
              ))}
            </View>
          </View>

          <View style={styles.sliderContainer}>
            <Text style={[styles.sliderLabel, { color: colors.text }]}>Wind Speed</Text>
            <SliderInput 
              min={0}
              max={3}
              value={windSpeed}
              onValueChange={setWindSpeed}
              suffix=" m/s"
              step={0.5}
            />
            <View style={styles.sliderMarkers}>
              {[0, 0.5, 1, 2, 3].map((val) => (
                <Text key={val} style={[styles.markerText, { color: colors.textSecondary }]}>{val}</Text>
              ))}
            </View>
          </View>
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
  },
  formSection: {
    marginTop: theme.SIZES.spacing24,
  },
  sliderContainer: {
    marginBottom: theme.SIZES.spacing24,
  },
  sliderLabel: {
    fontSize: theme.SIZES.base,
    fontWeight: theme.FONTS.medium.fontWeight,
    marginBottom: theme.SIZES.spacing12,
  },
  sliderMarkers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.SIZES.spacing8,
    paddingHorizontal: theme.SIZES.spacing8,
  },
  markerText: {
    fontSize: theme.SIZES.xs,
  },
  footer: {
    padding: theme.SIZES.spacing16,
    borderTopWidth: 1,
  },
  continueButton: {
    backgroundColor: theme.COLORS.primary,
  },
});
