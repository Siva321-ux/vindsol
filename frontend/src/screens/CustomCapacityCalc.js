import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme/theme';
import { ToggleButton, Button } from '../components';
import { useTheme } from '../context/ThemeContext';

export default function CustomCapacityCalc({ navigation }) {
  const [capacity, setCapacity] = useState('62.5');
  const [powerSupply, setPowerSupply] = useState('Three Phase');
  const [category, setCategory] = useState('Commercial');
  const { colors } = useTheme();

  const handleSearch = () => {
    navigation.navigate('ResultScreen', {
      capacity: `${capacity || 62.5} kW`,
      type: 'custom',
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Custom Capacity Selection</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Custom Capacity Selection</Text>

        <View style={styles.capacitySection}>
          <Text style={[styles.capacityLabel, { color: colors.text }]}>Required Heating Capacity *</Text>
          <View style={[styles.capacityInputBox, { backgroundColor: colors.card, borderColor: colors.primary }]}>
            <TextInput
              style={[styles.capacityInput, { color: colors.primary }]}
              value={capacity}
              onChangeText={setCapacity}
              keyboardType="numeric"
              placeholder="0.0"
              placeholderTextColor={colors.textLight}
            />
            <Text style={[styles.capacityUnit, { color: colors.textSecondary }]}>kW</Text>
          </View>
        </View>

        <View style={styles.formSection}>
          <ToggleButton 
            label="Power Supply"
            options={['Single Phase', 'Three Phase']}
            selected={powerSupply}
            onSelect={setPowerSupply}
          />

          <ToggleButton 
            label="Preferred Product Category *"
            options={['Domestic', 'Commercial', 'Solar']}
            selected={category}
            onSelect={setCategory}
          />
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.borderLight }]}>
        <Button 
          title="Search Products" 
          icon="magnify"
          onPress={handleSearch} 
          style={styles.searchButton}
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
    marginBottom: theme.SIZES.spacing24,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: theme.SIZES.spacing16,
    paddingBottom: 100,
  },
  capacitySection: {
    marginBottom: theme.SIZES.spacing24,
  },
  capacityLabel: {
    fontSize: theme.SIZES.base,
    fontWeight: theme.FONTS.medium.fontWeight,
    marginBottom: theme.SIZES.spacing12,
  },
  capacityInputBox: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: theme.SIZES.radiusLg,
    padding: theme.SIZES.spacing24,
  },
  capacityInput: {
    fontSize: theme.SIZES.hero,
    fontWeight: theme.FONTS.bold.fontWeight,
    textAlign: 'center',
  },
  capacityUnit: {
    fontSize: theme.SIZES.xl,
    fontWeight: theme.FONTS.semiBold.fontWeight,
    marginLeft: theme.SIZES.spacing8,
  },
  formSection: {
    gap: theme.SIZES.spacing24,
  },
  footer: {
    padding: theme.SIZES.spacing16,
    borderTopWidth: 1,
  },
  searchButton: {
    backgroundColor: theme.COLORS.primary,
  },
});
