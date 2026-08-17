import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import Header from '../components/common/Header';
import Badge from '../components/common/Badge';
import {
  SERVICE_CATEGORIES,
  SERVICE_LOCATIONS,
  MY_SERVICE_REQUESTS,
} from '../data/mockData';

const ServicesScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { colors, theme, isDarkMode } = useTheme();
  const [activeSegment, setActiveSegment] = useState('overview');

  const handleCallSupport = () => {
    Linking.openURL('tel:18001234567').catch(() =>
      Alert.alert('Customer Support Hotline', 'Call: +91 1800-123-4567')
    );
  };

  const handleEmailSupport = () => {
    Linking.openURL('mailto:support@vindsol.com?subject=VindSol%20Customer%20Support%20Request').catch(() =>
      Alert.alert('Email Support', 'Write to us at: support@vindsol.com')
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title="Customer Services"
        subtitle="Support, After-Sales & Warranty"
        showBack={false}
        rightComponent={
          <TouchableOpacity
            style={[styles.faqHeaderBtn, { backgroundColor: colors.primarySurface }]}
            onPress={() => navigation.navigate('FAQScreen')}
          >
            <MaterialCommunityIcons name="help-circle-outline" size={20} color={colors.primary} />
            <Text style={[styles.faqHeaderBtnText, { color: colors.primary }]}>FAQs</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 90 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Quick Support Hotline Banner ─────────────────────────────────── */}
        <View style={[styles.hotlineBanner, { backgroundColor: isDarkMode ? '#0F172A' : '#0B5D3B' }]}>
          <View style={styles.hotlineContent}>
            <View style={styles.hotlineTagRow}>
              <MaterialCommunityIcons name="shield-check" size={16} color="#00A86B" />
              <Text style={styles.hotlineTagText}>VINDSOL 24/7 SUPPORT</Text>
            </View>
            <Text style={styles.hotlineTitle}>Need Assistance with Your Heat Pump?</Text>
            <Text style={styles.hotlineSub}>
              Toll-Free Hotline: 1800-123-4567 • Average response time &lt; 15 mins
            </Text>
          </View>

          <View style={styles.hotlineActions}>
            <TouchableOpacity style={styles.callBtn} onPress={handleCallSupport} activeOpacity={0.85}>
              <MaterialCommunityIcons name="phone-in-talk" size={18} color="#FFFFFF" />
              <Text style={styles.callBtnText}>Call Now</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.emailBtn} onPress={handleEmailSupport} activeOpacity={0.85}>
              <MaterialCommunityIcons name="email-outline" size={18} color="#FFFFFF" />
              <Text style={styles.emailBtnText}>Email Support</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Segment Toggle ─────────────────────────────────────────────────── */}
        <View style={[styles.segmentContainer, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <TouchableOpacity
            style={[
              styles.segmentBtn,
              activeSegment === 'overview' && { backgroundColor: colors.primarySurface },
            ]}
            onPress={() => setActiveSegment('overview')}
          >
            <Text
              style={[
                styles.segmentText,
                { color: activeSegment === 'overview' ? colors.primary : colors.textSecondary },
              ]}
            >
              After-Sales & Services
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.segmentBtn,
              activeSegment === 'tickets' && { backgroundColor: colors.primarySurface },
            ]}
            onPress={() => setActiveSegment('tickets')}
          >
            <Text
              style={[
                styles.segmentText,
                { color: activeSegment === 'tickets' ? colors.primary : colors.textSecondary },
              ]}
            >
              My Requests ({MY_SERVICE_REQUESTS.length})
            </Text>
          </TouchableOpacity>
        </View>

        {activeSegment === 'overview' ? (
          <>
            {/* ── Service Categories Grid ──────────────────────────────────────── */}
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>After-Sales Services</Text>
              <TouchableOpacity onPress={() => navigation.navigate('ServiceBookingScreen')}>
                <Text style={[styles.raiseLink, { color: colors.primary }]}>+ Raise Ticket</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.servicesGrid}>
              {SERVICE_CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.serviceCard,
                    { backgroundColor: colors.card, borderColor: colors.borderLight },
                  ]}
                  onPress={() => navigation.navigate('ServiceBookingScreen', { category: cat.id })}
                  activeOpacity={0.88}
                >
                  <View style={[styles.serviceIconWrap, { backgroundColor: colors.primarySurface }]}>
                    <MaterialCommunityIcons name={cat.icon} size={28} color={colors.primary} />
                  </View>
                  <Badge label={cat.badge} variant="accent" style={styles.cardBadge} />
                  <Text style={[styles.serviceTitle, { color: colors.text }]}>{cat.title}</Text>
                  <Text style={[styles.serviceSub, { color: colors.textSecondary }]} numberOfLines={2}>
                    {cat.subtitle}
                  </Text>
                  <View style={styles.cardFooter}>
                    <Text style={[styles.bookBtnText, { color: colors.primary }]}>Request Service →</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {/* ── Quick Knowledge & Self-Help ──────────────────────────────────── */}
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Self-Service & Documentation</Text>
            </View>

            <View style={styles.quickLinksRow}>
              <TouchableOpacity
                style={[styles.quickLinkCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
                onPress={() => navigation.navigate('FAQScreen')}
              >
                <MaterialCommunityIcons name="text-box-search-outline" size={24} color={colors.primary} />
                <View style={styles.quickLinkInfo}>
                  <Text style={[styles.quickLinkTitle, { color: colors.text }]}>FAQ Knowledge Base</Text>
                  <Text style={[styles.quickLinkSub, { color: colors.textSecondary }]}>
                    Self-help answers for installation & tech specs
                  </Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textLight} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.quickLinkCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
                onPress={() => navigation.navigate('DownloadsScreen')}
              >
                <MaterialCommunityIcons name="file-pdf-box" size={24} color={colors.primary} />
                <View style={styles.quickLinkInfo}>
                  <Text style={[styles.quickLinkTitle, { color: colors.text }]}>Product Documentation</Text>
                  <Text style={[styles.quickLinkSub, { color: colors.textSecondary }]}>
                    Brochures, datasheets & user manuals
                  </Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textLight} />
              </TouchableOpacity>
            </View>

            {/* ── Regional Office Hubs ─────────────────────────────────────────── */}
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Regional Service Hubs</Text>
            </View>

            {SERVICE_LOCATIONS.map((loc) => (
              <View
                key={loc.id}
                style={[styles.locationCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
              >
                <View style={[styles.locIconWrap, { backgroundColor: colors.primarySurface }]}>
                  <MaterialCommunityIcons name="office-building-marker" size={22} color={colors.primary} />
                </View>
                <View style={styles.locContent}>
                  <Text style={[styles.locCity, { color: colors.text }]}>{loc.city}</Text>
                  <Text style={[styles.locAddress, { color: colors.textSecondary }]}>{loc.address}</Text>
                  <View style={styles.locContactRow}>
                    <Text style={[styles.locPhone, { color: colors.primary }]}>{loc.phone}</Text>
                    <Text style={[styles.locEmail, { color: colors.textSecondary }]}>• {loc.email}</Text>
                  </View>
                </View>
              </View>
            ))}
          </>
        ) : (
          /* ── My Active Service Requests ────────────────────────────────────────── */
          <View style={styles.ticketsSection}>
            <View style={styles.ticketsHeaderRow}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Service History & Status</Text>
              <TouchableOpacity
                style={[styles.newTicketBtn, { backgroundColor: colors.primary }]}
                onPress={() => navigation.navigate('ServiceBookingScreen')}
              >
                <Text style={styles.newTicketBtnText}>+ Book Service</Text>
              </TouchableOpacity>
            </View>

            {MY_SERVICE_REQUESTS.map((ticket) => (
              <View
                key={ticket.id}
                style={[styles.ticketCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
              >
                <View style={styles.ticketTopRow}>
                  <Text style={[styles.ticketId, { color: colors.primary }]}>{ticket.id}</Text>
                  <View style={[styles.statusPill, { backgroundColor: ticket.statusColor + '1E' }]}>
                    <View style={[styles.statusDot, { backgroundColor: ticket.statusColor }]} />
                    <Text style={[styles.statusText, { color: ticket.statusColor }]}>{ticket.status}</Text>
                  </View>
                </View>

                <Text style={[styles.ticketProduct, { color: colors.text }]}>{ticket.productName}</Text>
                <Text style={[styles.ticketType, { color: colors.textSecondary }]}>
                  Service: {ticket.serviceType}
                </Text>

                <View style={styles.ticketDivider} />

                <View style={styles.ticketDetailsRow}>
                  <View style={styles.ticketDetailItem}>
                    <MaterialCommunityIcons name="calendar" size={16} color={colors.textSecondary} />
                    <Text style={[styles.ticketDetailText, { color: colors.text }]}>
                      {ticket.scheduledDate}
                    </Text>
                  </View>

                  <View style={styles.ticketDetailItem}>
                    <MaterialCommunityIcons name="clock-outline" size={16} color={colors.textSecondary} />
                    <Text style={[styles.ticketDetailText, { color: colors.text }]}>
                      {ticket.timeSlot}
                    </Text>
                  </View>
                </View>

                {ticket.technicianName && (
                  <View style={[styles.techRow, { backgroundColor: colors.surface }]}>
                    <MaterialCommunityIcons name="account-hard-hat" size={18} color={colors.primary} />
                    <Text style={[styles.techText, { color: colors.text }]}>
                      Technician: {ticket.technicianName} ({ticket.technicianPhone})
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 16 },
  faqHeaderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    gap: 4,
  },
  faqHeaderBtnText: { fontSize: 12, fontWeight: '600' },
  hotlineBanner: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  hotlineContent: { marginBottom: 12 },
  hotlineTagRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  hotlineTagText: { fontSize: 11, fontWeight: '700', color: '#00A86B', letterSpacing: 0.5 },
  hotlineTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF', marginBottom: 4 },
  hotlineSub: { fontSize: 12, color: 'rgba(255, 255, 255, 0.75)' },
  hotlineActions: { flexDirection: 'row', gap: 10 },
  callBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00A86B',
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
  },
  callBtnText: { fontSize: 13, fontWeight: '600', color: '#FFFFFF' },
  emailBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
  },
  emailBtnText: { fontSize: 13, fontWeight: '600', color: '#FFFFFF' },
  segmentContainer: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 4,
    marginBottom: 20,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  segmentText: { fontSize: 13, fontWeight: '600' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  raiseLink: { fontSize: 13, fontWeight: '600' },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  serviceCard: {
    width: '48%',
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    position: 'relative',
  },
  serviceIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  cardBadge: { position: 'absolute', top: 12, right: 12 },
  serviceTitle: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  serviceSub: { fontSize: 11, lineHeight: 15, marginBottom: 12 },
  cardFooter: { marginTop: 'auto' },
  bookBtnText: { fontSize: 12, fontWeight: '600' },
  quickLinksRow: { gap: 10, marginBottom: 20 },
  quickLinkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
  },
  quickLinkInfo: { flex: 1 },
  quickLinkTitle: { fontSize: 14, fontWeight: '600' },
  quickLinkSub: { fontSize: 11, marginTop: 2 },
  locationCard: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
    gap: 12,
  },
  locIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locContent: { flex: 1 },
  locCity: { fontSize: 14, fontWeight: '700', marginBottom: 2 },
  locAddress: { fontSize: 12, lineHeight: 16, marginBottom: 6 },
  locContactRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  locPhone: { fontSize: 12, fontWeight: '600' },
  locEmail: { fontSize: 12 },
  ticketsSection: { gap: 12 },
  ticketsHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  newTicketBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  newTicketBtnText: { fontSize: 12, fontWeight: '600', color: '#FFFFFF' },
  ticketCard: { borderRadius: 14, borderWidth: 1, padding: 14 },
  ticketTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  ticketId: { fontSize: 13, fontWeight: '700' },
  statusPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, gap: 4 },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 11, fontWeight: '600' },
  ticketProduct: { fontSize: 14, fontWeight: '700', marginBottom: 2 },
  ticketType: { fontSize: 12, marginBottom: 10 },
  ticketDivider: { height: 1, backgroundColor: '#E2E8F0', marginVertical: 8 },
  ticketDetailsRow: { flexDirection: 'row', gap: 16, marginBottom: 8 },
  ticketDetailItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  ticketDetailText: { fontSize: 12 },
  techRow: { flexDirection: 'row', alignItems: 'center', padding: 8, borderRadius: 8, gap: 8, marginTop: 4 },
  techText: { fontSize: 12, fontWeight: '500' },
});

export default ServicesScreen;
