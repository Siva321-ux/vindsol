import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function ModelComparisonMatrix({ navigation }) {
  const { colors, isDarkMode } = useTheme();

  const tableData = [
    {
      feature: 'Max Temp',
      domestic: '55°C',
      pool30: '40°C',
      commercial: '65°C',
      highlightCol: 'commercial',
    },
    {
      feature: 'COP Rating',
      domestic: '4.5',
      pool30: '4.8',
      commercial: '4.9',
      highlightCol: 'pool30',
    },
    {
      feature: 'Refrigerant',
      domestic: 'R410a',
      pool30: 'R32',
      commercial: 'R32',
    },
    {
      feature: 'Exchanger',
      domestic: 'Copper',
      pool30: 'Titanium',
      commercial: 'Titanium',
    },
    {
      feature: 'Noise Level',
      domestic: '48 dB',
      pool30: '42 dB',
      commercial: '54 dB',
    },
    {
      feature: 'Control',
      domestic: 'LED Touch',
      pool30: 'Wi-Fi App',
      commercial: 'BMS / RS485',
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <MaterialCommunityIcons name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Model Comparison Matrix</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* TECHNICAL SPECIFICATIONS Tracked Section */}
        <View style={styles.sectionPadding}>
          <View style={styles.trackedHeaderRow}>
            <Text style={[styles.sectionHeaderTracked, { color: colors.textSecondary }]}>
              TECHNICAL SPECIFICATIONS
            </Text>
            <View style={[styles.trackedHeaderLine, { backgroundColor: colors.borderLight }]} />
          </View>

          {/* Specifications Table */}
          <View style={[styles.tableCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            {/* Header Row */}
            <View style={[styles.tableHeaderRow, { borderBottomColor: colors.borderLight }]}>
              <Text style={[styles.colHeader, styles.colFeature, { color: colors.text }]}>Feature</Text>
              <Text style={[styles.colHeader, styles.colData, { color: colors.text }]}>Domestic</Text>
              <Text style={[styles.colHeader, styles.colData, { color: colors.text }]}>Pool 30</Text>
              <Text style={[styles.colHeader, styles.colData, { color: colors.text }]}>Commercial</Text>
            </View>

            {/* Table Rows */}
            {tableData.map((row, index) => (
              <View
                key={row.feature}
                style={[
                  styles.tableBodyRow,
                  { borderBottomColor: colors.borderLight },
                  index % 2 === 1 && { backgroundColor: colors.surface },
                ]}
              >
                <Text style={[styles.cellText, styles.colFeature, { color: colors.text, fontWeight: '700' }]}>
                  {row.feature}
                </Text>

                <Text style={[styles.cellText, styles.colData, { color: colors.text }]}>
                  {row.domestic}
                </Text>

                <Text
                  style={[
                    styles.cellText,
                    styles.colData,
                    {
                      color: row.highlightCol === 'pool30' ? colors.primary : colors.text,
                      fontWeight: row.highlightCol === 'pool30' ? '800' : '400',
                    },
                  ]}
                >
                  {row.pool30}
                </Text>

                <Text
                  style={[
                    styles.cellText,
                    styles.colData,
                    {
                      color: row.highlightCol === 'commercial' ? colors.primary : colors.text,
                      fontWeight: row.highlightCol === 'commercial' ? '800' : '400',
                    },
                  ]}
                >
                  {row.commercial}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* MODEL RECOMMENDATIONS Tracked Section */}
        <View style={styles.sectionPadding}>
          <View style={styles.trackedHeaderRow}>
            <Text style={[styles.sectionHeaderTracked, { color: colors.textSecondary }]}>
              MODEL RECOMMENDATIONS
            </Text>
            <View style={[styles.trackedHeaderLine, { backgroundColor: colors.borderLight }]} />
          </View>

          {/* Recommendation Card 1 */}
          <TouchableOpacity
            style={[styles.recCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
            onPress={() => navigation.navigate('CalculatorTab', { screen: 'DomesticHotWaterCalc' })}
            activeOpacity={0.88}
          >
            <Text style={[styles.recCardTitle, { color: colors.text }]}>Geyser Retrofit</Text>
            <Text style={[styles.recCardSub, { color: colors.textSecondary }]}>
              Select <Text style={{ color: colors.text, fontWeight: '700' }}>Domestic Heat Pump</Text> for standard residential 150L–300L hot water tanks.
            </Text>
          </TouchableOpacity>

          {/* Recommendation Card 2 */}
          <TouchableOpacity
            style={[styles.recCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
            onPress={() => navigation.navigate('CalculatorTab', { screen: 'SwimmingPoolCalc' })}
            activeOpacity={0.88}
          >
            <Text style={[styles.recCardTitle, { color: colors.text }]}>Residential Swimming Pool</Text>
            <Text style={[styles.recCardSub, { color: colors.textSecondary }]}>
              Select <Text style={{ color: colors.text, fontWeight: '700' }}>VindSol HydroSwim</Text> series with anti-corrosion titanium tube heat exchanger.
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  headerBtn: {
    marginRight: 14,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  body: {
    paddingVertical: 20,
    paddingBottom: 100,
  },
  sectionPadding: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  trackedHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 12,
  },
  sectionHeaderTracked: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  trackedHeaderLine: {
    flex: 1,
    height: 1,
  },

  /* Table Card */
  tableCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  tableHeaderRow: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  tableBodyRow: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  colHeader: {
    fontSize: 12,
    fontWeight: '800',
  },
  colFeature: {
    flex: 1.2,
  },
  colData: {
    flex: 1,
    textAlign: 'center',
  },
  cellText: {
    fontSize: 12,
  },

  /* Recommendation Cards */
  recCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 18,
    marginBottom: 12,
  },
  recCardTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 6,
  },
  recCardSub: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
});
