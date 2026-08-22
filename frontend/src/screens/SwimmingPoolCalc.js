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
  TextInput,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { FormInput, DropdownSelect, StepIndicator, Button, RecommendationReasoningView } from '../components';
import { useTheme } from '../context/ThemeContext';
import { PRODUCTS } from '../data/mockData';

const STEPS = ['Basic Inputs', 'Calculations', 'System Recommendation'];

// Ambient Temperature Heat Loss Table (f in kW/m2)
const HEAT_LOSS_TABLE = {
  5:  { outdoor: 1.256, indoor: 0.651 },
  10: { outdoor: 1.163, indoor: 0.605 },
  15: { outdoor: 1.070, indoor: 0.558 },
  20: { outdoor: 0.953, indoor: 0.512 },
  25: { outdoor: 0.814, indoor: 0.419 },
  26: { outdoor: 0.791, indoor: 0.407 },
  27: { outdoor: 0.756, indoor: 0.384 },
  28: { outdoor: 0.721, indoor: 0.372 },
  29: { outdoor: 0.686, indoor: 0.349 },
  30: { outdoor: 0.639, indoor: 0.325 },
};

const AMBIENT_OPTIONS = [
  { label: '5°C (Winter Peak Cold)', value: '5' },
  { label: '10°C (Cold Climate)', value: '10' },
  { label: '15°C (Cool Standard)', value: '15' },
  { label: '20°C (Moderate Temp)', value: '20' },
  { label: '25°C (Warm Standard)', value: '25' },
  { label: '28°C (Standard Pool Ambient)', value: '28' },
  { label: '30°C (Tropical Summer)', value: '30' },
];

export default function SwimmingPoolCalc({ navigation }) {
  const { colors } = useTheme();
  const safeTopPadding = Platform.OS === 'ios' ? 44 : (StatusBar.currentHeight || 24) + 8;

  // Step State
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState('single');
  const [expandedCardId, setExpandedCardId] = useState('single');

  // Inputs State
  const [poolLength, setPoolLength] = useState('9.1');
  const [poolWidth, setPoolWidth]   = useState('9.1');
  const [poolVolume, setPoolVolume] = useState('100');
  const [isOutdoor, setIsOutdoor]   = useState(true);
  const [ambientTemp, setAmbientTemp] = useState('28');
  const [waterPercentB, setWaterPercentB] = useState('5');
  const [reqTempT2, setReqTempT2] = useState('28');
  const [inputTempT1, setInputTempT1] = useState('15');
  const [error, setError] = useState('');

  // Step 2 & 3 Calculations
  const calcResult = useMemo(() => {
    const L = parseFloat(poolLength) || 0;
    const W = parseFloat(poolWidth) || 0;
    const surfaceArea = parseFloat((L * W).toFixed(2));
    const V = parseFloat(poolVolume) || 0;
    const B = (parseFloat(waterPercentB) || 0) / 100;
    const T2 = parseFloat(reqTempT2) || 28;
    const T1 = parseFloat(inputTempT1) || 15;
    const deltaT = Math.max(0, T2 - T1);

    if (surfaceArea <= 0 || V <= 0 || T2 <= T1) {
      return null;
    }

    const ambVal = parseInt(ambientTemp) || 28;
    const lookup = HEAT_LOSS_TABLE[ambVal] || HEAT_LOSS_TABLE[28];
    const fFactor = isOutdoor ? lookup.outdoor : lookup.indoor;

    // Method 1
    const Q1 = surfaceArea * fFactor;
    const Q2 = ((V * B * (1000 / 24)) * deltaT) / 860;
    const totalQ1Q2 = Q1 + Q2;

    // Method 2
    const Q3 = (V * deltaT * (1000 / 860)) / 48;

    // Required Heating Load (kW)
    const requiredKW = parseFloat(Math.max(totalQ1Q2, Q3).toFixed(2));

    // First Heating Time (FH)
    const FH = parseFloat(((4200 * V * deltaT) / 86400).toFixed(2));

    // Swimming Pool Products
    const poolProducts = PRODUCTS.filter(p => p.category === 'swimming-pool')
      .sort((a, b) => (a.heatingCapacityKW || parseFloat(a.capacity)) - (b.heatingCapacityKW || parseFloat(b.capacity)));

    // Single Unit Match
    const singleModel = poolProducts.find(
      p => (p.heatingCapacityKW || parseFloat(p.capacity)) >= requiredKW
    ) || poolProducts[poolProducts.length - 1];

    // Modular Match (2 units)
    const halfReq = requiredKW / 2;
    const modModel = poolProducts.find(
      p => (p.heatingCapacityKW || parseFloat(p.capacity)) >= halfReq
    ) || poolProducts[0];

    // Commercial High Capacity Match
    const cascadeModel = poolProducts.find(
      p => (p.heatingCapacityKW || parseFloat(p.capacity)) >= requiredKW * 1.25
    ) || poolProducts[poolProducts.length - 1];

    const options = [
      {
        id: 'single',
        title: 'Nearest Upper Single Unit Model',
        badge: 'Single Unit',
        badgeColor: '#0B7A3E',
        strategy: 'SINGLE UNIT SYSTEM (DIRECT POOL LOAD)',
        model: singleModel,
        unitsConfig: '1 Unit Direct Installation',
        totalOutputKW: singleModel?.heatingCapacityKW || parseFloat(singleModel?.capacity || 35),
        inputKW: singleModel?.heatingInputPowerKW || 6.1,
        waterFlow: singleModel?.waterFlowM3H || 9.5,
        pipeSize: singleModel?.waterPipeSize || 'Ø50 mm',
        noiseLevel: singleModel?.noiseLevel || '≤58 dB(A)',
        cop: singleModel?.cop || '5.60',
      },
      {
        id: 'modular',
        title: 'Modular Dual-Unit System',
        badge: 'Dual Modular',
        badgeColor: '#0288D1',
        strategy: 'DUAL STAGE MODULAR SYSTEM (50% STAGE CONTROL)',
        model: modModel,
        unitsConfig: '2 Units in Parallel',
        totalOutputKW: ((modModel?.heatingCapacityKW || parseFloat(modModel?.capacity || 20)) * 2).toFixed(1),
        inputKW: ((modModel?.heatingInputPowerKW || 4.0) * 2).toFixed(1),
        waterFlow: ((modModel?.waterFlowM3H || 6.5) * 2).toFixed(1),
        pipeSize: modModel?.waterPipeSize || 'Ø63 mm',
        noiseLevel: modModel?.noiseLevel || '≤60 dB(A)',
        cop: modModel?.cop || '5.70',
      },
      {
        id: 'cascade',
        title: 'Commercial Heavy Duty Cascade Model',
        badge: 'Heavy Duty',
        badgeColor: '#E65100',
        strategy: 'HIGH CAPACITY CASCADE SYSTEM (EXTRA MARGIN)',
        model: cascadeModel,
        unitsConfig: '1 Commercial Cascade Unit',
        totalOutputKW: cascadeModel?.heatingCapacityKW || parseFloat(cascadeModel?.capacity || 90),
        inputKW: cascadeModel?.heatingInputPowerKW || 16.0,
        waterFlow: cascadeModel?.waterFlowM3H || 24.0,
        pipeSize: cascadeModel?.waterPipeSize || 'Ø75 mm',
        noiseLevel: cascadeModel?.noiseLevel || '≤68 dB(A)',
        cop: cascadeModel?.cop || '5.75',
      },
    ];

    return {
      surfaceArea,
      fFactor,
      Q1: parseFloat(Q1.toFixed(2)),
      Q2: parseFloat(Q2.toFixed(2)),
      totalQ1Q2: parseFloat(totalQ1Q2.toFixed(2)),
      Q3: parseFloat(Q3.toFixed(2)),
      requiredKW,
      FH,
      options,
      singleModel,
    };
  }, [poolLength, poolWidth, poolVolume, isOutdoor, ambientTemp, waterPercentB, reqTempT2, inputTempT1]);

  const handleNextStep = () => {
    if (currentStep === 0) {
      if (!calcResult) {
        setError('Please check pool dimensions and target temperatures.');
        return;
      }
      setError('');
      setCurrentStep(1);
    } else if (currentStep === 1) {
      setCurrentStep(2);
    } else {
      // Step 3 -> Navigate to ResultScreen
      const activeOpt = calcResult?.options?.find(o => o.id === selectedOptionId) || calcResult?.options?.[0];
      navigation.navigate('ResultScreen', {
        calcResult: {
          ...calcResult,
          recommendedModel: activeOpt?.model || calcResult.singleModel,
          type: 'swimming-pool',
        },
        type: 'swimming-pool',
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
      setError('Please provide valid pool dimensions and temperatures in Step 1.');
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
            <Text style={[styles.headerTitle, { color: colors.text }]}>Swimming Pool Heat Pump Sizing</Text>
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
                <View style={[styles.sectionIconBg, { backgroundColor: '#E0F2F1' }]}>
                  <MaterialCommunityIcons name="pool" size={20} color="#00897B" />
                </View>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Swimming Pool Parameters</Text>
              </View>

              <View style={styles.inputGrid}>
                <View style={styles.halfWidth}>
                  <FormInput
                    label="Pool Length"
                    placeholder="e.g. 9.1"
                    unit="m"
                    value={poolLength}
                    onChangeText={setPoolLength}
                    keyboardType="numeric"
                  />
                </View>
                <View style={styles.halfWidth}>
                  <FormInput
                    label="Pool Width"
                    placeholder="e.g. 9.1"
                    unit="m"
                    value={poolWidth}
                    onChangeText={setPoolWidth}
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <FormInput
                label="Pool Volume"
                placeholder="e.g. 100"
                unit="m³"
                value={poolVolume}
                onChangeText={setPoolVolume}
                keyboardType="numeric"
              />

              <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Pool Environment</Text>
              <View style={styles.toggleRow}>
                <TouchableOpacity
                  style={[styles.toggleBtn, isOutdoor && { backgroundColor: colors.primary, borderColor: colors.primary }]}
                  onPress={() => setIsOutdoor(true)}
                >
                  <MaterialCommunityIcons name="weather-sunny" size={16} color={isOutdoor ? '#FFF' : colors.textSecondary} />
                  <Text style={[styles.toggleBtnText, { color: isOutdoor ? '#FFF' : colors.textSecondary }]}>Outdoor Pool</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.toggleBtn, !isOutdoor && { backgroundColor: colors.primary, borderColor: colors.primary }]}
                  onPress={() => setIsOutdoor(false)}
                >
                  <MaterialCommunityIcons name="home-roof" size={16} color={!isOutdoor ? '#FFF' : colors.textSecondary} />
                  <Text style={[styles.toggleBtnText, { color: !isOutdoor ? '#FFF' : colors.textSecondary }]}>Indoor Pool</Text>
                </TouchableOpacity>
              </View>

              <DropdownSelect
                label="Ambient Temperature Lookup"
                options={AMBIENT_OPTIONS}
                selectedValue={ambientTemp}
                onValueChange={setAmbientTemp}
              />

              <View style={styles.inputGrid}>
                <View style={styles.halfWidth}>
                  <FormInput
                    label="Input Temp (T1)"
                    placeholder="e.g. 15"
                    unit="°C"
                    value={inputTempT1}
                    onChangeText={setInputTempT1}
                    keyboardType="numeric"
                  />
                </View>
                <View style={styles.halfWidth}>
                  <FormInput
                    label="Req Temp (T2)"
                    placeholder="e.g. 28"
                    unit="°C"
                    value={reqTempT2}
                    onChangeText={setReqTempT2}
                    keyboardType="numeric"
                  />
                </View>
              </View>
            </View>
          )}

          {/* 🟡 STEP 2: CALCULATIONS */}
          {currentStep === 1 && (
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBg, { backgroundColor: '#FFF3E0' }]}>
                  <MaterialCommunityIcons name="calculator" size={20} color="#FF9800" />
                </View>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Calculated Pool Energy & Heating Load</Text>
              </View>

              {calcResult ? (
                <>
                  <View style={styles.calcGrid}>
                    <View style={[styles.calcBox, { backgroundColor: colors.primarySurface }]}>
                      <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>Pool Surface Area</Text>
                      <Text style={[styles.calcValue, { color: colors.text }]}>{calcResult.surfaceArea} m²</Text>
                    </View>

                    <View style={[styles.calcBox, { backgroundColor: colors.primarySurface }]}>
                      <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>Heat Loss Factor (f)</Text>
                      <Text style={[styles.calcValue, { color: colors.text }]}>{calcResult.fFactor} kW/m²</Text>
                    </View>

                    <View style={[styles.calcBox, { backgroundColor: colors.primarySurface }]}>
                      <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>Surface Loss (Q1)</Text>
                      <Text style={[styles.calcValue, { color: colors.primary }]}>{calcResult.Q1} kW/h</Text>
                    </View>

                    <View style={[styles.calcBox, { backgroundColor: colors.primarySurface }]}>
                      <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>Supply Loss (Q2)</Text>
                      <Text style={[styles.calcValue, { color: colors.text }]}>{calcResult.Q2} kW/h</Text>
                    </View>
                  </View>

                  <View style={[styles.energyBanner, { backgroundColor: '#E0F2F1', borderColor: '#B2DFDB' }]}>
                    <View style={styles.energyItem}>
                      <Text style={styles.energyLabel}>Method 1 Total Load (Q1+Q2)</Text>
                      <Text style={styles.energyValue}>{calcResult.totalQ1Q2} kW/h</Text>
                    </View>
                    <View style={styles.energyDivider} />
                    <View style={styles.energyItem}>
                      <Text style={styles.energyLabel}>Required Heating Load</Text>
                      <Text style={[styles.energyValue, { color: '#00695C' }]}>{calcResult.requiredKW} kW</Text>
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
                const isExpanded = expandedCardId === opt.id;

                return (
                  <View
                    key={opt.id}
                    style={[
                      styles.card,
                      {
                        backgroundColor: colors.card,
                        borderColor: isSelected ? colors.primary : colors.borderLight,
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
                          color={isSelected ? colors.primary : colors.textSecondary}
                        />
                        <Text style={[styles.optionTitle, { color: colors.text }]}>{opt.title}</Text>
                      </View>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <View style={[styles.optionBadge, { backgroundColor: opt.badgeColor + '20' }]}>
                          <Text style={[styles.optionBadgeText, { color: opt.badgeColor }]}>{opt.badge}</Text>
                        </View>
                        <MaterialCommunityIcons name={isExpanded ? 'chevron-up' : 'chevron-down'} size={22} color={colors.textSecondary} />
                      </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                      activeOpacity={0.88}
                      onPress={() => navigation.navigate('ProductDetail', { product: opt.model })}
                      style={[styles.modelHeaderCard, { backgroundColor: isSelected ? '#00695C' : '#37474F' }]}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={styles.recommendedTag}>{opt.strategy}</Text>
                        <Text style={styles.modelTitle}>{opt.model?.name || 'VCSP Heat Pump'}</Text>
                        <Text style={styles.modelSub}>{opt.unitsConfig}</Text>
                      </View>
                      <View style={styles.copBadge}>
                        <Text style={styles.copVal}>{opt.totalOutputKW} kW</Text>
                        <Text style={styles.copTxt}>kW Capability</Text>
                      </View>
                    </TouchableOpacity>

                    <View style={styles.specTable}>
                      <View style={styles.specRow}>
                        <Text style={[styles.specLabel, { color: colors.textSecondary }]}>System Specific kW Capability</Text>
                        <Text style={[styles.specValue, { color: '#00695C', fontWeight: '800' }]}>{opt.totalOutputKW} kW Output</Text>
                      </View>
                      <View style={styles.specRow}>
                        <Text style={[styles.specLabel, { color: colors.textSecondary }]}>COP Efficiency</Text>
                        <Text style={[styles.specValue, { color: colors.primary, fontWeight: '700' }]}>COP {opt.cop}</Text>
                      </View>
                      <View style={styles.specRow}>
                        <Text style={[styles.specLabel, { color: colors.textSecondary }]}>Water Circulation</Text>
                        <Text style={[styles.specValue, { color: colors.text }]}>{opt.waterFlow} m³/h</Text>
                      </View>
                      <View style={[styles.specRow, { borderBottomWidth: 0 }]}>
                        <Text style={[styles.specLabel, { color: colors.textSecondary }]}>Heat Exchanger</Text>
                        <Text style={[styles.specValue, { color: colors.text }]}>Titanium in PVC</Text>
                      </View>
                    </View>
                  </View>
                );
              })}

              {/* Recommendation Reasoning & Analytics View */}
              {(() => {
                const activeOpt = calcResult.options?.find(o => o.id === selectedOptionId) || calcResult.options?.[0];
                return (
                  <RecommendationReasoningView
                    requiredKW={calcResult.requiredKW}
                    installedKW={activeOpt?.totalOutputKW || calcResult.requiredKW}
                    optionTitle={activeOpt?.title || 'Recommended Configuration'}
                    badgeText={activeOpt?.badge || 'Single Unit'}
                    copVal={activeOpt?.cop || '5.60'}
                    calcBreakdown={{
                      totalKcal: (calcResult.Q1 + calcResult.Q2) * 860,
                      totalKWH: (calcResult.Q1 + calcResult.Q2) * 24,
                      workingHours: 24,
                      requiredWaterLitres: parseFloat(poolVolume) || 100,
                      systemWaterLPH: Math.round((activeOpt?.waterFlow || 9.5) * 1000),
                      systemDailyWaterL: Math.round((activeOpt?.waterFlow || 9.5) * 24),
                    }}
                    type="pool"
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
  fieldLabel: { fontSize: 13, fontWeight: '600', marginBottom: 6 },
  toggleRow: { flexDirection: 'row', gap: 10 },
  toggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CCC',
    gap: 6,
  },
  toggleBtnText: { fontSize: 13, fontWeight: '600' },

  calcGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  calcBox: { width: '48%', padding: 12, borderRadius: 12 },
  calcLabel: { fontSize: 12, fontWeight: '600' },
  calcValue: { fontSize: 18, fontWeight: '800', marginVertical: 4 },
  calcSub: { fontSize: 11, fontStyle: 'italic', color: '#666' },

  energyBanner: { flexDirection: 'row', padding: 14, borderRadius: 14, borderWidth: 1, alignItems: 'center' },
  energyItem: { flex: 1, alignItems: 'center' },
  energyLabel: { fontSize: 12, fontWeight: '700', color: '#004D40' },
  energyValue: { fontSize: 18, fontWeight: '900', color: '#00695C', marginVertical: 2 },
  energyFormula: { fontSize: 11, fontStyle: 'italic', color: '#004D40' },
  energyDivider: { width: 1, height: 36, backgroundColor: '#B2DFDB' },

  optionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  optionRadio: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  optionTitle: { fontSize: 15, fontWeight: '700' },
  optionBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  optionBadgeText: { fontSize: 11, fontWeight: '700' },

  modelHeaderCard: { flexDirection: 'row', padding: 14, borderRadius: 14, alignItems: 'center' },
  recommendedTag: { fontSize: 10, fontWeight: '800', color: '#A7F3D0', letterSpacing: 0.8 },
  modelTitle: { fontSize: 16, fontWeight: '800', color: '#FFF', marginTop: 2 },
  modelSub: { fontSize: 12, color: '#E0F2F1', marginTop: 2 },
  copBadge: { backgroundColor: '#FFF', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  copVal: { fontSize: 15, fontWeight: '800', color: '#00695C' },
  copTxt: { fontSize: 10, fontWeight: '700', color: '#00695C' },

  specTable: { borderWidth: 1, borderColor: '#EEE', borderRadius: 10, paddingHorizontal: 12 },
  specRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  specLabel: { fontSize: 13 },
  specValue: { fontSize: 13, fontWeight: '600' },

  buttonBar: { flexDirection: 'row', gap: 12, marginTop: 10 },
  backBtnStyle: { width: 100 },
});
