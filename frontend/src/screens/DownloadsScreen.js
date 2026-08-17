import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
  StatusBar,
  Share,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { exportCommercialPDF } from '../services/pdfGenerator';
import { calculateCommercialCapacity, COMMON_DOCUMENTS } from '../data/mockData';

const GENERATED_REPORTS = [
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
    title: 'VDHP 9000 MB Monoblock Installation Guide',
    date: 'August 05, 2026',
    size: '2.4 MB',
    type: 'User Manual',
    requiredKW: 8.8,
    calcResult: calculateCommercialCapacity({ flats: 15, occupancyPerFlat: 2 }),
  },
];

export default function DownloadsScreen({ navigation }) {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState('catalog'); // 'catalog' or 'reports'
  const [reports, setReports] = useState(GENERATED_REPORTS);

  const handleOpenPDF = (item) => {
    if (item.calcResult) {
      exportCommercialPDF(item.calcResult);
    } else {
      Alert.alert('Opening Document', `Opening ${item.title}...\nDownload Size: ${item.fileSize || item.size}`);
    }
  };

  const handleSharePDF = async (item) => {
    try {
      await Share.share({
        message: `Download VindSol Documentation: ${item.title}\nURL: ${item.url || 'https://vindsol.com/docs'}`,
        title: item.title,
      });
    } catch (err) {
      Alert.alert('Share Document', `Sharing ${item.title}`);
    }
  };

  const handleDelete = (id) => {
    Alert.alert('Delete Report', 'Are you sure you want to remove this PDF from your downloads?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => setReports(reports.filter((d) => d.id !== id)),
      },
    ]);
  };

  const safeTopPadding = Platform.OS === 'ios' ? 44 : (StatusBar.currentHeight || 24) + 8;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* ── Top Header Bar ── */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight, paddingTop: safeTopPadding }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Product Documentation System</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>Brochures, Manuals & Sizing Reports</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Banner */}
        <View style={[styles.infoBanner, { backgroundColor: colors.primarySurface, borderColor: colors.borderLight }]}>
          <MaterialCommunityIcons name="folder-download-outline" size={26} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.infoTitle, { color: colors.text }]}>Official Engineering Documents</Text>
            <Text style={[styles.infoSub, { color: colors.textSecondary }]}>
              Access, view, download, or share master product catalogs, installation manuals, and PDF calculation reports.
            </Text>
          </View>
        </View>

        {/* Segment Toggle */}
        <View style={[styles.segmentContainer, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <TouchableOpacity
            style={[
              styles.segmentBtn,
              activeTab === 'catalog' && { backgroundColor: colors.primarySurface },
            ]}
            onPress={() => setActiveTab('catalog')}
          >
            <Text
              style={[
                styles.segmentText,
                { color: activeTab === 'catalog' ? colors.primary : colors.textSecondary },
              ]}
            >
              Catalog & Manuals ({COMMON_DOCUMENTS.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.segmentBtn,
              activeTab === 'reports' && { backgroundColor: colors.primarySurface },
            ]}
            onPress={() => setActiveTab('reports')}
          >
            <Text
              style={[
                styles.segmentText,
                { color: activeTab === 'reports' ? colors.primary : colors.textSecondary },
              ]}
            >
              Saved Reports ({reports.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Documents Content */}
        {activeTab === 'catalog' ? (
          <View style={{ gap: 12 }}>
            {COMMON_DOCUMENTS.map((doc) => (
              <View
                key={doc.id}
                style={[styles.downloadCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}
              >
                <View style={styles.cardHeader}>
                  <View style={[styles.pdfIconBg, { backgroundColor: colors.primarySurface }]}>
                    <MaterialCommunityIcons name="file-pdf-box" size={28} color={colors.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.docTitle, { color: colors.text }]}>{doc.title}</Text>
                    <Text style={[styles.docMeta, { color: colors.textSecondary }]}>
                      {doc.category} • {doc.fileSize} • {doc.format} • {doc.date}
                    </Text>
                    {doc.description && (
                      <Text style={[styles.docDesc, { color: colors.textSecondary }]}>{doc.description}</Text>
                    )}
                  </View>
                </View>

                {/* Actions Row */}
                <View style={[styles.actionsRow, { borderTopColor: colors.borderLight }]}>
                  <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: colors.primary }]}
                    activeOpacity={0.88}
                    onPress={() => handleOpenPDF(doc)}
                  >
                    <MaterialCommunityIcons name="eye-outline" size={16} color="#FFFFFF" />
                    <Text style={styles.actionBtnText}>View Document</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: colors.primarySurface }]}
                    activeOpacity={0.88}
                    onPress={() => Alert.alert('Download Complete', `${doc.title} saved to downloads.`)}
                  >
                    <MaterialCommunityIcons name="download-outline" size={16} color={colors.primary} />
                    <Text style={[styles.actionBtnText, { color: colors.primary }]}>Download</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.shareBtn, { borderColor: colors.borderLight }]}
                    onPress={() => handleSharePDF(doc)}
                  >
                    <MaterialCommunityIcons name="share-variant-outline" size={18} color={colors.textSecondary} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {reports.length > 0 ? (
              reports.map((item) => (
                <View
                  key={item.id}
                  style={[styles.downloadCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}
                >
                  <View style={styles.cardHeader}>
                    <View style={[styles.pdfIconBg, { backgroundColor: colors.primarySurface }]}>
                      <MaterialCommunityIcons name="file-chart-outline" size={28} color={colors.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.docTitle, { color: colors.text }]}>{item.title}</Text>
                      <Text style={[styles.docMeta, { color: colors.textSecondary }]}>
                        {item.type} • {item.size} • {item.date}
                      </Text>
                    </View>
                  </View>

                  <View style={[styles.actionsRow, { borderTopColor: colors.borderLight }]}>
                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: colors.primary }]}
                      activeOpacity={0.88}
                      onPress={() => handleOpenPDF(item)}
                    >
                      <MaterialCommunityIcons name="file-export-outline" size={16} color="#FFFFFF" />
                      <Text style={styles.actionBtnText}>Export PDF</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.deleteBtn, { borderColor: colors.borderLight }]}
                      onPress={() => handleDelete(item.id)}
                    >
                      <MaterialCommunityIcons name="trash-can-outline" size={18} color="#C62828" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            ) : (
              <View style={styles.emptyState}>
                <MaterialCommunityIcons name="folder-open-outline" size={48} color={colors.textSecondary} />
                <Text style={[styles.emptyTitle, { color: colors.text }]}>No Saved Reports</Text>
                <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
                  Generate a PDF report from the Heat Pump Sizing Calculator to see it listed here.
                </Text>
              </View>
            )}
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
  headerTitle: { fontSize: 16, fontWeight: '700' },
  headerSubtitle: { fontSize: 11, marginTop: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
    marginBottom: 16,
  },
  infoTitle: { fontSize: 14, fontWeight: '700' },
  infoSub: { fontSize: 11, lineHeight: 15, marginTop: 2 },
  segmentContainer: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 4,
    marginBottom: 16,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  segmentText: { fontSize: 12, fontWeight: '700' },
  downloadCard: { borderRadius: 14, overflow: 'hidden' },
  cardHeader: { flexDirection: 'row', padding: 14, gap: 12 },
  pdfIconBg: { width: 44, height: 44, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  docTitle: { fontSize: 14, fontWeight: '700', marginBottom: 2 },
  docMeta: { fontSize: 11, marginBottom: 4 },
  docDesc: { fontSize: 11, lineHeight: 15 },
  actionsRow: { flexDirection: 'row', padding: 10, borderTopWidth: 1, gap: 8, alignItems: 'center' },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  actionBtnText: { fontSize: 12, fontWeight: '600', color: '#FFFFFF' },
  shareBtn: { padding: 8, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  deleteBtn: { padding: 8, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  emptyState: { alignItems: 'center', padding: 30 },
  emptyTitle: { fontSize: 16, fontWeight: '700', marginTop: 12, marginBottom: 4 },
  emptySub: { fontSize: 12, textAlign: 'center', lineHeight: 18 },
});
