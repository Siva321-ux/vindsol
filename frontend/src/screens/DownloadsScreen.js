import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TouchableOpacity, FlatList, Alert, Platform, StatusBar,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { exportCommercialPDF } from '../services/pdfGenerator';
import { calculateCommercialCapacity } from '../utils/calculator';

const MOCK_DOWNLOADS = [
  {
    id: 'report-001',
    title: 'Commercial Heat Pump Sizing Report (266 Flats)',
    date: 'August 10, 2026',
    size: '1.2 MB',
    type: 'PDF Report',
    requiredKW: 113.16,
    calcResult: calculateCommercialCapacity({ flats: 266, occupancyPerFlat: 2 }),
  },
  {
    id: 'report-002',
    title: 'VCHP-5058 Technical Datasheet',
    date: 'August 08, 2026',
    size: '840 KB',
    type: 'Specification Sheet',
    requiredKW: 58,
    calcResult: calculateCommercialCapacity({ flats: 120, occupancyPerFlat: 2 }),
  },
  {
    id: 'report-003',
    title: 'VCHP-100120 Industrial Series Brochure',
    date: 'August 05, 2026',
    size: '2.4 MB',
    type: 'Product Brochure',
    requiredKW: 115,
    calcResult: calculateCommercialCapacity({ flats: 266, occupancyPerFlat: 2 }),
  },
];

export default function DownloadsScreen({ navigation }) {
  const { colors } = useTheme();
  const [downloads, setDownloads] = useState(MOCK_DOWNLOADS);

  const handleOpenPDF = (item) => {
    if (item.calcResult) {
      exportCommercialPDF(item.calcResult);
    } else {
      Alert.alert('Opening Document', `Opening ${item.title}...`);
    }
  };

  const handleDelete = (id) => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm('Are you sure you want to remove this PDF from your downloads?');
      if (confirmed) {
        setDownloads((prev) => prev.filter((d) => d.id !== id));
      }
    } else {
      Alert.alert('Delete Download', 'Are you sure you want to remove this PDF from your downloads?', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => setDownloads((prev) => prev.filter((d) => d.id !== id)),
        },
      ]);
    }
  };

  const safeTopPadding = Platform.OS === 'ios' ? 44 : (StatusBar.currentHeight || 24) + 8;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* ── Top Header Navigation Bar with Safe Area Top Padding ── */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight, paddingTop: safeTopPadding }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Downloads & PDF Reports</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>{downloads.length} Saved Engineering Documents</Text>
        </View>
        <TouchableOpacity onPress={() => setDownloads(MOCK_DOWNLOADS)} style={styles.headerBtn}>
          <MaterialCommunityIcons name="refresh" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* Info Banner */}
        <View style={[styles.infoBanner, { backgroundColor: colors.primarySurface, borderColor: colors.borderLight }]}>
          <MaterialCommunityIcons name="folder-download-outline" size={24} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.infoTitle, { color: colors.text }]}>Offline PDF Access</Text>
            <Text style={[styles.infoSub, { color: colors.textSecondary }]}>
              Re-open, view, or export your saved engineering sizing reports anytime.
            </Text>
          </View>
        </View>

        {/* Downloads List */}
        {downloads.length > 0 ? (
          <View style={{ gap: 12 }}>
            {downloads.map((item) => (
              <View
                key={item.id}
                style={[styles.downloadCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.pdfIconBg}>
                    <MaterialCommunityIcons name="file-pdf-box" size={26} color="#0B7A3E" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.docTitle, { color: colors.text }]}>{item.title}</Text>
                    <Text style={[styles.docMeta, { color: colors.textSecondary }]}>
                      {item.type} • {item.size} • {item.date}
                    </Text>
                  </View>
                </View>

                {/* Actions Row */}
                <View style={[styles.actionsRow, { borderTopColor: colors.borderLight }]}>
                  <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: '#0B7A3E' }]}
                    activeOpacity={0.88}
                    onPress={() => handleOpenPDF(item)}
                  >
                    <MaterialCommunityIcons name="file-document-outline" size={16} color="#FFFFFF" />
                    <Text style={styles.actionBtnText}>View / Export PDF</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.deleteBtn, { borderColor: colors.borderLight }]}
                    onPress={() => handleDelete(item.id)}
                  >
                    <MaterialCommunityIcons name="trash-can-outline" size={18} color="#C62828" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="folder-open-outline" size={48} color={colors.textSecondary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No Saved Downloads</Text>
            <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
              Generate a PDF report from the Heat Pump Sizing Calculator to see it listed here.
            </Text>
          </View>
        )}

      </ScrollView>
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
  headerBtn: { padding: 4 },
  headerTitle: { fontSize: 17, fontWeight: '700' },
  headerSubtitle: { fontSize: 11, marginTop: 1 },

  scrollContent: { padding: 16, paddingBottom: 60 },

  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  infoTitle: { fontSize: 14, fontWeight: '700' },
  infoSub: { fontSize: 11, marginTop: 2 },

  downloadCard: {
    borderRadius: 16,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  pdfIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  docTitle: { fontSize: 14, fontWeight: '700' },
  docMeta: { fontSize: 11, marginTop: 2 },

  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
  },
  actionBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  deleteBtn: {
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 10,
  },
  emptyTitle: { fontSize: 16, fontWeight: '700' },
  emptySub: { fontSize: 13, textAlign: 'center', maxWidth: 260 },
});
