import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme/theme';
import { APPLICATION_TYPES } from '../data/mockData';
import { calculateCommercialCapacity } from '../data/mockData';
import { FormInput, DropdownSelect, ToggleButton, StepIndicator, Button } from '../components';
import { useTheme } from '../context/ThemeContext';

// ─── Per-person consumption norms (litres/person/day at 55°C) ─────────────────
const CONSUMPTION_NORMS = {
  hotel:    90,
  hospital: 120,
  restaurant: 15,
  office:   12,
  school:   10,
  gym:      40,
  laundry:  50,
  other:    20,
};

// ─── Live result preview card ──────────────────────────────────────────────────
const LivePreview = ({ result }) => {
  const { colors } = useTheme();
  if (!result) return null;
  const { requiredKW, energyKWh, deltaT, recommendedModel } = result;
  return (
    <View style={[styles.preview, { backgroundColor: colors.primarySurface, borderColor: colors.borderLight }]}>
      <Text style={[styles.previewTitle, { color: colors.primary }]}>Live Calculation Preview</Text>
      <View style={styles.previewRow}>
        <View style={styles.previewItem}>
          <Text style={[styles.previewLabel, { color: colors.textSecondary }]}>Temp Rise</Text>
          <Text style={[styles.previewValue, { color: colors.text }]}>{deltaT}°C</Text>
        </View>
        <View style={styles.previewItem}>
          <Text style={[styles.previewLabel, { color: colors.textSecondary }]}>Energy / Day</Text>
          <Text style={[styles.previewValue, { color: colors.text }]}>{energyKWh} kWh</Text>
        </View>
        <View style={styles.previewItem}>
          <Text style={[styles.previewLabel, { color: colors.textSecondary }]}>Required</Text>
          <Text style={[styles.previewValue, { color: colors.primary }]}>{requiredKW} kW</Text>
        </View>
      </View>
      {recommendedModel && (
        <View style={[styles.previewModel, { borderTopColor: colors.borderLight }]}>
          <MaterialCommunityIcons name="check-decagram" size={16} color={colors.primary} />
          <Text style={[styles.previewModelText, { color: colors.text }]}>
            Best match: <Text style={{ fontWeight: '700', color: colors.text }}>{recommendedModel.model}</Text>
            {' '}({recommendedModel.heatingCapacityKW} kW)
          </Text>
        </View>
      )}
    </View>
  );
};

export default function CommercialHotWaterCalc({ navigation }) {
  const [appType,  setAppType]  = useState('hotel');
  const [numUsers, setNumUsers] = useState('');
  const [dailyLPD, setDailyLPD] = useState('');   // auto-filled from norms, editable
  const [inletTemp,    setInletTemp]    = useState('20');
  const [outletTemp,   setOutletTemp]   = useState('55');
  const [heatingHours, setHeatingHours] = useState('8');
  const [powerSupply,  setPowerSupply]  = useState('415V');
  const [error, setError] = useState('');
  const { colors } = useTheme();

  // Auto-fill daily requirement when users entered
  const handleUsers = val => {
    setNumUsers(val);
    const norm = CONSUMPTION_NORMS[appType] || 20;
    if (val && !isNaN(val)) {
      setDailyLPD(String(parseInt(val, 10) * norm));
    } else {
      setDailyLPD('');
    }
  };

  // Recompute when app type changes
  const handleAppType = val => {
    setAppType(val);
    if (numUsers && !isNaN(numUsers)) {
      const norm = CONSUMPTION_NORMS[val] || 20;
      setDailyLPD(String(parseInt(numUsers, 10) * norm));
    }
  };

  // Live result (only when all fields are valid numbers)
  const liveResult = (() => {
    const v  = parseFloat(dailyLPD);
    const ti = parseFloat(inletTemp);
    const to = parseFloat(outletTemp);
    const h  = parseFloat(heatingHours);
    if (!v || !ti || !to || !h || to <= ti || h <= 0) return null;
    return calculateCommercialCapacity({ volumeLitres: v, inletTemp: ti, outletTemp: to, heatingHours: h });
  })();

  const handleCalculate = () => {
    setError('');
    if (!liveResult) {
      setError('Please fill all fields correctly. Outlet temperature must be higher than inlet.');
      return;
    }
    navigation.navigate('ResultScreen', {
      calcResult: liveResult,
      type: 'commercial',
    });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Commercial Hot Water</Text>
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled">
          <StepIndicator
            steps={['Application', 'Details', 'Installation', 'Review']}
            currentStep={0}
          />

          {/* ── Application type ── */}
          <View style={styles.formSection}>
            <DropdownSelect
              label="Application Type"
              options={APPLICATION_TYPES}
              selectedValue={appType}
              onValueChange={handleAppType}
            />

            <FormInput
              label="Number of Users / Occupants"
              placeholder="e.g. 50"
              unit="Users"
              value={numUsers}
              onChangeText={handleUsers}
              keyboardType="numeric"
            />

            <FormInput
              label="Daily Hot Water Requirement"
              placeholder="Auto-filled from norm (editable)"
              unit="Litres"
              value={dailyLPD}
              onChangeText={setDailyLPD}
              keyboardType="numeric"
            />

            <FormInput
              label="Inlet (Cold Water) Temperature"
              placeholder="e.g. 20"
              unit="°C"
              value={inletTemp}
              onChangeText={setInletTemp}
              keyboardType="numeric"
            />

            <FormInput
              label="Required Outlet Temperature"
              placeholder="e.g. 55"
              unit="°C"
              value={outletTemp}
              onChangeText={setOutletTemp}
              keyboardType="numeric"
            />

            <FormInput
              label="Daily Heating Duration"
              placeholder="e.g. 8"
              unit="Hours"
              value={heatingHours}
              onChangeText={setHeatingHours}
              keyboardType="numeric"
            />

            <ToggleButton
              label="Power Supply"
              options={['220V', '415V']}
              selected={powerSupply}
              onSelect={setPowerSupply}
            />
          </View>

          {/* Live preview */}
          <LivePreview result={liveResult} />

          {/* Error */}
          {error ? (
            <View style={styles.errorBox}>
              <MaterialCommunityIcons name="alert-circle-outline" size={18} color="#C62828" />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* Info box */}
          <View style={[styles.infoBox, { backgroundColor: colors.primarySurface }]}>
            <MaterialCommunityIcons name="information" size={18} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.text }]}>
              Daily LPD is auto-calculated from occupancy norms ({CONSUMPTION_NORMS[appType]} L/person for {appType}).
              You can override it manually.
            </Text>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.borderLight }]}>
          <Button
            title={liveResult ? `Calculate — ${liveResult.requiredKW} kW required` : 'Calculate'}
            onPress={handleCalculate}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1 },
  header:      { flexDirection: 'row', alignItems: 'center', padding: theme.SIZES.spacing16, borderBottomWidth: 1 },
  backButton:  { marginRight: theme.SIZES.spacing16 },
  headerTitle: { fontSize: theme.SIZES.lg, fontWeight: theme.FONTS.semiBold.fontWeight },
  scrollView:  { flex: 1 },
  content:     { padding: theme.SIZES.spacing16, paddingBottom: 120 },
  formSection: { marginTop: theme.SIZES.spacing16 },

  preview:       { borderRadius: 16, padding: 16, marginTop: 16, borderWidth: 1 },
  previewTitle:  { fontSize: 12, fontWeight: '700', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  previewRow:    { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  previewItem:   { alignItems: 'center' },
  previewLabel:  { fontSize: 10, marginBottom: 2 },
  previewValue:  { fontSize: 15, fontWeight: '700' },
  previewModel:  { flexDirection: 'row', alignItems: 'center', gap: 6, paddingTop: 10, borderTopWidth: 1 },
  previewModelText: { fontSize: 13, flex: 1 },

  errorBox:    { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FFEBEE', borderRadius: 12, padding: 12, marginTop: 10, borderWidth: 1, borderColor: '#FFCDD2' },
  errorText:   { color: '#C62828', fontSize: 13, flex: 1 },

  infoBox:     { flexDirection: 'row', alignItems: 'flex-start', padding: theme.SIZES.spacing16, borderRadius: theme.SIZES.radius, marginTop: 12, gap: 10 },
  infoText:    { flex: 1, fontSize: theme.SIZES.sm, lineHeight: 18 },

  footer:      { padding: theme.SIZES.spacing16, borderTopWidth: 1 },
});
