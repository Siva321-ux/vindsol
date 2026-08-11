import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme/theme';
import { CALCULATOR_TYPES } from '../constants/appConstants';

import { useTheme } from '../context/ThemeContext';

export default function CalculatorScreen({ navigation }) {
  const { colors } = useTheme();

  const handlePress = (id) => {
    switch (id) {
      case 'domestic':
        navigation.navigate('DomesticHotWaterCalc');
        break;
      case 'swimming-pool':
        navigation.navigate('SwimmingPoolCalc');
        break;
      case 'commercial':
        navigation.navigate('CommercialHotWaterCalc');
        break;
      case 'thermodynamic':
        navigation.navigate('ThermodynamicSolarCalc');
        break;
      case 'custom':
        navigation.navigate('CustomCapacityCalc');
        break;
      default:
        break;
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <View style={styles.headerContainer}>
        {navigation?.canGoBack() && (
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </TouchableOpacity>
        )}
        <Text style={[styles.header, { color: colors.text, flex: 1 }]}>Heat Pump Selection Calculator</Text>
      </View>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Select an application to calculate the required heating capacity.</Text>
      
      {CALCULATOR_TYPES.map((calc) => (
        <TouchableOpacity 
          key={calc.id} 
          style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]} 
          onPress={() => handlePress(calc.id)}
        >
          <View style={[styles.iconContainer, { backgroundColor: calc.bgColor }]}>
            <MaterialCommunityIcons name={calc.icon} size={28} color={calc.color} />
          </View>
          <View style={styles.cardContent}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>{calc.title}</Text>
            <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>{calc.description}</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textLight} />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: theme.SIZES.spacing16,
    paddingBottom: 100,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.SIZES.spacing8,
  },
  backButton: {
    marginRight: theme.SIZES.spacing12,
  },
  header: {
    fontSize: theme.SIZES.xl,
    fontWeight: theme.FONTS.bold.fontWeight,
  },
  subtitle: {
    fontSize: theme.SIZES.base,
    marginBottom: theme.SIZES.spacing24,
    lineHeight: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.SIZES.spacing16,
    borderRadius: theme.SIZES.radius,
    marginBottom: theme.SIZES.spacing12,
    ...theme.SHADOWS.small,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.SIZES.spacing16,
  },
  cardContent: {
    flex: 1,
    marginRight: theme.SIZES.spacing8,
  },
  cardTitle: {
    fontSize: theme.SIZES.md,
    fontWeight: theme.FONTS.semiBold.fontWeight,
    marginBottom: theme.SIZES.spacing4,
  },
  cardDescription: {
    fontSize: theme.SIZES.sm,
    lineHeight: 18,
  },
});
