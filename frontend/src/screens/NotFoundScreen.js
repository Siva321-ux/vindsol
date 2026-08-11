import React from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity, StatusBar, Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';

export default function NotFoundScreen({ navigation }) {
  const { colors } = useTheme();
  const safeTopPadding = Platform.OS === 'ios' ? 44 : (StatusBar.currentHeight || 24) + 8;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight, paddingTop: safeTopPadding }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Page Not Found (404)</Text>
      </View>

      {/* Main Error Content */}
      <View style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: colors.primarySurface }]}>
          <MaterialCommunityIcons name="compass-off-outline" size={72} color={colors.primary} />
        </View>

        <Text style={[styles.title, { color: colors.text }]}>404 - Page Not Found</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Oops! The screen or calculation resource you are looking for does not exist or has been moved.
        </Text>

        {/* Quick Action Navigation Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.primaryBtn, { backgroundColor: colors.primary }]}
            activeOpacity={0.88}
            onPress={() => navigation.navigate('HomeTab')}
          >
            <MaterialCommunityIcons name="home" size={20} color="#FFFFFF" />
            <Text style={styles.primaryBtnText}>Go to Home Page</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.secondaryBtn, { borderColor: colors.primary }]}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('CalculatorTab')}
          >
            <MaterialCommunityIcons name="calculator-variant" size={20} color={colors.primary} />
            <Text style={[styles.secondaryBtnText, { color: colors.primary }]}>Open Heat Pump Calculator</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    gap: 12,
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 17, fontWeight: '700' },

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },

  actionButtons: {
    width: '100%',
    gap: 12,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    gap: 8,
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
