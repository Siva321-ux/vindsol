import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { FormInput, StepIndicator, Button, RecommendationReasoningView } from '../components';
import { useTheme } from '../context/ThemeContext';
import { PRODUCTS } from '../data/mockData';

const STEPS = ['Basic Inputs', 'Calculations', 'System Recommendation'];

export default function CommercialSizingSheetScreen({ navigation }) {
  const { colors } = useTheme();
  const safeTopPadding = Platform.OS === 'ios' ? 44 : (StatusBar.currentHeight || 24) + 8;

  // Step State
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState('single');
  const [expandedCardId, setExpandedCardId] = useState('single');

  // Inputs State matching Excel Sheet (Image 1)
  const [spHeat, setSpHeat]   = useState('1');      // SP (Kcal/°C)
  const [volumeV, setVolumeV] = useState('1000');   // V (Lts)
  const [tempT1, setTempT1]   = useState('20');     // T1 (°C)
  const [tempT2, setTempT2]   = useState('55');     // T2 (°C)
  const [hoursHT, setHoursHT] = useState('8');      // HT (Hrs)
  const [error, setError]     = useState('');

  // Calculations
  const calcResult = useMemo(() => {
    const SP = parseFloat(spHeat) || 1;
    const V  = parseFloat(volumeV) || 0;
    const T1 = parseFloat(tempT1) || 0;
    const T2 = parseFloat(tempT2) || 0;
    const HT = parseFloat(hoursHT) || 1;

    const deltaT = Math.max(0, T2 - T1);
    const totalKcal = SP * V * deltaT;
    const totalKWH  = totalKcal / 860;
    const requiredQ = HT > 0 ? totalKWH / HT : 0;

    if (V <= 0 || HT <= 0 || T2 <= T1) {
      return null;
    }

    const commProducts = PRODUCTS.filter(p => p.category === 'commercial' || p.category === 'domestic' || p.category === 'high-temp')
      .sort((a, b) => (a.heatingCapacityKW || parseFloat(a.capacity)) - (b.heatingCapacityKW || parseFloat(b.capacity)));

    const singleModel = commProducts.find(
      p => (p.heatingCapacityKW || parseFloat(p.capacity)) >= requiredQ
    ) || commProducts[commProducts.length - 1];

    const halfReq = requiredQ / 2;
    const modModel = commProducts.find(
      p => (p.heatingCapacityKW || parseFloat(p.capacity)) >= halfReq
    ) || commProducts[0];

    const cascadeModel = commProducts.find(
      p => (p.heatingCapacityKW || parseFloat(p.capacity)) >= requiredQ * 1.25
    ) || commProducts[commProducts.length - 1];

    const options = [
      {
        id: 'single',
        title: 'Nearest Upper Single Model',
        badge: 'Single Unit',
        badgeColor: '#0B7A3E',
        strategy: 'SINGLE UNIT SYSTEM (DIRECT LOAD)',
        model: singleModel,
        unitsConfig: '1 Unit Direct System',
        totalOutputKW: singleModel?.heatingCapacityKW || parseFloat(singleModel?.capacity || 20),
        inputKW: singleModel?.heatingInputPowerKW || 4.1,
        cop: singleModel?.cop || '4.40',
      },
      {
        id: 'modular',
        title: 'Modular Multi-Unit System',
        badge: 'Modular N-Unit',
        badgeColor: '#0288D1',
        strategy: 'DUAL STAGE MODULAR SYSTEM',
        model: modModel,
        unitsConfig: '2 Units in Parallel',
        totalOutputKW: ((modModel?.heatingCapacityKW || parseFloat(modModel?.capacity || 12)) * 2).toFixed(1),
        inputKW: ((modModel?.heatingInputPowerKW || 2.5) * 2).toFixed(1),
        cop: modModel?.cop || '4.50',
      },
      {
        id: 'cascade',
        title: 'N+1 Redundant Commercial System',
        badge: 'N+1 Redundant',
        badgeColor: '#E65100',
        strategy: 'HIGH CAPACITY CASCADE SYSTEM',
        model: cascadeModel,
        unitsConfig: '1 Active + 1 Standby Unit',
        totalOutputKW: cascadeModel?.heatingCapacityKW || parseFloat(cascadeModel?.capacity || 38),
        inputKW: cascadeModel?.heatingInputPowerKW || 8.0,
        cop: cascadeModel?.cop || '4.60',
      },
    ];

    return {
      deltaT,
      totalKcal,
      totalKWH,
      requiredQ: parseFloat(requiredQ.toFixed(2)),
      options,
      singleModel,
    };
  }, [spHeat, volumeV, tempT1, tempT2, hoursHT]);

  const handleNextStep = () => {
    if (currentStep === 0) {
      if (!calcResult) {
        setError('Please check volume, heating hours, and target temperatures.');
        return;
      }
      setError('');
      setCurrentStep(1);
    } else if (currentStep === 1) {
      setCurrentStep(2);
    } else {
      const activeOpt = calcResult?.options?.find(o => o.id === selectedOptionId) || calcResult?.options?.[0];
      navigation.navigate('ResultScreen', {
        calcResult: {
          ...calcResult,
          recommendedModel: activeOpt?.model || calcResult.singleModel,
          type: 'commercial',
        },
        type: 'commercial',
      });
    }
  };

  const handlePrevStep = () => {
    setError('');
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      navigation.goBack();
    }
  };

  const handleStepPress = (stepIdx) => {
    if (stepIdx > 0 && !calcResult) {
      setError('Please provide valid parameters in Step 1 first.');
      return;
    }
    setError('');
    setCurrentStep(stepIdx);
  };

  const toggleExpandCard = (optId) => {
    setSelectedOptionId(optId);
    setExpandedCardId(expandedCardId === optId ? null : optId);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight, paddingTop: safeTopPadding }]}>
          <TouchableOpacity onPress={handlePrevStep} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Commercial Heat Pump Sizing</Text>
            <Text style={[styles.headerSubtitle, { color: colors.primary }]}>
              Step {currentStep + 1} of 3: {STEPS[currentStep]}
            </Text>
          </View>
          <TouchableOpacity style={styles.downloadIconBtn} onPress={() => navigation.navigate('DownloadsScreen')}>
            <MaterialCommunityIcons name="folder-download-outline" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <StepIndicator steps={STEPS} currentStep={currentStep} onStepPress={handleStepPress} />

          {error ? (
            <View style={[styles.errorBanner, { backgroundColor: '#FFEBEE', borderColor: '#FFCDD2' }]}>
              <MaterialCommunityIcons name="alert-circle-outline" size={18} color="#C62828" />
              <Text style={[styles.errorText, { color: '#C62828' }]}>{error}</Text>
            </View>
          ) : null}

          {/* 🟢 STEP 1: BASIC INPUTS */}
          {currentStep === 0 && (
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBg, { backgroundColor: '#FFF3E0' }]}>
                  <MaterialCommunityIcons name="calculator-variant-outline" size={20} color="#E65100" />
                </View>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Commercial Sizing Parameters</Text>
              </View>

              <FormInput
                label="Volume of Water to be Heated"
                placeholder="e.g. 1000"
                unit="liters/day"
                value={volumeV}
                onChangeText={setVolumeV}
                keyboardType="numeric"
              />

              <FormInput
                label="Heating Time Per Day"
                placeholder="e.g. 8"
                unit="hours"
                value={hoursHT}
                onChangeText={setHoursHT}
                keyboardType="numeric"
              />

              <View style={styles.inputGrid}>
                <View style={styles.halfWidth}>
                  <FormInput
                    label="Cold Water Temp (T1)"
                    placeholder="e.g. 20"
                    unit="°C"
                    value={tempT1}
                    onChangeText={setTempT1}
                    keyboardType="numeric"
                  />
                </View>
                <View style={styles.halfWidth}>
                  <FormInput
                    label="Hot Water Temp (T2)"
                    placeholder="e.g. 55"
                    unit="°C"
                    value={tempT2}
                    onChangeText={setTempT2}
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <FormInput
                label="Specific Heat of Water (SP)"
                placeholder="e.g. 1"
                unit="Kcal/K°C"
                value={spHeat}
                onChangeText={setSpHeat}
                keyboardType="numeric"
              />
            </View>
          )}

          {/* 🟡 STEP 2: CALCULATIONS */}
          {currentStep === 1 && (
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBg, { backgroundColor: '#E3F2FD' }]}>
                  <MaterialCommunityIcons name="calculator" size={20} color="#1565C0" />
                </View>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Calculated Energy & Heating Load</Text>
              </View>

              {calcResult ? (
                <>
                  <View style={styles.calcGrid}>
                    <View style={[styles.calcBox, { backgroundColor: colors.primarySurface }]}>
                      <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>Total Water</Text>
                      <Text style={[styles.calcValue, { color: colors.text }]}>{parseFloat(volumeV).toLocaleString()} L</Text>
                    </View>

                    <View style={[styles.calcBox, { backgroundColor: colors.primarySurface }]}>
                      <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>Heating Window</Text>
                      <Text style={[styles.calcValue, { color: colors.text }]}>{hoursHT} Hours</Text>
                    </View>

                    <View style={[styles.calcBox, { backgroundColor: colors.primarySurface }]}>
                      <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>Temp Rise (ΔT)</Text>
                      <Text style={[styles.calcValue, { color: colors.primary }]}>{calcResult.deltaT} °C</Text>
                    </View>

                    <View style={[styles.calcBox, { backgroundColor: colors.primarySurface }]}>
                      <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>Total Energy</Text>
                      <Text style={[styles.calcValue, { color: colors.text }]}>{calcResult.totalKcal.toLocaleString()} Kcal</Text>
                    </View>
                  </View>

                  <View style={[styles.energyBanner, { backgroundColor: '#E8F5E9', borderColor: '#C8E6C9' }]}>
                    <View style={styles.energyItem}>
                      <Text style={styles.energyLabel}>Net Load (Q1)</Text>
                      <Text style={styles.energyValue}>{calcResult.totalKWH.toFixed(2)} kW·h</Text>
                    </View>
                    <View style={styles.energyDivider} />
                    <View style={styles.energyItem}>
                      <Text style={styles.energyLabel}>Required Capacity (Q)</Text>
                      <Text style={[styles.energyValue, { color: '#0B7A3E' }]}>{calcResult.requiredQ} kW</Text>
                    </View>
                  </View>
                </>
              ) : null}
            </View>
          )}

          {/* 🔵 STEP 3: SYSTEM RECOMMENDATIONS */}
          {currentStep === 2 && calcResult && (
            <View style={{ gap: 16 }}>
              {calcResult.options?.map((opt, idx) => {
                const isSelected = selectedOptionId === opt.id || (!selectedOptionId && idx === 0);

                return (
                  <View
                    key={opt.id}
                    style={[
                      styles.card,
                      {
                        backgroundColor: colors.card,
                        borderColor: isSelected ? '#0B7A3E' : colors.borderLight,
                        borderWidth: isSelected ? 2 : 1,
                      },
                    ]}
                  >
                    <TouchableOpacity
                      activeOpacity={0.88}
                      onPress={() => toggleExpandCard(opt.id)}
                      style={styles.optionHeaderRow}
                    >
                      <View style={styles.optionRadio}>
                        <MaterialCommunityIcons
                          name={isSelected ? 'radiobox-marked' : 'radiobox-blank'}
                          size={22}
                          color={isSelected ? '#0B7A3E' : colors.textSecondary}
                        />
                        <Text style={[styles.optionTitle, { color: colors.text }]}>{opt.title}</Text>
                      </View>
                      <View style={[styles.optionBadge, { backgroundColor: opt.badgeColor + '20' }]}>
                        <Text style={[styles.optionBadgeText, { color: opt.badgeColor }]}>{opt.badge}</Text>
                      </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                      activeOpacity={0.88}
                      onPress={() => navigation.navigate('ProductDetail', { product: opt.model })}
                      style={[styles.modelHeaderCard, { backgroundColor: isSelected ? '#0B7A3E' : '#37474F' }]}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={styles.recommendedTag}>{opt.strategy}</Text>
                        <Text style={styles.modelTitle}>{opt.model?.name || 'Commercial Heat Pump'}</Text>
                        <Text style={styles.modelSub}>{opt.unitsConfig}</Text>
                      </View>
                      <View style={styles.copBadge}>
                        <Text style={styles.copVal}>{opt.totalOutputKW} kW</Text>
                        <Text style={styles.copTxt}>kW Capability</Text>
                      </View>
                    </TouchableOpacity>

                    <View style={{ padding: 12, borderTopWidth: 1, borderTopColor: colors.borderLight, gap: 6 }}>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: 13, color: colors.textSecondary }}>System Specific kW Capability</Text>
                        <Text style={{ fontSize: 13, color: '#0B7A3E', fontWeight: '800' }}>{opt.totalOutputKW} kW Output</Text>
                      </View>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: 13, color: colors.textSecondary }}>Unit Configuration</Text>
                        <Text style={{ fontSize: 13, color: colors.text, fontWeight: '600' }}>{opt.unitsConfig}</Text>
                      </View>
                    </View>
                  </View>
                );
              })}

              {/* Recommendation Reasoning & Analytics View */}
              {(() => {
                const activeOpt = calcResult.options?.find(o => o.id === selectedOptionId) || calcResult.options?.[0];
                const activeModelLPH = activeOpt?.model?.waterOutput?.test1_LPH || Math.round((activeOpt?.totalOutputKW * 860) / 40);
                const activeDailyL = Math.round(activeModelLPH * (parseFloat(hoursHT) || 8));
                return (
                  <RecommendationReasoningView
                    requiredKW={calcResult.requiredQ}
                    installedKW={activeOpt?.totalOutputKW || calcResult.requiredQ}
                    optionTitle={activeOpt?.title || 'Recommended Configuration'}
                    badgeText={activeOpt?.badge || 'Single Unit'}
                    copVal={activeOpt?.cop || '4.40'}
                    calcBreakdown={{
                      totalKcal: calcResult.totalKcal,
                      totalKWH: calcResult.totalKWH,
                      workingHours: hoursHT,
                      requiredWaterLitres: parseFloat(volumeV) || 1000,
                      systemWaterLPH: activeModelLPH,
                      systemDailyWaterL: activeDailyL,
                    }}
                    type="commercial"
                  />
                );
              })()}
            </View>
          )}

          {/* Bottom Action Button Bar */}
          <View style={styles.buttonBar}>
            {currentStep > 0 && (
              <Button title="Back" variant="outline" onPress={handlePrevStep} style={styles.backBtnStyle} />
            )}
            <Button
              title={currentStep === 2 ? 'Generate Engineering Report' : 'View System Recommendation →'}
              onPress={handleNextStep}
              style={{ flex: 1 }}
            />
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    gap: 12,
  },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 17, fontWeight: '700' },
  headerSubtitle: { fontSize: 12, fontWeight: '600', marginTop: 1 },
  downloadIconBtn: { padding: 4 },
  scrollView: { flex: 1 },
  content: { padding: 16, paddingBottom: 60, gap: 16 },
  errorBanner: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 10, borderWidth: 1, gap: 8 },
  errorText: { fontSize: 13, fontWeight: '600' },
  card: { padding: 16, borderRadius: 16, borderWidth: 1, gap: 14 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  sectionIconBg: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  inputGrid: { flexDirection: 'row', gap: 12 },
  halfWidth: { flex: 1 },

  calcGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  calcBox: { width: '48%', padding: 12, borderRadius: 12 },
  calcLabel: { fontSize: 12, fontWeight: '600' },
  calcValue: { fontSize: 18, fontWeight: '800', marginVertical: 4 },
  calcSub: { fontSize: 11, fontStyle: 'italic', color: '#666' },

  energyBanner: { flexDirection: 'row', padding: 14, borderRadius: 14, borderWidth: 1, alignItems: 'center' },
  energyItem: { flex: 1, alignItems: 'center' },
  energyLabel: { fontSize: 12, fontWeight: '700', color: '#1B5E20' },
  energyValue: { fontSize: 18, fontWeight: '900', color: '#0B7A3E', marginVertical: 2 },
  energyFormula: { fontSize: 11, fontStyle: 'italic', color: '#1B5E20' },
  energyDivider: { width: 1, height: 36, backgroundColor: '#C8E6C9' },

  optionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  optionRadio: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  optionTitle: { fontSize: 15, fontWeight: '700' },
  optionBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  optionBadgeText: { fontSize: 11, fontWeight: '700' },

  modelHeaderCard: { flexDirection: 'row', padding: 14, borderRadius: 14, alignItems: 'center' },
  recommendedTag: { fontSize: 10, fontWeight: '800', color: '#C8E6C9', letterSpacing: 0.8 },
  modelTitle: { fontSize: 16, fontWeight: '800', color: '#FFF', marginTop: 2 },
  modelSub: { fontSize: 12, color: '#E8F5E9', marginTop: 2 },
  copBadge: { backgroundColor: '#FFF', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  copVal: { fontSize: 15, fontWeight: '800', color: '#0B7A3E' },
  copTxt: { fontSize: 10, fontWeight: '700', color: '#0B7A3E' },

  buttonBar: { flexDirection: 'row', gap: 12, marginTop: 10 },
  backBtnStyle: { width: 100 },
});
