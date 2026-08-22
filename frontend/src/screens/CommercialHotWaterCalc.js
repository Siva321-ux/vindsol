import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  KeyboardAvoidingView, Platform, StatusBar,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme/theme';
import { calculateCommercialCapacity } from '../data/mockData';
import { FormInput, DropdownSelect, StepIndicator, Button, RecommendationReasoningView } from '../components';
import { useTheme } from '../context/ThemeContext';
import { useReports } from '../context/ReportsContext';
import { exportCommercialPDF } from '../services/pdfGenerator';

const DIVERSITY_OPTIONS = [
  { label: '70% (Standard Commercial)', value: '70' },
  { label: '75% (Medium Peak)', value: '75' },
  { label: '80% (High Peak Demand)', value: '80' },
];

const WORKING_HOURS_OPTIONS = [
  { label: '5 Hours (Fast Recovery)', value: '5' },
  { label: '6 Hours (Optimal Speed)', value: '6' },
  { label: '7 Hours (Standard)', value: '7' },
  { label: '7.5 Hours (Eco Standard)', value: '7.5' },
];

const STEPS = ['Basic Inputs', 'Calculations', 'System Recommendation'];

export default function CommercialHotWaterCalc({ navigation }) {
  const safeTopPadding = Platform.OS === 'ios' ? 44 : (StatusBar.currentHeight || 24) + 8;

  // Step State
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState('modular-n1');
  const [expandedCardId, setExpandedCardId] = useState('modular-n1');

  // Inputs State
  const [flats, setFlats] = useState('266');
  const [occupancyPerFlat, setOccupancyPerFlat] = useState('2');
  const [waterPerPerson, setWaterPerPerson] = useState('40');
  const [diversityFactor, setDiversityFactor] = useState('70');
  const [workingHours, setWorkingHours] = useState('7.5');
  const [coldWaterTemp, setColdWaterTemp] = useState('11');
  const [hotWaterTemp, setHotWaterTemp] = useState('60');
  const [error, setError] = useState('');
  const { colors } = useTheme();
  const { saveReport } = useReports();

  // Calculation Result
  const calcResult = useMemo(() => {
    const f = parseFloat(flats);
    const o = parseFloat(occupancyPerFlat);
    const w = parseFloat(waterPerPerson);
    const d = parseFloat(diversityFactor);
    const h = parseFloat(workingHours);
    const tc = parseFloat(coldWaterTemp);
    const th = parseFloat(hotWaterTemp);

    if (!f || !o || !w || !d || !h || isNaN(tc) || isNaN(th) || th <= tc || h <= 0) {
      return null;
    }

    return calculateCommercialCapacity({
      flats: f,
      occupancyPerFlat: o,
      waterPerPerson: w,
      diversityFactor: d,
      workingHours: h,
      coldWaterTemp: tc,
      hotWaterTemp: th,
    });
  }, [flats, occupancyPerFlat, waterPerPerson, diversityFactor, workingHours, coldWaterTemp, hotWaterTemp]);

  React.useEffect(() => {
    if (calcResult) {
      saveReport(calcResult);
    }
  }, [calcResult]);

  const validateStep0 = () => {
    setError('');
    if (!calcResult) {
      setError('Please fill all input fields correctly. Hot water temperature must be greater than cold water temperature.');
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    if (currentStep === 0) {
      if (!validateStep0()) return;
      setCurrentStep(1);
    } else if (currentStep === 1) {
      setCurrentStep(2);
    } else {
      // Step 2 -> Navigate to full ResultScreen
      const activeOption = calcResult?.allRecommendations?.find((o) => o.id === selectedOptionId) || calcResult?.allRecommendations?.[0];
      navigation.navigate('ResultScreen', {
        calcResult: {
          ...calcResult,
          recommendedModel: activeOption?.model || calcResult.recommendedModel,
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
      setError('Please complete valid inputs first before viewing calculations.');
      return;
    }
    setError('');
    setCurrentStep(stepIdx);
  };

  const toggleExpandCard = (optId) => {
    setSelectedOptionId(optId);
    setExpandedCardId(expandedCardId === optId ? null : optId);
  };

  const openProductDetail = (model) => {
    if (model) {
      navigation.navigate('ProductDetail', { product: model });
    }
  };

  const openRecommendationDetail = (opt) => {
    setSelectedOptionId(opt.id);
    navigation.navigate('RecommendationDetail', {
      option: opt,
      calcResult,
    });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Header with Safe Area Top Padding & Direct Access Downloads Icon */}
        <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight, paddingTop: safeTopPadding }]}>
          <TouchableOpacity onPress={handlePrevStep} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Commercial Heat Pump Sizing</Text>
            <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
              Step {currentStep + 1} of 3: {STEPS[currentStep]}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.downloadIconBtn}
            onPress={() => navigation.navigate('DownloadsScreen')}
          >
            <MaterialCommunityIcons name="folder-download-outline" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {/* Interactive Step Indicator */}
          <StepIndicator
            steps={STEPS}
            currentStep={currentStep}
            onStepPress={handleStepPress}
          />

          {/* 🟢 STEP 1: USER INPUTS */}
          {currentStep === 0 && (
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBg, { backgroundColor: '#E8F5E9' }]}>
                  <MaterialCommunityIcons name="pencil-box-outline" size={20} color="#0B7A3E" />
                </View>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Commercial Sizing Parameters</Text>
              </View>

              <View style={styles.inputGrid}>
                <View style={styles.halfWidth}>
                  <FormInput
                    label="Number of Flats"
                    placeholder="e.g. 266"
                    unit="flats"
                    value={flats}
                    onChangeText={setFlats}
                    keyboardType="numeric"
                  />
                </View>
                <View style={styles.halfWidth}>
                  <FormInput
                    label="Occupancy per Flat"
                    placeholder="e.g. 2"
                    unit="persons"
                    value={occupancyPerFlat}
                    onChangeText={setOccupancyPerFlat}
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <FormInput
                label="Water Consumption per Person"
                placeholder="e.g. 40"
                unit="liters/day"
                value={waterPerPerson}
                onChangeText={setWaterPerPerson}
                keyboardType="numeric"
              />

              <DropdownSelect
                label="Diversity Factor (%)"
                options={DIVERSITY_OPTIONS}
                selectedValue={diversityFactor}
                onValueChange={setDiversityFactor}
              />

              <DropdownSelect
                label="Working Hours (Daily Heating Window)"
                options={WORKING_HOURS_OPTIONS}
                selectedValue={workingHours}
                onValueChange={setWorkingHours}
              />

              <View style={styles.inputGrid}>
                <View style={styles.halfWidth}>
                  <FormInput
                    label="Cold Water Temp"
                    placeholder="e.g. 11"
                    unit="°C"
                    value={coldWaterTemp}
                    onChangeText={setColdWaterTemp}
                    keyboardType="numeric"
                  />
                </View>
                <View style={styles.halfWidth}>
                  <FormInput
                    label="Hot Water Temp"
                    placeholder="e.g. 60"
                    unit="°C"
                    value={hotWaterTemp}
                    onChangeText={setHotWaterTemp}
                    keyboardType="numeric"
                  />
                </View>
              </View>
            </View>
          )}

          {/* 🟡 STEP 2: AUTO CALCULATED FIELDS */}
          {currentStep === 1 && (
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBg, { backgroundColor: '#FFF3E0' }]}>
                  <MaterialCommunityIcons name="calculator" size={20} color="#FF9800" />
                </View>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Calculated Energy & Heating Load</Text>
              </View>

              {calcResult ? (
                <>
                  <View style={styles.calcGrid}>
                    <View style={[styles.calcBox, { backgroundColor: colors.primarySurface }]}>
                      <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>Total Occupants</Text>
                      <Text style={[styles.calcValue, { color: colors.text }]}>{calcResult.totalOccupants.toLocaleString()}</Text>
                    </View>

                    <View style={[styles.calcBox, { backgroundColor: colors.primarySurface }]}>
                      <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>Total Water</Text>
                      <Text style={[styles.calcValue, { color: colors.text }]}>{calcResult.totalWaterRequirement.toLocaleString()} L</Text>
                    </View>

                    <View style={[styles.calcBox, { backgroundColor: colors.primarySurface }]}>
                      <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>Diversified Demand</Text>
                      <Text style={[styles.calcValue, { color: colors.primary }]}>{calcResult.diversifiedDemand.toLocaleString()} L</Text>
                    </View>

                    <View style={[styles.calcBox, { backgroundColor: colors.primarySurface }]}>
                      <Text style={[styles.calcLabel, { color: colors.textSecondary }]}>Temp Rise (ΔT)</Text>
                      <Text style={[styles.calcValue, { color: colors.text }]}>{calcResult.deltaT} °C</Text>
                    </View>
                  </View>

                  <View style={[styles.energyBanner, { backgroundColor: '#E3F2FD', borderColor: '#BBDEFB' }]}>
                    <View style={styles.energyItem}>
                      <Text style={styles.energyLabel}>Energy Required</Text>
                      <Text style={styles.energyValue}>{calcResult.energyKcalHr.toLocaleString()} kcal/hr</Text>
                    </View>
                    <View style={styles.energyDivider} />
                    <View style={styles.energyItem}>
                      <Text style={styles.energyLabel}>Equivalent Energy</Text>
                      <Text style={[styles.energyValue, { color: '#0B7A3E' }]}>{calcResult.requiredKW} kW</Text>
                    </View>
                  </View>
                </>
              ) : (
                <Text style={{ color: colors.textSecondary, textAlign: 'center', marginVertical: 20 }}>
                  Invalid input parameters. Please return to Step 1.
                </Text>
              )}
            </View>
          )}

          {/* 🔵 STEP 3: ALL EXPANDABLE SYSTEM RECOMMENDATION CARDS */}
          {currentStep === 2 && calcResult && (
            <View style={{ gap: 16 }}>
              {calcResult.allRecommendations?.map((opt, idx) => {
                const isSelected = selectedOptionId === opt.id || (!selectedOptionId && idx === 0);
                const isExpanded = expandedCardId === opt.id;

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
                    {/* Header Row: Radio Button + Strategy Title + Expand Arrow */}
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
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <View style={[styles.optionBadge, { backgroundColor: opt.badgeColor + '20' }]}>
                          <Text style={[styles.optionBadgeText, { color: opt.badgeColor }]}>{opt.badge}</Text>
                        </View>
                        <MaterialCommunityIcons
                          name={isExpanded ? 'chevron-up' : 'chevron-down'}
                          size={22}
                          color={colors.textSecondary}
                        />
                      </View>
                    </TouchableOpacity>

                    {/* Model Banner Card (Tapping opens Product Details) */}
                    <TouchableOpacity
                      activeOpacity={0.88}
                      onPress={() => openProductDetail(opt.model)}
                      style={[
                        styles.modelHeaderCard,
                        { backgroundColor: isSelected ? (opt.isHybrid ? '#880E4F' : '#0B7A3E') : '#37474F' },
                      ]}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={styles.recommendedTag}>{opt.strategy.toUpperCase()}</Text>
                        <Text style={styles.modelTitle}>
                          {opt.isHybrid
                            ? `${opt.model?.model} + ${opt.hybridModel2?.model}`
                            : opt.model?.model}
                        </Text>
                        <Text style={styles.modelSub}>{opt.unitsConfig}</Text>
                      </View>
                      <View style={styles.copBadge}>
                        <Text style={[styles.copVal, opt.isHybrid && { color: '#C2185B' }]}>{opt.totalOutputKW} kW</Text>
                        <Text style={styles.copTxt}>kW Capability</Text>
                      </View>
                    </TouchableOpacity>

                    {/* Summary Spec Table (Always Visible) */}
                    <View style={styles.specTable}>
                      <View style={styles.specRow}>
                        <Text style={[styles.specLabel, { color: colors.textSecondary }]}>System Specific kW Capability</Text>
                        <Text style={[styles.specValue, { color: '#059669', fontWeight: '800' }]}>{opt.totalOutputKW} kW Output</Text>
                      </View>
                      <View style={styles.specRow}>
                        <Text style={[styles.specLabel, { color: colors.textSecondary }]}>Heat Pump Models</Text>
                        <Text style={[styles.specValue, { color: colors.text }]}>
                          {opt.isHybrid
                            ? `${opt.model?.model} (${opt.model?.heatingCapacityKW}kW) & ${opt.hybridModel2?.model} (${opt.hybridModel2?.heatingCapacityKW}kW)`
                            : `${opt.model?.model} (${opt.model?.heatingCapacityKW} kW Output)`}
                        </Text>
                      </View>
                      <View style={styles.specRow}>
                        <Text style={[styles.specLabel, { color: colors.textSecondary }]}>Power Input (each)</Text>
                        <Text style={[styles.specValue, { color: colors.text }]}>{opt.inputKW} kW</Text>
                      </View>
                      <View style={styles.specRow}>
                        <Text style={[styles.specLabel, { color: colors.textSecondary }]}>Number of Heat Pumps</Text>
                        <Text style={[styles.specValue, { color: colors.primary, fontWeight: '700' }]}>{opt.unitsConfig}</Text>
                      </View>
                      <View style={styles.specRow}>
                        <Text style={[styles.specLabel, { color: colors.textSecondary }]}>Storage Tanks</Text>
                        <Text style={[styles.specValue, { color: colors.text }]}>{opt.storageTanksCount} units</Text>
                      </View>
                      <View style={[styles.specRow, { borderBottomWidth: 0 }]}>
                        <Text style={[styles.specLabel, { color: colors.textSecondary }]}>Tank Capacity</Text>
                        <Text style={[styles.specValue, { color: colors.text }]}>{opt.tankCapacityLiters.toLocaleString()} Liters each</Text>
                      </View>
                    </View>

                    {/* Dedicated Screen Navigation Button */}
                    <TouchableOpacity
                      style={[styles.openDetailBtn, { backgroundColor: colors.primarySurface, borderColor: colors.primary, marginTop: 10 }]}
                      onPress={() => openRecommendationDetail(opt)}
                    >
                      <MaterialCommunityIcons name="open-in-new" size={18} color={colors.primary} />
                      <Text style={[styles.openDetailBtnText, { color: colors.primary }]}>
                        Open Dedicated {opt.title} Screen →
                      </Text>
                    </TouchableOpacity>

                    {/* ── EXPANDABLE DETAILED TECH SPECS ── */}
                    {isExpanded && (
                      <View style={styles.expandedContent}>
                        <View style={styles.expandHeader}>
                          <MaterialCommunityIcons name="cog-outline" size={18} color={colors.primary} />
                          <Text style={[styles.expandTitle, { color: colors.primary }]}>
                            Engineering Specifications ({opt.model?.model})
                          </Text>
                        </View>

                        <View style={styles.detailGrid}>
                          <View style={styles.detailRow}>
                            <Text style={styles.detailKey}>System kW Capability:</Text>
                            <Text style={[styles.detailVal, { color: '#059669', fontWeight: '800' }]}>
                              {opt.totalOutputKW} kW Output ({opt.totalInputKW || (opt.inputKW * (opt.workingUnits || 1)).toFixed(1)} kW Input)
                            </Text>
                          </View>
                          <View style={styles.detailRow}>
                            <Text style={styles.detailKey}>Heating BTU/hr:</Text>
                            <Text style={styles.detailVal}>{opt.model?.heatingCapacityBTU?.toLocaleString()} BTU/hr</Text>
                          </View>
                          <View style={styles.detailRow}>
                            <Text style={styles.detailKey}>COP Efficiency:</Text>
                            <Text style={styles.detailVal}>{opt.model?.cop || '4.3'}</Text>
                          </View>
                          <View style={styles.detailRow}>
                            <Text style={styles.detailKey}>Compressor Brand:</Text>
                            <Text style={styles.detailVal}>{opt.model?.compressor || 'Copeland / Danfoss'}</Text>
                          </View>
                          <View style={styles.detailRow}>
                            <Text style={styles.detailKey}>Refrigerant Gas:</Text>
                            <Text style={styles.detailVal}>R407c Eco-Friendly</Text>
                          </View>
                          <View style={styles.detailRow}>
                            <Text style={styles.detailKey}>Expansion Valve:</Text>
                            <Text style={styles.detailVal}>Electronic EEV Valve</Text>
                          </View>
                          <View style={styles.detailRow}>
                            <Text style={styles.detailKey}>Pipe Size:</Text>
                            <Text style={styles.detailVal}>{opt.model?.pipeSize || 'DN40 / DN50'}</Text>
                          </View>
                          <View style={styles.detailRow}>
                            <Text style={styles.detailKey}>Unit Dimensions:</Text>
                            <Text style={styles.detailVal}>{opt.model?.dimensions || '1450 × 760 × 1080 mm'}</Text>
                          </View>
                          <View style={styles.detailRow}>
                            <Text style={styles.detailKey}>Unit Weight:</Text>
                            <Text style={styles.detailVal}>{opt.model?.weightKG || 320} kg</Text>
                          </View>
                        </View>

                        {/* Button to Open Full Product Details Screen */}
                        <TouchableOpacity
                          style={[styles.openDetailBtn, { backgroundColor: colors.primarySurface, borderColor: colors.primary }]}
                          onPress={() => openProductDetail(opt.model)}
                        >
                          <MaterialCommunityIcons name="text-box-search-outline" size={18} color={colors.primary} />
                          <Text style={[styles.openDetailBtnText, { color: colors.primary }]}>
                            Open Full {opt.model?.model} Catalog & Datasheet →
                          </Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                );
              })}

              {/* Recommendation Reasoning & Analytics View */}
              {(() => {
                const activeOpt = calcResult.allRecommendations?.find(o => o.id === selectedOptionId) || calcResult.allRecommendations?.[0];
                const activeModelLPH = activeOpt?.model?.waterOutput?.test1_LPH || Math.round((activeOpt?.totalOutputKW * 860) / 40);
                const activeDailyL = Math.round(activeModelLPH * workingHours * (activeOpt?.workingUnits || 1));
                return (
                  <RecommendationReasoningView
                    requiredKW={calcResult.requiredKW}
                    installedKW={activeOpt?.totalOutputKW || calcResult.requiredKW}
                    optionTitle={activeOpt?.title || 'Recommended Configuration'}
                    badgeText={activeOpt?.badge || 'Best Match'}
                    copVal={activeOpt?.model?.cop || '4.30'}
                    calcBreakdown={{
                      totalKcal: calcResult.energyKcalHr,
                      totalKWH: calcResult.dailyKWh,
                      workingHours: workingHours,
                      requiredWaterLitres: calcResult.diversifiedDemand || calcResult.totalWaterRequirement,
                      systemWaterLPH: activeModelLPH * (activeOpt?.workingUnits || 1),
                      systemDailyWaterL: activeDailyL,
                    }}
                    type="commercial"
                  />
                );
              })()}

              {/* Download PDF Specification Report Button */}
              <TouchableOpacity
                style={[styles.pdfExportCard, { backgroundColor: '#059669' }]}
                activeOpacity={0.88}
                onPress={() => {
                  if (calcResult) {
                    saveReport(calcResult);
                  }
                  navigation.navigate('DownloadsScreen', { initialTab: 'reports' });
                }}
              >
                <MaterialCommunityIcons name="file-pdf-box" size={28} color="#FFFFFF" />
                <View style={{ flex: 1 }}>
                  <Text style={styles.pdfExportTitle}>Generate Engineering Report</Text>
                  <Text style={styles.pdfExportSub}>
                    View & Download PDF Report ({calcResult.requiredKW} kW)
                  </Text>
                </View>
                <MaterialCommunityIcons name="arrow-right" size={22} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          )}

          {/* Error Message */}
          {error ? (
            <View style={styles.errorBox}>
              <MaterialCommunityIcons name="alert-circle-outline" size={18} color="#C62828" />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}
        </ScrollView>

        {/* Dynamic Multi-Step Footer */}
        <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.borderLight }]}>
          <TouchableOpacity
            style={[styles.prevButton, { borderColor: colors.borderLight }]}
            onPress={handlePrevStep}
          >
            <MaterialCommunityIcons name="arrow-left" size={18} color={colors.text} />
            <Text style={[styles.prevButtonText, { color: colors.text }]}>Back</Text>
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <Button
              title={
                currentStep === 0
                  ? 'View Calculations →'
                  : currentStep === 1
                  ? 'View System Recommendation →'
                  : 'Generate Engineering Report'
              }
              onPress={handleNextStep}
            />
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.SIZES.spacing16,
    borderBottomWidth: 1,
  },
  backButton: { marginRight: theme.SIZES.spacing12 },
  headerTitle: { fontSize: theme.SIZES.lg, fontWeight: theme.FONTS.bold.fontWeight },
  headerSubtitle: { fontSize: theme.SIZES.xs, marginTop: 2 },
  scrollView: { flex: 1 },
  content: { padding: theme.SIZES.spacing16, paddingBottom: 120 },

  card: {
    borderRadius: 16,
    padding: theme.SIZES.spacing16,
    marginBottom: theme.SIZES.spacing16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.SIZES.spacing16,
    gap: 10,
  },
  sectionIconBg: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
  },

  optionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  optionRadio: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
  },
  optionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  optionBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },

  inputGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },

  calcGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 12,
  },
  calcBox: {
    flex: 1,
    minWidth: '45%',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  calcLabel: {
    fontSize: 11,
    marginBottom: 4,
  },
  calcValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  calcSub: {
    fontSize: 9,
    color: '#888',
    marginTop: 2,
  },

  energyBanner: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  energyItem: {
    flex: 1,
    alignItems: 'center',
  },
  energyLabel: {
    fontSize: 11,
    color: '#1565C0',
    fontWeight: '600',
  },
  energyValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0D47A1',
    marginVertical: 2,
  },
  energyFormula: {
    fontSize: 9,
    color: '#546E7A',
  },
  energyDivider: {
    width: 1,
    height: '80%',
    backgroundColor: '#BBDEFB',
  },

  modelHeaderCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0B7A3E',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  recommendedTag: {
    fontSize: 9,
    fontWeight: '800',
    color: '#A5D6A7',
    letterSpacing: 1,
  },
  modelTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginVertical: 2,
  },
  modelSub: {
    fontSize: 11,
    color: '#E8F5E9',
  },
  copBadge: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
  },
  copVal: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0B7A3E',
  },
  copTxt: {
    fontSize: 9,
    color: '#666',
  },

  specTable: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  specLabel: {
    fontSize: 13,
  },
  specValue: {
    fontSize: 13,
    fontWeight: '600',
  },

  // Expandable Section
  expandedContent: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  expandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  expandTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  detailGrid: {
    backgroundColor: '#F9FBE7',
    borderRadius: 12,
    padding: 12,
    gap: 8,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailKey: {
    fontSize: 12,
    color: '#555555',
  },
  detailVal: {
    fontSize: 12,
    fontWeight: '600',
    color: '#222222',
  },
  openDetailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  openDetailBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },

  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFEBEE',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FFCDD2',
  },
  errorText: { color: '#C62828', fontSize: 13, flex: 1 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: theme.SIZES.spacing16,
    borderTopWidth: 1,
  },
  prevButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  prevButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  pdfExportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 14,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  pdfExportTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  pdfExportSub: {
    color: '#E8F5E9',
    fontSize: 11,
    marginTop: 2,
  },
  downloadIconBtn: {
    padding: 6,
  },
});
