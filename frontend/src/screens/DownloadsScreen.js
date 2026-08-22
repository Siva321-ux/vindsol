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
  Modal,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useReports } from '../context/ReportsContext';
import { COMMON_DOCUMENTS, OFFICIAL_CATALOG_CATEGORIES } from '../data/mockData';
import { exportProductCatalogPDF } from '../services/pdfGenerator';

export default function DownloadsScreen({ route, navigation }) {
  const { colors, isDarkMode } = useTheme();
  const {
    savedReports,
    deleteReport,
    clearAllReports,
    viewPdfInViewer,
    sharePdfReport,
    downloadPdfToSystem,
  } = useReports();

  const initialTab = route?.params?.initialTab || 'catalog';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [catalogDocs, setCatalogDocs] = useState(COMMON_DOCUMENTS);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleDeleteCatalogDoc = (id, title) => {
    Alert.alert(
      'Delete Document',
      `Are you sure you want to remove "${title || 'this document'}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => setCatalogDocs((prev) => prev.filter((d) => d.id !== id)),
        },
      ]
    );
  };

  const handleClearAllCatalog = () => {
    Alert.alert(
      'Clear All Catalog Documents',
      'Are you sure you want to delete all catalog documents?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => setCatalogDocs([]),
        },
      ]
    );
  };

  const handleDeleteReport = (id, title) => {
    Alert.alert(
      'Delete Report',
      `Are you sure you want to remove "${title || 'this PDF'}" from your saved reports?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteReport(id),
        },
      ]
    );
  };

  const handleClearAllReports = () => {
    Alert.alert(
      'Clear All Saved Reports',
      'Are you sure you want to delete all saved reports?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => clearAllReports(),
        },
      ]
    );
  };

  const handleOpenCalculator = () => {
    if (navigation && typeof navigation.navigate === 'function') {
      try {
        navigation.navigate('CalculatorScreen');
      } catch (err) {
        try {
          navigation.navigate('HomeTab', { screen: 'CalculatorScreen' });
        } catch (err2) {
          console.warn('Navigation error:', err2);
        }
      }
    }
  };

  const handleOpenCatalogDoc = (doc) => {
    if (doc && doc.product) {
      exportProductCatalogPDF(doc.product);
    } else {
      viewPdfInViewer(doc);
    }
  };

  const handleDownloadCatalogDoc = (doc) => {
    if (doc && doc.product) {
      exportProductCatalogPDF(doc.product);
    } else {
      downloadPdfToSystem(doc);
    }
  };

  const handleSharePDF = async (doc) => {
    if (!doc) return;
    try {
      if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: doc.title,
          text: `VindSol Engineering Document: ${doc.title}`,
          url: window.location.href,
        });
      } else {
        await Share.share({
          title: doc.title,
          message: `VindSol Engineering Document: ${doc.title}\nRequired Output: ${doc.requiredKW || doc.capacity || 'Master Spec'} kW`,
        });
      }
    } catch (e) {
      sharePdfReport(doc);
    }
  };

  const filteredCatalogDocs = catalogDocs.filter((doc) => {
    if (selectedCategory === 'All') return true;
    return doc.category === selectedCategory;
  });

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
              Access, view, download, share, or manage category product catalogs, installation manuals, and PDF calculation reports.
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
              Catalog & Manuals ({filteredCatalogDocs.length})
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
              Saved Reports ({savedReports.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* 🟢 TAB 1: CATALOG & MANUALS */}
        {activeTab === 'catalog' ? (
          <View style={{ gap: 14 }}>
            {/* Category Filter Chips Bar */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catChipsScroll}>
              {OFFICIAL_CATALOG_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.catChip,
                      {
                        backgroundColor: isSelected ? colors.primary : colors.card,
                        borderColor: isSelected ? colors.primary : colors.borderLight,
                      },
                    ]}
                    onPress={() => setSelectedCategory(cat)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.catChipText,
                        { color: isSelected ? '#FFFFFF' : colors.textSecondary, fontWeight: isSelected ? '800' : '600' },
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {filteredCatalogDocs.length > 0 && (
              <View style={styles.clearHeaderRow}>
                <Text style={[styles.countHeaderLabel, { color: colors.textSecondary }]}>
                  {filteredCatalogDocs.length} {selectedCategory !== 'All' ? selectedCategory : 'Official'} Catalog Document{filteredCatalogDocs.length > 1 ? 's' : ''}
                </Text>
              </View>
            )}

            {filteredCatalogDocs.length > 0 ? (
              filteredCatalogDocs.map((doc) => (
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

                  {/* Actions Row (View, Download, Share only — No Delete for Official Catalogs) */}
                  <View style={[styles.actionsRow, { borderTopColor: colors.borderLight }]}>
                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: colors.primary, flex: 1.35 }]}
                      activeOpacity={0.88}
                      onPress={() => handleOpenCatalogDoc(doc)}
                    >
                      <MaterialCommunityIcons name="eye-outline" size={16} color="#FFFFFF" />
                      <Text style={styles.actionBtnText} numberOfLines={1}>View Catalog PDF</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: colors.primarySurface, flex: 1 }]}
                      activeOpacity={0.88}
                      onPress={() => handleDownloadCatalogDoc(doc)}
                    >
                      <MaterialCommunityIcons name="download-outline" size={16} color={colors.primary} />
                      <Text style={[styles.actionBtnText, { color: colors.primary }]} numberOfLines={1}>Download</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.shareBtn, { borderColor: colors.borderLight }]}
                      onPress={() => handleSharePDF(doc)}
                    >
                      <MaterialCommunityIcons name="share-variant-outline" size={16} color={colors.textSecondary} />
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            ) : (
              <View style={[styles.emptyBox, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
                <View style={[styles.emptyIconBg, { backgroundColor: colors.primarySurface }]}>
                  <MaterialCommunityIcons name="folder-open-outline" size={40} color={colors.primary} />
                </View>
                <Text style={[styles.emptyTitle, { color: colors.text }]}>No {selectedCategory} Catalog Documents</Text>
                <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
                  No catalog documents found for {selectedCategory}. You can restore default engineering catalogs anytime.
                </Text>
                <TouchableOpacity
                  style={[styles.restoreBtn, { backgroundColor: colors.primary }]}
                  onPress={handleRestoreCatalogDocs}
                  activeOpacity={0.88}
                >
                  <MaterialCommunityIcons name="refresh" size={18} color="#FFFFFF" />
                  <Text style={styles.restoreBtnText}>Restore Default Catalogs</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ) : (
          /* 🟢 TAB 2: SAVED REPORTS */
          <View style={{ gap: 12 }}>
            {savedReports.length > 0 && (
              <View style={styles.clearHeaderRow}>
                <Text style={[styles.countHeaderLabel, { color: colors.textSecondary }]}>
                  {savedReports.length} Saved Report{savedReports.length > 1 ? 's' : ''}
                </Text>
                <TouchableOpacity onPress={handleClearAllReports} style={styles.clearAllBtn}>
                  <MaterialCommunityIcons name="trash-can-outline" size={14} color="#C62828" />
                  <Text style={styles.clearAllBtnText}>Clear All</Text>
                </TouchableOpacity>
              </View>
            )}

            {savedReports.length > 0 ? (
              savedReports.map((report) => (
                <View
                  key={report.id}
                  style={[styles.downloadCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}
                >
                  <View style={styles.cardHeader}>
                    <View style={[styles.pdfIconBg, { backgroundColor: 'rgba(0, 208, 132, 0.15)' }]}>
                      <MaterialCommunityIcons name="file-chart-outline" size={28} color={colors.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.docTitle, { color: colors.text }]}>{report.title}</Text>
                      <Text style={[styles.docMeta, { color: colors.textSecondary }]}>
                        {report.type || 'Sizing Report'} • {report.size || '1.2 MB'} • {report.date}
                      </Text>
                      <Text style={[styles.reportCapacityText, { color: colors.primary }]}>
                        Required Output: {report.requiredKW || 15} kW Heat Pump System
                      </Text>
                    </View>
                  </View>

                  {/* Actions Row */}
                  <View style={[styles.actionsRow, { borderTopColor: colors.borderLight }]}>
                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: colors.primary, flex: 1.2 }]}
                      activeOpacity={0.88}
                      onPress={() => viewPdfInViewer(report)}
                    >
                      <MaterialCommunityIcons name="file-eye-outline" size={16} color="#FFFFFF" />
                      <Text style={styles.actionBtnText} numberOfLines={1}>View PDF</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: colors.primarySurface, flex: 0.9 }]}
                      activeOpacity={0.88}
                      onPress={() => downloadPdfToSystem(report)}
                    >
                      <MaterialCommunityIcons name="download-outline" size={16} color={colors.primary} />
                      <Text style={[styles.actionBtnText, { color: colors.primary }]} numberOfLines={1}>Download</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.shareBtn, { borderColor: colors.borderLight }]}
                      onPress={() => sharePdfReport(report)}
                    >
                      <MaterialCommunityIcons name="share-variant-outline" size={16} color={colors.textSecondary} />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.deleteBtn, { borderColor: colors.borderLight }]}
                      onPress={() => handleDeleteReport(report.id, report.title)}
                    >
                      <MaterialCommunityIcons name="delete-outline" size={16} color="#C62828" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            ) : (
              <View style={[styles.emptyBox, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
                <View style={[styles.emptyIconBg, { backgroundColor: colors.primarySurface }]}>
                  <MaterialCommunityIcons name="file-document-outline" size={40} color={colors.primary} />
                </View>
                <Text style={[styles.emptyTitle, { color: colors.text }]}>No Saved Reports Yet</Text>
                <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
                  Perform sizing calculations using our Heat Pump Sizing Tool to generate and save engineering reports.
                </Text>
                <TouchableOpacity
                  style={[styles.restoreBtn, { backgroundColor: colors.primary }]}
                  onPress={handleOpenCalculator}
                  activeOpacity={0.88}
                >
                  <MaterialCommunityIcons name="calculator" size={18} color="#FFFFFF" />
                  <Text style={styles.restoreBtnText}>Open Sizing Calculator</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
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
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerBtn: {
    padding: 6,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    fontSize: 11,
    marginTop: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    gap: 16,
  },

  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  infoSub: {
    fontSize: 11,
    lineHeight: 16,
    marginTop: 2,
  },

  segmentContainer: {
    flexDirection: 'row',
    borderRadius: 18,
    borderWidth: 1,
    padding: 4,
  },
  segmentBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 14,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '700',
  },

  catChipsScroll: {
    gap: 8,
    paddingVertical: 4,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  catChipText: {
    fontSize: 12,
  },

  clearHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  countHeaderLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  clearAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  clearAllBtnText: {
    color: '#C62828',
    fontSize: 11,
    fontWeight: '700',
  },

  downloadCard: {
    borderRadius: 20,
    padding: 14,
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  pdfIconBg: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docTitle: {
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 19,
  },
  docMeta: {
    fontSize: 11,
    marginTop: 2,
  },
  docDesc: {
    fontSize: 11,
    marginTop: 4,
    lineHeight: 15,
  },
  reportCapacityText: {
    fontSize: 11.5,
    fontWeight: '800',
    marginTop: 4,
  },

  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: 12,
    gap: 5,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  shareBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyBox: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
    gap: 10,
  },
  emptyIconBg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  emptySub: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 280,
  },
  restoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 14,
    marginTop: 6,
  },
  restoreBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
});
