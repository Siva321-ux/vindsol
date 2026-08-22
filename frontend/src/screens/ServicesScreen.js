import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  SafeAreaView,
  Linking,
  Alert,
  Modal,
  Share,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useTickets } from '../context/TicketsContext';
import { MY_SERVICE_REQUESTS } from '../data/mockData';

const SERVICE_HERO_IMG = require('../../assets/service_technician_hero.jpg');

const SERVICE_PILLS = [
  { id: 'support',     label: 'Support' },
  { id: 'maintenance', label: 'Maintenance' },
  { id: 'warranty',    label: 'Warranty' },
  { id: 'repairs',     label: 'Repairs' },
  { id: 'amc',         label: 'AMC' },
];

const POPULAR_SERVICES = [
  {
    id: 'installation',
    title: 'Installation Support',
    subtitle: 'Professional site inspection & commissioning',
    actionText: 'Request Service →',
    icon: 'wrench-check-outline',
    category: 'support',
  },
  {
    id: 'maintenance',
    title: 'Preventive Maintenance',
    subtitle: 'Quarterly cleaning, COP verification & testing',
    actionText: 'Book Visit →',
    icon: 'shield-sync-outline',
    category: 'maintenance',
  },
  {
    id: 'repairs',
    title: 'Emergency Repairs',
    subtitle: '24-hour technician dispatch nationwide',
    actionText: 'Raise Ticket →',
    icon: 'alert-decagram-outline',
    category: 'repairs',
  },
  {
    id: 'warranty',
    title: 'Warranty Protection',
    subtitle: 'Check coverage & submit claims instantly',
    actionText: 'Explore →',
    icon: 'shield-check-outline',
    category: 'warranty',
  },
];

const KNOWLEDGE_RESOURCES = [
  {
    id: '1',
    title: 'Troubleshooting Guide',
    desc: 'Quick fixes for low heating efficiency & error codes',
    readTime: '4 min read',
    icon: 'file-document-edit-outline',
  },
  {
    id: '2',
    title: 'How to Improve COP',
    desc: 'Flow rate & temperature differential optimization tips',
    readTime: '6 min read',
    icon: 'chart-bell-curve-cumulative',
  },
  {
    id: '3',
    title: 'Winter Heating Tips',
    desc: 'Defrost mode settings & anti-freeze protection protocols',
    readTime: '5 min read',
    icon: 'snowflake-melt',
  },
  {
    id: '4',
    title: 'Pool Heating Best Practices',
    desc: 'Off-peak power scheduling & thermal cover guidelines',
    readTime: '3 min read',
    icon: 'pool',
  },
];

export default function ServicesScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { colors, isDarkMode } = useTheme();
  const { tickets } = useTickets();
  const [aiQuery, setAiQuery] = useState('');
  const [aiModalVisible, setAiModalVisible] = useState(false);
  const [diagnosticsModalVisible, setDiagnosticsModalVisible] = useState(false);
  const [warrantyModalVisible, setWarrantyModalVisible] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const handleCallSupport = () => {
    Linking.openURL('tel:18001234567').catch(() =>
      Alert.alert('VindSol Customer Support', 'Call toll-free: 1800-123-4567')
    );
  };

  const handleChatSupport = () => {
    setAiModalVisible(true);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDarkMode ? '#0A0F14' : '#FAFAFA' }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 110 }]}
      >
        {/* ── 1. Header Section ── */}
        <View style={[styles.headerBar, { paddingTop: Math.max(insets.top + 8, 28) }]}>
          <View style={styles.headerLeftGroup}>
            <TouchableOpacity
              style={[styles.avatarWrap, { backgroundColor: colors.card, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' }]}
              onPress={() => navigation.navigate('ProfileTab', { screen: 'ProfileScreen' })}
              activeOpacity={0.85}
            >
              <MaterialCommunityIcons name="account-outline" size={22} color={colors.text} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.headerGridBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProfileTab', { screen: 'Settings' })}
              activeOpacity={0.85}
            >
              <MaterialCommunityIcons name="view-grid-outline" size={19} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Centered VindSol Brand Logo */}
          <Image
            source={require('../../assets/vindsol_brand_logo.png')}
            style={{ width: 120, height: 34 }}
            resizeMode="contain"
          />

          <TouchableOpacity
            style={[styles.headerBellBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('ProfileTab', { screen: 'Notifications' })}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons name="bell-outline" size={20} color={colors.text} />
            <View style={styles.bellBadgeDot} />
          </TouchableOpacity>
        </View>

        {/* Support Center Greeting */}
        <View style={styles.greetingPadding}>
          <Text style={[styles.greetingTag, { color: isDarkMode ? '#00D084' : '#0E7A53' }]}>
            Support Center
          </Text>
          <Text style={[styles.greetingSub, { color: colors.textSecondary }]}>
            How can we help you today?
          </Text>
        </View>

        {/* ── 2. Premium Service Hero Banner (VindSol Care+) ── */}
        <View style={styles.sectionMargin}>
          <View
            style={[
              styles.heroCard,
              {
                backgroundColor: isDarkMode ? '#111D17' : '#F1F7F4',
                borderColor: isDarkMode ? 'rgba(0, 208, 132, 0.25)' : 'rgba(14, 122, 83, 0.15)',
              },
            ]}
          >
            <View style={styles.heroTopContentRow}>
              <View style={styles.heroLeftContent}>
                <View style={[styles.careBadgePill, { backgroundColor: isDarkMode ? 'rgba(0, 208, 132, 0.18)' : '#E2F2EB' }]}>
                  <MaterialCommunityIcons name="shield-check" size={14} color={isDarkMode ? '#00D084' : '#0E7A53'} />
                  <Text style={[styles.careBadgeText, { color: isDarkMode ? '#00D084' : '#0E7A53' }]}>
                    VINDSOL CARE+
                  </Text>
                </View>

                <Text style={[styles.heroHeadline, { color: colors.text }]}>
                  Need Assistance With Your Heating System?
                </Text>

                <Text style={[styles.heroDesc, { color: colors.textSecondary }]}>
                  Fast response. Expert technicians. Nationwide.
                </Text>
              </View>

              <View style={styles.heroRightImageWrap}>
                <Image source={SERVICE_HERO_IMG} style={styles.heroRightImg} resizeMode="cover" />
              </View>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 16 }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingVertical: 12,
                  paddingHorizontal: 8,
                  borderRadius: 16,
                  backgroundColor: isDarkMode ? '#00D084' : '#0E7A53',
                  gap: 6,
                }}
                onPress={handleCallSupport}
                activeOpacity={0.88}
              >
                <MaterialCommunityIcons name="phone" size={15} color={isDarkMode ? '#0A0F14' : '#FFFFFF'} />
                <Text style={{ color: isDarkMode ? '#0A0F14' : '#FFFFFF', fontSize: 13, fontWeight: '800' }} numberOfLines={1}>
                  Call Engineer
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingVertical: 12,
                  paddingHorizontal: 8,
                  borderRadius: 16,
                  borderWidth: 1,
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  gap: 6,
                }}
                onPress={handleChatSupport}
                activeOpacity={0.88}
              >
                <MaterialCommunityIcons name="message-text-outline" size={15} color={colors.text} />
                <Text style={{ color: colors.text, fontSize: 13, fontWeight: '800' }} numberOfLines={1}>
                  Chat Support
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ── 5. My Active Requests ── */}
        <View style={styles.sectionMargin}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>My Service Requests</Text>
            <TouchableOpacity onPress={() => navigation.navigate('MyServiceRequestsScreen')} activeOpacity={0.8}>
              <Text style={[styles.seeAllLink, { color: isDarkMode ? '#00D084' : '#0E7A53' }]}>
                View All ({tickets.length}) →
              </Text>
            </TouchableOpacity>
          </View>

          {tickets.length > 0 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.requestsScroll}>
              {tickets.map((item, idx) => {
                const isLatest = idx === 0;
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[styles.requestCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                    onPress={() => navigation.navigate('TicketDetail', { ticketId: item.id })}
                    activeOpacity={0.88}
                  >
                    <View style={styles.reqTopRow}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
                        <Text style={[styles.reqTypeTitle, { color: colors.text }]} numberOfLines={1}>
                          {item.title || item.serviceType}
                        </Text>
                        {isLatest && (
                          <View style={{ backgroundColor: '#00A86B', paddingHorizontal: 5, paddingVertical: 2, borderRadius: 6 }}>
                            <Text style={{ fontSize: 8.5, fontWeight: '900', color: '#FFF' }}>LATEST</Text>
                          </View>
                        )}
                      </View>
                      <View style={[styles.reqStatusBadge, { backgroundColor: isDarkMode ? 'rgba(0, 208, 132, 0.18)' : 'rgba(0, 168, 107, 0.12)' }]}>
                        <Text style={[styles.reqStatusText, { color: isDarkMode ? '#00D084' : '#0E7A53' }]}>#{item.id}</Text>
                      </View>
                    </View>

                    <Text style={[styles.reqDetail, { color: colors.textSecondary }]} numberOfLines={1}>
                      {item.detail || item.scheduledVisit}
                    </Text>

                    <View style={styles.reqActionBtn}>
                      <Text style={[styles.reqActionText, { color: isDarkMode ? '#00D084' : '#0E7A53' }]}>
                        {item.actionText || 'Track Progress →'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          ) : (
            <View style={[styles.requestCard, { backgroundColor: colors.card, borderColor: colors.border, width: '100%', padding: 20, alignItems: 'center', justifyContent: 'center', gap: 6 }]}>
              <MaterialCommunityIcons name="clipboard-text-outline" size={32} color={colors.textSecondary} />
              <Text style={[styles.reqTypeTitle, { color: colors.text, fontSize: 14 }]}>No Active Service Requests</Text>
              <Text style={{ fontSize: 12, color: colors.textSecondary, textAlign: 'center', marginBottom: 6 }}>
                Book an annual inspection, repair, or solar maintenance service to track status here.
              </Text>
              <TouchableOpacity
                style={{ backgroundColor: colors.primary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 6 }}
                onPress={() => navigation.navigate('ServiceBookingScreen')}
                activeOpacity={0.88}
              >
                <MaterialCommunityIcons name="plus-circle-outline" size={16} color="#FFFFFF" />
                <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '800' }}>+ Book Service Request</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* ── 6. Featured Services Section (Popular Services 2-Col Grid) ── */}
        <View style={styles.sectionMargin}>
          <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 14 }]}>
            Popular Services
          </Text>

          <View style={styles.gridContainer}>
            {POPULAR_SERVICES.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.gridCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    borderRadius: 28,
                  },
                ]}
                onPress={() => navigation.navigate('ServiceBookingScreen', { category: item.id })}
                activeOpacity={0.88}
              >
                <View style={[styles.gridIconCircle, { backgroundColor: isDarkMode ? 'rgba(0,208,132,0.12)' : '#EBF5F0' }]}>
                  <MaterialCommunityIcons name={item.icon} size={24} color={isDarkMode ? '#00D084' : '#0E7A53'} />
                </View>

                <Text style={[styles.gridCardTitle, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.gridCardSub, { color: colors.textSecondary }]} numberOfLines={2}>
                  {item.subtitle}
                </Text>

                <Text style={[styles.gridCardLink, { color: isDarkMode ? '#00D084' : '#0E7A53' }]}>
                  {item.actionText}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── 7. Recommended For Your System ── */}
        <View style={styles.sectionMargin}>
          <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 14 }]}>
            Recommended For Your System
          </Text>

          <View style={{ flexDirection: 'row', gap: 12 }}>
            {/* Rec Card 1 */}
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: colors.card,
                borderColor: colors.border,
                borderWidth: 1,
                borderRadius: 22,
                padding: 14,
                justifyContent: 'space-between',
              }}
              onPress={() => navigation.navigate('ServiceBookingScreen')}
              activeOpacity={0.88}
            >
              <View style={{ marginBottom: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4, marginBottom: 6 }}>
                  <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textSecondary }} numberOfLines={1}>Villa Heat Pump</Text>
                  <View style={{ backgroundColor: 'rgba(0, 208, 132, 0.15)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 }}>
                    <Text style={{ fontSize: 9.5, fontWeight: '800', color: isDarkMode ? '#00D084' : '#0E7A53' }}>95% Match</Text>
                  </View>
                </View>

                <Text style={{ fontSize: 15, fontWeight: '800', color: colors.text, marginBottom: 4 }} numberOfLines={1}>Your VCHP-17</Text>
                <Text style={{ fontSize: 11.5, fontWeight: '700', color: isDarkMode ? '#00D084' : '#0E7A53' }}>
                  • Maintenance Due
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => navigation.navigate('ServiceBookingScreen')}
                style={{ marginTop: 8 }}
              >
                <Text style={{ fontSize: 12.5, fontWeight: '800', color: isDarkMode ? '#00D084' : '#0E7A53' }}>
                  Book Service →
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>

            {/* Rec Card 2 */}
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: colors.card,
                borderColor: colors.border,
                borderWidth: 1,
                borderRadius: 22,
                padding: 14,
                justifyContent: 'space-between',
              }}
              onPress={() => navigation.navigate('ServiceBookingScreen')}
              activeOpacity={0.88}
            >
              <View style={{ marginBottom: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4, marginBottom: 6 }}>
                  <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textSecondary }} numberOfLines={1}>Commercial Unit</Text>
                  <View style={{ backgroundColor: 'rgba(0, 208, 132, 0.15)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 }}>
                    <Text style={{ fontSize: 9.5, fontWeight: '800', color: isDarkMode ? '#00D084' : '#0E7A53' }}>92% Match</Text>
                  </View>
                </View>

                <Text style={{ fontSize: 15, fontWeight: '800', color: colors.text, marginBottom: 4 }} numberOfLines={1}>VCHP-100</Text>
                <Text style={{ fontSize: 11.5, fontWeight: '700', color: '#EAB308' }}>
                  • Filter Cleaning
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => navigation.navigate('ServiceBookingScreen')}
                style={{ marginTop: 8 }}
              >
                <Text style={{ fontSize: 12.5, fontWeight: '800', color: isDarkMode ? '#00D084' : '#0E7A53' }}>
                  Schedule →
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </View>
        </View>





        {/* ── 10. Expert Assistance Banner ── */}
        <View style={styles.sectionMargin}>
          <TouchableOpacity
            style={{
              backgroundColor: isDarkMode ? '#13211B' : '#EDF7F2',
              borderColor: isDarkMode ? 'rgba(0, 208, 132, 0.25)' : 'rgba(0, 168, 107, 0.2)',
              borderRadius: 24,
              borderWidth: 1,
              padding: 18,
            }}
            onPress={handleCallSupport}
            activeOpacity={0.9}
          >
            {/* Top Text Content */}
            <View style={{ marginBottom: 14 }}>
              <Text style={{ color: colors.text, fontSize: 16, fontWeight: '800', lineHeight: 22 }}>
                Need help choosing the right service?
              </Text>
              <Text style={{ color: colors.textSecondary, fontSize: 12.5, marginTop: 4 }}>
                Talk to our certified service & thermodynamic experts.
              </Text>
            </View>

            {/* Bottom Row: Icon on Left, Button on Right */}
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="headset" size={22} color="#FFFFFF" />
              </View>

              <View style={{ backgroundColor: colors.primary, paddingHorizontal: 18, paddingVertical: 11, borderRadius: 16, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '800' }}>Talk to an Expert →</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* ── 11. Knowledge Center (Helpful Resources) ── */}
        <View style={styles.sectionMargin}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Helpful Resources</Text>
            <TouchableOpacity onPress={() => navigation.navigate('FAQScreen')}>
              <Text style={[styles.seeAllLink, { color: isDarkMode ? '#00D084' : '#0E7A53' }]}>View all →</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.resourcesScroll}>
            {KNOWLEDGE_RESOURCES.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.resourceCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                onPress={() => navigation.navigate('FAQScreen')}
                activeOpacity={0.88}
              >
                <View style={[styles.resIconBox, { backgroundColor: isDarkMode ? 'rgba(0,208,132,0.12)' : '#EBF5F0' }]}>
                  <MaterialCommunityIcons name={item.icon} size={22} color={isDarkMode ? '#00D084' : '#0E7A53'} />
                </View>

                <Text style={[styles.resTitle, { color: colors.text }]} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={[styles.resDesc, { color: colors.textSecondary }]} numberOfLines={2}>
                  {item.desc}
                </Text>

                <Text style={[styles.resTime, { color: colors.textLight }]}>{item.readTime}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* ── VindAI Support Assistant Modal ── */}
      <Modal visible={aiModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.modalHeader}>
              <View style={styles.modalTitleRow}>
                <MaterialCommunityIcons name="creation" size={22} color={isDarkMode ? '#00D084' : '#0E7A53'} />
                <Text style={[styles.modalTitle, { color: colors.text }]}>VindAI Service Assistant</Text>
              </View>
              <TouchableOpacity onPress={() => setAiModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={22} color={colors.text} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.modalSub, { color: colors.textSecondary }]}>
              Ask VindAI anything about maintenance, COP optimization, ticket status, or warranty claims.
            </Text>

            <View style={[styles.modalInputWrap, { backgroundColor: colors.background, borderColor: colors.border }]}>
              <TextInput
                style={[styles.modalInput, { color: colors.text }]}
                placeholder="Type your query here..."
                placeholderTextColor={colors.textLight}
                value={aiQuery}
                onChangeText={setAiQuery}
              />
              <TouchableOpacity
                style={[styles.modalSendBtn, { backgroundColor: isDarkMode ? '#00D084' : '#0E7A53' }]}
                onPress={() => {
                  Alert.alert('VindAI Assistant', `Query submitted: "${aiQuery || 'Heat pump maintenance'}". An engineer will call you shortly.`);
                  setAiModalVisible(false);
                }}
              >
                <MaterialCommunityIcons name="send" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.quickAssistBox}>
              <Text style={[styles.quickAssistTitle, { color: colors.text }]}>Frequent Resolutions:</Text>
              {[
                'Compressor pressure check steps',
                'Schedule annual COP health audit',
                'Submit warranty photo for part replacement',
              ].map((q, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.modalQueryItem}
                  onPress={() => setAiQuery(q)}
                >
                  <MaterialCommunityIcons name="arrow-right-circle-outline" size={16} color={isDarkMode ? '#00D084' : '#0E7A53'} />
                  <Text style={[styles.modalQueryText, { color: colors.text }]}>{q}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>

      {/* ── System Diagnostics Modal ── */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={diagnosticsModalVisible}
        onRequestClose={() => setDiagnosticsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.card, borderColor: colors.border, maxHeight: '85%' }]}>
            <View style={styles.modalHeader}>
              <View style={styles.modalTitleRow}>
                <MaterialCommunityIcons name="chart-box-outline" size={22} color={isDarkMode ? '#00D084' : '#0E7A53'} />
                <Text style={[styles.modalTitle, { color: colors.text }]}>Live System Diagnostics</Text>
              </View>
              <TouchableOpacity onPress={() => setDiagnosticsModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={22} color={colors.text} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.modalSub, { color: colors.textSecondary }]}>
              Real-time telemetry scan for unit #VS-VCHP17-2025-9841
            </Text>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingVertical: 10 }}>
              {/* Status Header Pill */}
              <View style={[styles.diagStatusCard, { backgroundColor: isDarkMode ? 'rgba(0, 208, 132, 0.12)' : '#E6F4F0', borderColor: isDarkMode ? 'rgba(0, 208, 132, 0.3)' : 'rgba(0, 168, 107, 0.2)' }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <View style={styles.pulseGreenDot} />
                  <Text style={[styles.diagStatusText, { color: isDarkMode ? '#00D084' : '#00A86B' }]}>
                    All 12 Diagnostic Sensors Normal
                  </Text>
                </View>
                <Text style={{ fontSize: 11, color: colors.textSecondary }}>Last Scanned: Just Now</Text>
              </View>

              {/* Metrics Grid */}
              <View style={styles.diagGrid}>
                <View style={[styles.diagMetricBox, { backgroundColor: colors.background, borderColor: colors.border }]}>
                  <MaterialCommunityIcons name="speedometer" size={20} color="#00A86B" />
                  <Text style={[styles.diagMetricVal, { color: colors.text }]}>4.85 COP</Text>
                  <Text style={[styles.diagMetricLab, { color: colors.textSecondary }]}>Calculated COP (Target 4.95)</Text>
                </View>

                <View style={[styles.diagMetricBox, { backgroundColor: colors.background, borderColor: colors.border }]}>
                  <MaterialCommunityIcons name="clock-outline" size={20} color={colors.primary} />
                  <Text style={[styles.diagMetricVal, { color: colors.text }]}>320 Hours</Text>
                  <Text style={[styles.diagMetricLab, { color: colors.textSecondary }]}>Compressor Runtime</Text>
                </View>

                <View style={[styles.diagMetricBox, { backgroundColor: colors.background, borderColor: colors.border }]}>
                  <MaterialCommunityIcons name="gauge" size={20} color="#3B82F6" />
                  <Text style={[styles.diagMetricVal, { color: colors.text }]}>1.85 MPa</Text>
                  <Text style={[styles.diagMetricLab, { color: colors.textSecondary }]}>R410A Line Pressure</Text>
                </View>

                <View style={[styles.diagMetricBox, { backgroundColor: colors.background, borderColor: colors.border }]}>
                  <MaterialCommunityIcons name="water-pump" size={20} color="#8B5CF6" />
                  <Text style={[styles.diagMetricVal, { color: colors.text }]}>1,800 L/h</Text>
                  <Text style={[styles.diagMetricLab, { color: colors.textSecondary }]}>Water Circulation Rate</Text>
                </View>
              </View>

              {/* Temperature Delta Card */}
              <View style={[styles.tempCard, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <Text style={[styles.tempTitle, { color: colors.textSecondary }]}>WATER TEMPERATURE DELTA</Text>
                <View style={styles.tempRow}>
                  <View style={styles.tempCol}>
                    <Text style={[styles.tempVal, { color: colors.text }]}>24.5 °C</Text>
                    <Text style={[styles.tempLab, { color: colors.textSecondary }]}>Inlet Water</Text>
                  </View>
                  <MaterialCommunityIcons name="arrow-right-bold" size={22} color={colors.primary} />
                  <View style={styles.tempCol}>
                    <Text style={[styles.tempValHighlight, { color: colors.primary }]}>55.0 °C</Text>
                    <Text style={[styles.tempLab, { color: colors.textSecondary }]}>Target Outlet</Text>
                  </View>
                </View>
              </View>
            </ScrollView>

            <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
              <TouchableOpacity
                style={[styles.modalRescanBtn, { backgroundColor: colors.primary }]}
                onPress={() => {
                  setIsScanning(true);
                  setTimeout(() => {
                    setIsScanning(false);
                    Alert.alert('Diagnostics Rescan Complete', 'System health verified 100%. Operational parameters are within peak COP ranges.');
                  }, 1200);
                }}
                activeOpacity={0.88}
              >
                <MaterialCommunityIcons name={isScanning ? "sync" : "refresh"} size={18} color="#FFFFFF" />
                <Text style={styles.modalRescanText}>{isScanning ? 'Scanning Unit...' : 'Run Live Diagnostic Rescan'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ── Warranty Certificate Viewer Modal ── */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={warrantyModalVisible}
        onRequestClose={() => setWarrantyModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.card, borderColor: colors.border, maxHeight: '85%' }]}>
            <View style={styles.modalHeader}>
              <View style={styles.modalTitleRow}>
                <MaterialCommunityIcons name="shield-check" size={22} color="#00A86B" />
                <Text style={[styles.modalTitle, { color: colors.text }]}>Warranty Certificate</Text>
              </View>
              <TouchableOpacity onPress={() => setWarrantyModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={22} color={colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 10 }}>
              {/* Certificate Official Paper Card */}
              <View style={[styles.certPaperCard, { backgroundColor: isDarkMode ? '#13211B' : '#FFFDF9', borderColor: '#C9A96E' }]}>
                <View style={styles.certHeaderRow}>
                  <MaterialCommunityIcons name="crown-outline" size={26} color="#C9A96E" />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.certBrandTitle}>VINDSOL CARE+ CERTIFICATE</Text>
                    <Text style={styles.certSubText}>Official 5-Year Manufacturer Warranty</Text>
                  </View>
                  <View style={styles.certVerifiedBadge}>
                    <Text style={styles.certVerifiedText}>VERIFIED</Text>
                  </View>
                </View>

                <View style={styles.certDivider} />

                <View style={styles.certMetaGrid}>
                  <View style={styles.certMetaCol}>
                    <Text style={styles.certMetaLabel}>CERTIFICATE NO.</Text>
                    <Text style={[styles.certMetaVal, { color: colors.text }]}>CERT-VS-2026-9841</Text>
                  </View>
                  <View style={styles.certMetaCol}>
                    <Text style={styles.certMetaLabel}>REGISTERED OWNER</Text>
                    <Text style={[styles.certMetaVal, { color: colors.text }]}>Sivaguru P</Text>
                  </View>
                  <View style={styles.certMetaCol}>
                    <Text style={styles.certMetaLabel}>EQUIPMENT MODEL</Text>
                    <Text style={[styles.certMetaVal, { color: colors.text }]}>VindSol Vaio / VCHP Series</Text>
                  </View>
                  <View style={styles.certMetaCol}>
                    <Text style={styles.certMetaLabel}>COVERAGE DURATION</Text>
                    <Text style={[styles.certMetaValHighlight, { color: '#00A86B' }]}>5 Years (2025 - 2030)</Text>
                  </View>
                </View>

                <View style={styles.certTermsBox}>
                  <Text style={styles.certTermsText}>
                    • 100% replacement coverage on Compressor & Heat Exchanger.{'\n'}
                    • Includes free annual pre-season maintenance & COP tuning.{'\n'}
                    • 24/7 Priority Emergency Field Technician Dispatch.
                  </Text>
                </View>
              </View>
            </ScrollView>

            <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
              <TouchableOpacity
                style={[styles.certDownloadBtn, { backgroundColor: isDarkMode ? '#00D084' : '#0E7A53' }]}
                onPress={() => {
                  Alert.alert('Download Started', 'VindSol_Warranty_Certificate_CERT-VS-2026-9841.pdf has been downloaded to your device.');
                }}
                activeOpacity={0.88}
              >
                <MaterialCommunityIcons name="download" size={18} color={isDarkMode ? '#0A0F14' : '#FFFFFF'} />
                <Text style={[styles.certDownloadBtnText, { color: isDarkMode ? '#0A0F14' : '#FFFFFF' }]}>Download Official PDF</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.certShareBtn, { backgroundColor: colors.primarySurface, borderColor: colors.primary }]}
                onPress={async () => {
                  try {
                    await Share.share({
                      message: 'VindSol Heat Pump Warranty Certificate #CERT-VS-2026-9841. Registered for 5 Years Full Coverage (2025 - 2030).',
                    });
                  } catch (e) {
                    console.log(e);
                  }
                }}
                activeOpacity={0.88}
              >
                <MaterialCommunityIcons name="share-variant" size={18} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 10,
  },

  /* ── Header ── */
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 10,
  },
  headerLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#0E7A53',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  headerGridBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  headerBellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    position: 'relative',
  },
  bellBadgeDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#0E7A53',
  },

  /* Greeting */
  greetingPadding: {
    paddingHorizontal: 24,
    marginTop: 8,
    marginBottom: 20,
  },
  greetingTag: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  greetingSub: {
    fontSize: 16,
    fontWeight: '400',
  },

  sectionMargin: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },

  /* Hero Banner */
  heroCard: {
    borderRadius: 32,
    borderWidth: 1,
    padding: 20,
    shadowColor: 'rgba(0, 0, 0, 0.06)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 4,
  },
  heroTopContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  heroLeftContent: {
    flex: 1,
    paddingRight: 12,
  },
  careBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  careBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  heroHeadline: {
    fontSize: 19,
    fontWeight: '800',
    lineHeight: 25,
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  heroDesc: {
    fontSize: 12,
    lineHeight: 17,
  },
  heroActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  primaryCallBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 18,
  },
  primaryCallText: {
    fontSize: 12,
    fontWeight: '700',
  },
  secondaryChatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 18,
    borderWidth: 1,
  },
  secondaryChatText: {
    fontSize: 12,
    fontWeight: '700',
  },
  heroRightImageWrap: {
    width: 110,
    height: 120,
    borderRadius: 20,
    overflow: 'hidden',
  },
  heroRightImg: {
    width: '100%',
    height: '100%',
  },

  /* Search Bar */
  searchBarWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 32,
    borderWidth: 1,
    gap: 10,
    marginBottom: 12,
    shadowColor: 'rgba(0,0,0,0.04)',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 0,
  },
  sparkleCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  queryChipsScroll: {
    gap: 8,
  },
  queryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  queryChipText: {
    fontSize: 12,
    fontWeight: '500',
  },

  /* Category Pills */
  pillsScroll: {
    gap: 10,
  },
  pillBtn: {
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillBtnText: {
    fontSize: 13,
  },

  /* Active Requests */
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  seeAllLink: {
    fontSize: 13,
    fontWeight: '700',
  },
  requestsScroll: {
    gap: 14,
  },
  requestCard: {
    width: 260,
    borderRadius: 28,
    borderWidth: 1,
    padding: 20,
  },
  reqTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reqTypeTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  reqStatusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  reqStatusText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#0E7A53',
  },
  reqDetail: {
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 14,
  },
  reqActionBtn: {
    alignSelf: 'flex-start',
  },
  reqActionText: {
    fontSize: 12.5,
    fontWeight: '800',
  },

  /* Popular Services Grid */
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  gridCard: {
    width: '48%',
    padding: 16,
    borderWidth: 1,
    marginBottom: 4,
    shadowColor: 'rgba(0, 0, 0, 0.04)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 2,
  },
  gridIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  gridCardTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    marginBottom: 6,
  },
  gridCardSub: {
    fontSize: 11.5,
    lineHeight: 16,
    marginBottom: 14,
  },
  gridCardLink: {
    fontSize: 12,
    fontWeight: '800',
  },

  /* Recommendations */
  recGridRow: {
    flexDirection: 'row',
    gap: 12,
  },
  recCard: {
    flex: 1,
    borderRadius: 28,
    borderWidth: 1,
    padding: 18,
  },
  recHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  recPropLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
  priorityPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  priorityText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#0E7A53',
  },
  recSystemTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  recStatusAlert: {
    fontSize: 11.5,
    fontWeight: '600',
    marginBottom: 14,
  },
  recBookBtn: {
    alignSelf: 'flex-start',
  },
  recBookBtnText: {
    fontSize: 12,
    fontWeight: '800',
  },

  /* AMC Card */
  amcCard: {
    borderRadius: 32,
    borderWidth: 1.5,
    padding: 24,
  },
  amcHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  goldBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(201, 169, 110, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  goldBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#C9A96E',
    letterSpacing: 0.8,
  },
  amcGoldTag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#C9A96E',
  },
  amcTitle: {
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 23,
    marginBottom: 16,
  },
  benefitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    width: '46%',
  },
  benefitText: {
    fontSize: 12,
    fontWeight: '600',
  },
  amcBtn: {
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  amcBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  /* Timeline */
  timelineBox: {
    borderRadius: 28,
    borderWidth: 1,
    padding: 20,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 14,
  },
  timelineIconCol: {
    alignItems: 'center',
  },
  timelineDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginVertical: 4,
  },
  timelineContent: {
    paddingBottom: 16,
  },
  timelineLabel: {
    fontSize: 13.5,
  },
  timelineDate: {
    fontSize: 11,
    marginTop: 2,
  },

  /* Expert Banner */
  expertBanner: {
    borderRadius: 28,
    borderWidth: 1,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  expertAvatarWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#0E7A53',
  },
  expertAvatarImg: {
    width: '100%',
    height: '100%',
  },
  expertTextWrap: {
    flex: 1,
  },
  expertTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    lineHeight: 18,
    marginBottom: 2,
  },
  expertSub: {
    fontSize: 11.5,
  },
  expertCtaBtn: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 18,
  },
  expertCtaText: {
    fontSize: 11.5,
    fontWeight: '700',
  },

  /* Knowledge Resources */
  resourcesScroll: {
    gap: 12,
  },
  resourceCard: {
    width: 200,
    borderRadius: 28,
    borderWidth: 1,
    padding: 16,
  },
  resIconBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  resTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    marginBottom: 4,
  },
  resDesc: {
    fontSize: 11,
    lineHeight: 15,
    marginBottom: 10,
  },
  resTime: {
    fontSize: 10,
    fontWeight: '600',
  },

  /* Modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderWidth: 1,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  modalSub: {
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 18,
  },
  modalInputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 10,
    marginBottom: 18,
  },
  modalInput: {
    flex: 1,
    fontSize: 14,
  },
  modalSendBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickAssistBox: {
    gap: 10,
  },
  quickAssistTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  modalQueryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modalQueryText: {
    fontSize: 12.5,
    fontWeight: '600',
  },

  /* System Health Widget */
  healthCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
  },
  healthTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  healthScoreWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  scoreBadgeCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreVal: {
    fontSize: 16,
    fontWeight: '900',
  },
  healthTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  healthSub: {
    fontSize: 11.5,
    marginTop: 1,
  },
  activeStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pulseGreenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#00D084',
  },
  activeStatusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  meterContainer: {
    marginBottom: 12,
  },
  meterTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  meterFill: {
    height: '100%',
    borderRadius: 4,
  },
  dividerLight: {
    height: 1,
    backgroundColor: 'rgba(150,150,150,0.12)',
    marginVertical: 12,
  },
  warrantyGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
    gap: 10,
  },
  warrantyCol: {
    flex: 1,
  },
  warrantyLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 3,
  },
  warrantyLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  warrantyVal: {
    fontSize: 13,
    fontWeight: '800',
  },
  warrantyValHighlight: {
    fontSize: 13,
    fontWeight: '800',
  },
  healthActionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  healthActionChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: 16,
    borderWidth: 1,
  },
  healthActionChipText: {
    fontSize: 11.5,
    fontWeight: '700',
  },

  /* Diagnostics Modal Styles */
  diagStatusCard: {
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  diagStatusText: {
    fontSize: 12,
    fontWeight: '800',
  },
  diagGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  diagMetricBox: {
    width: '48%',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    gap: 4,
  },
  diagMetricVal: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 2,
  },
  diagMetricLab: {
    fontSize: 11,
  },
  tempCard: {
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  tempTitle: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tempCol: {
    alignItems: 'center',
  },
  tempVal: {
    fontSize: 16,
    fontWeight: '800',
  },
  tempValHighlight: {
    fontSize: 16,
    fontWeight: '900',
  },
  tempLab: {
    fontSize: 11,
    marginTop: 2,
  },
  modalRescanBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 16,
  },
  modalRescanText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  /* Warranty Certificate Modal Styles */
  certPaperCard: {
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 18,
  },
  certHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  certBrandTitle: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.8,
    color: '#C9A96E',
  },
  certSubText: {
    fontSize: 11,
    color: '#888',
    marginTop: 1,
  },
  certVerifiedBadge: {
    backgroundColor: 'rgba(201, 169, 110, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  certVerifiedText: {
    fontSize: 9.5,
    fontWeight: '900',
    color: '#C9A96E',
    letterSpacing: 0.5,
  },
  certDivider: {
    height: 1,
    backgroundColor: 'rgba(201, 169, 110, 0.3)',
    marginVertical: 12,
  },
  certMetaGrid: {
    gap: 10,
  },
  certMetaCol: {},
  certMetaLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#888',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  certMetaVal: {
    fontSize: 13,
    fontWeight: '700',
  },
  certMetaValHighlight: {
    fontSize: 13,
    fontWeight: '800',
  },
  certTermsBox: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(201, 169, 110, 0.2)',
  },
  certTermsText: {
    fontSize: 11,
    lineHeight: 16,
    color: '#666',
  },
  certDownloadBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 16,
  },
  certDownloadBtnText: {
    fontSize: 13,
    fontWeight: '800',
  },
  certShareBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
