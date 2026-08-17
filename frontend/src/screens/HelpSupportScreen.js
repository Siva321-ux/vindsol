import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  LayoutAnimation,
  UIManager,
  Platform,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQS = [
  { q: 'How do I size a heat pump for my home?', a: 'Use our Heat Pump Selection Calculator under the Calc tab. Enter your water volume, inlet/outlet temperatures, and daily usage hours to get accurate capacity recommendations.' },
  { q: 'What is the warranty on VindSol products?', a: 'All VindSol heat pumps come with a 2-year comprehensive warranty covering parts and labor. Extended warranty up to 5 years is available on request.' },
  { q: 'How do I track my order & service status?', a: 'Navigate to My Orders or Service Requests in your Profile. Each order shows a live step tracker with real-time status updates.' },
  { q: 'Can I get an on-site product demonstration?', a: 'Yes! Contact our sales team via Live Chat or Call Support below. We offer on-site demos for commercial and industrial installations.' },
  { q: 'What refrigerants do VindSol products use?', a: 'Our domestic and commercial range uses R32 and R410A — both eco-friendly refrigerants with high energy efficiency.' },
];

const CATEGORY_CHIPS = [
  { id: 'install', label: '🔧 Installation' },
  { id: 'warranty', label: '🛡️ Warranty' },
  { id: 'maint', label: '⚙️ Maintenance' },
  { id: 'orders', label: '📦 Orders' },
  { id: 'tech', label: '⚡ Technical Issue' },
  { id: 'sizing', label: '🧮 Sizing Tool' },
];

const PRIORITIES = ['Normal', 'High', 'Urgent (System Down)'];

export default function HelpSupportScreen({ navigation }) {
  const { colors, isDarkMode } = useTheme();
  const [openFaq, setOpenFaq]       = useState(null);
  const [faqSearch, setFaqSearch]   = useState('');
  const [faqVotes, setFaqVotes]     = useState({});
  const [selectedCat, setSelectedCat] = useState('tech');
  const [priority, setPriority]     = useState('Normal');
  const [desc, setDesc]             = useState('');
  const [attachedFile, setAttachedFile] = useState(false);

  const toggleFaq = (idx) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const handleVote = (idx, vote) => {
    setFaqVotes(prev => ({ ...prev, [idx]: vote }));
    Alert.alert('Feedback Received', `Thank you for marking this answer as ${vote === 'yes' ? 'helpful' : 'unhelpful'}.`);
  };

  const handleEmergencyCall = () => {
    Alert.alert('Emergency Hotline', 'Connecting to VindSol 24/7 Field Service Emergency Dispatch (1800-425-VIND)...');
  };

  const handleContactPress = (type) => {
    Alert.alert(`${type} Support`, `Connecting to VindSol 24/7 ${type} team...`);
  };

  const handleSubmitTicket = () => {
    if (!desc.trim()) {
      Alert.alert('Validation Error', 'Please enter a description of your issue before submitting.');
      return;
    }
    Alert.alert('Support Ticket Raised', 'Ticket #SUP-1043 has been created. A technician will contact you within 15 minutes.');
    setDesc('');
    setAttachedFile(false);
  };

  const filteredFaqs = FAQS.filter(f =>
    !faqSearch ||
    f.q.toLowerCase().includes(faqSearch.toLowerCase()) ||
    f.a.toLowerCase().includes(faqSearch.toLowerCase())
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTextWrap}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Help & Support</Text>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>24/7 Priority Technical Assistance & Warranty Portal</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {/* Support Status Card */}
        <View style={[styles.statusCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <View style={styles.statusTopRow}>
            <View style={styles.statusPill}>
              <View style={styles.pulseDot} />
              <Text style={styles.statusPillText}>All Support Services Online</Text>
            </View>
            <Text style={[styles.statusHoursText, { color: colors.textSecondary }]}>24/7 Priority Coverage</Text>
          </View>

          <View style={styles.statusMetricsRow}>
            <View style={styles.metricItem}>
              <Text style={[styles.metricVal, { color: colors.primary }]}>2 Mins</Text>
              <Text style={[styles.metricLab, { color: colors.textSecondary }]}>Avg Response Time</Text>
            </View>
            <View style={[styles.metricDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.metricItem}>
              <Text style={[styles.metricVal, { color: colors.text }]}>99.4%</Text>
              <Text style={[styles.metricLab, { color: colors.textSecondary }]}>First-Call Resolution</Text>
            </View>
          </View>
        </View>

        {/* Contact Options (Live Chat Primary Highlighted) */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>CONTACT METHODS</Text>
        <View style={styles.contactRow}>
          {/* Primary Live Chat */}
          <TouchableOpacity
            style={[styles.contactCardPrimary, { backgroundColor: colors.primary }]}
            onPress={() => handleContactPress('Live Chat')}
            activeOpacity={0.88}
          >
            <View style={styles.contactIconWrapPrimary}>
              <MaterialCommunityIcons name="chat-processing" size={26} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.contactTitlePrimary}>Live Chat</Text>
              <Text style={styles.contactSubPrimary}>Avg wait: 2 mins • Techs Active</Text>
            </View>
            <Feather name="chevron-right" size={18} color="#FFFFFF" />
          </TouchableOpacity>

          {/* Call & Email Stack */}
          <View style={styles.contactSubRow}>
            <TouchableOpacity
              style={[styles.contactCardSub, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
              onPress={() => handleContactPress('Hotline Call')}
              activeOpacity={0.85}
            >
              <View style={[styles.contactIconWrapSub, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="phone" size={20} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.contactTitleSub, { color: colors.text }]}>Call Hotline</Text>
                <Text style={[styles.contactSubText, { color: colors.textSecondary }]}>24/7 Technical Support</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.contactCardSub, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
              onPress={() => handleContactPress('Email')}
              activeOpacity={0.85}
            >
              <View style={[styles.contactIconWrapSub, { backgroundColor: isDarkMode ? 'rgba(186,104,200,0.15)' : '#F3E5F5' }]}>
                <MaterialCommunityIcons name="email-outline" size={20} color={isDarkMode ? '#BA68C8' : '#6A1B9A'} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.contactTitleSub, { color: colors.text }]}>Email Support</Text>
                <Text style={[styles.contactSubText, { color: colors.textSecondary }]}>Response within 24 hours</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* 🚨 Emergency Support Hotline Banner */}
        <View style={styles.emergencyCard}>
          <View style={styles.emergencyTopRow}>
            <MaterialCommunityIcons name="alert-decagram" size={22} color="#D32F2F" />
            <Text style={styles.emergencyTitle}>Emergency Support — System Failure?</Text>
          </View>
          <Text style={styles.emergencySub}>
            Contact our priority field technician hotline immediately for urgent heating or hot water system outages.
          </Text>
          <TouchableOpacity style={styles.emergencyBtn} onPress={handleEmergencyCall} activeOpacity={0.88}>
            <MaterialCommunityIcons name="phone-incoming" size={18} color="#FFFFFF" />
            <Text style={styles.emergencyBtnText}>Emergency Hotline: 1800-425-VIND</Text>
          </TouchableOpacity>
        </View>

        {/* Product-Aware Smart Assistance */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>PRODUCT SUPPORT</Text>
        <View style={[styles.smartProductCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <View style={styles.smartProductHeader}>
            <View style={[styles.smartIconWrap, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="heat-pump-outline" size={24} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.smartTitle, { color: colors.text }]}>VindSol Pro 15kW</Text>
              <Text style={[styles.smartSub, { color: colors.textSecondary }]}>Registered System • ASHP-18KW</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('ServiceBookingScreen')}>
              <Text style={[styles.requestServiceLink, { color: colors.primary }]}>Request Service →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.smartBadgesRow}>
            <View style={[styles.smartBadge, { backgroundColor: isDarkMode ? 'rgba(0,208,132,0.12)' : '#E6F4F0' }]}>
              <MaterialCommunityIcons name="shield-check" size={13} color={isDarkMode ? '#00D084' : '#00A86B'} />
              <Text style={[styles.smartBadgeText, { color: isDarkMode ? '#00D084' : '#00A86B' }]}>
                Warranty Active (thru Jul 2031)
              </Text>
            </View>
            <View style={[styles.smartBadge, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.06)' : '#F4F7F5' }]}>
              <MaterialCommunityIcons name="clock-check-outline" size={13} color={colors.textSecondary} />
              <Text style={[styles.smartBadgeText, { color: colors.textSecondary }]}>Last Service: 12 Aug 2026</Text>
            </View>
          </View>
        </View>

        {/* My Active Tickets Tracker */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>MY ACTIVE TICKETS</Text>
        <View style={styles.ticketsStack}>
          <TouchableOpacity style={[styles.ticketRowCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]} activeOpacity={0.85}>
            <View style={styles.ticketRowHeader}>
              <View style={styles.ticketTitleRow}>
                <Text style={[styles.ticketId, { color: colors.text }]}>#SUP-1042</Text>
                <Text style={[styles.ticketSubject, { color: colors.textSecondary }]}>Technician Scheduled</Text>
              </View>
              <View style={[styles.ticketStatusPill, { backgroundColor: isDarkMode ? 'rgba(255,152,0,0.18)' : '#FFF3E0' }]}>
                <Text style={[styles.ticketStatusText, { color: isDarkMode ? '#FFB74D' : '#E65100' }]}>● In Progress</Text>
              </View>
            </View>
            <Text style={[styles.ticketDescSnippet, { color: colors.text }]}>Annual Heat Pump Inspection • Appointment Aug 18, 2026</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.ticketRowCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]} activeOpacity={0.85}>
            <View style={styles.ticketRowHeader}>
              <View style={styles.ticketTitleRow}>
                <Text style={[styles.ticketId, { color: colors.text }]}>#SUP-1035</Text>
                <Text style={[styles.ticketSubject, { color: colors.textSecondary }]}>Warranty Registration</Text>
              </View>
              <View style={[styles.ticketStatusPill, { backgroundColor: isDarkMode ? 'rgba(0,208,132,0.18)' : '#E6F4F0' }]}>
                <Text style={[styles.ticketStatusText, { color: isDarkMode ? '#00D084' : '#00A86B' }]}>✓ Resolved</Text>
              </View>
            </View>
            <Text style={[styles.ticketDescSnippet, { color: colors.text }]}>Solar Panel 300L Extended Warranty Certificate Issued</Text>
          </TouchableOpacity>
        </View>

        {/* Searchable FAQ with Helpfulness Voting */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>FREQUENTLY ASKED QUESTIONS</Text>
        <View style={[styles.searchWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <MaterialCommunityIcons name="magnify" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search help articles..."
            placeholderTextColor={colors.textLight}
            value={faqSearch}
            onChangeText={setFaqSearch}
          />
          {faqSearch.length > 0 && (
            <TouchableOpacity onPress={() => setFaqSearch('')}>
              <MaterialCommunityIcons name="close-circle" size={18} color={colors.textLight} />
            </TouchableOpacity>
          )}
        </View>

        <View style={[styles.faqWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          {filteredFaqs.map((faq, i) => (
            <View key={i} style={[styles.faqItem, { borderBottomColor: colors.borderLight }]}>
              <TouchableOpacity style={styles.faqQ} onPress={() => toggleFaq(i)} activeOpacity={0.75}>
                <Text style={[styles.faqQText, { color: colors.text }]}>{faq.q}</Text>
                <MaterialCommunityIcons
                  name={openFaq === i ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>
              {openFaq === i && (
                <View style={styles.faqA}>
                  <Text style={[styles.faqAText, { color: colors.textSecondary }]}>{faq.a}</Text>
                  <View style={[styles.votingRow, { borderTopColor: colors.borderLight }]}>
                    <Text style={[styles.votingTitle, { color: colors.textSecondary }]}>Was this answer helpful?</Text>
                    <View style={styles.votingBtns}>
                      <TouchableOpacity
                        style={[styles.voteBtn, faqVotes[i] === 'yes' && styles.voteBtnActive]}
                        onPress={() => handleVote(i, 'yes')}
                      >
                        <Text style={styles.voteText}>👍 Yes</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.voteBtn, faqVotes[i] === 'no' && styles.voteBtnActive]}
                        onPress={() => handleVote(i, 'no')}
                      >
                        <Text style={styles.voteText}>👎 No</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Raise a Support Ticket */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>RAISE A SUPPORT TICKET</Text>
        <View style={[styles.ticketCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          {/* Category Chips Selection */}
          <Text style={[styles.fieldLabel, { color: colors.text }]}>Issue Category</Text>
          <View style={styles.chipsRow}>
            {CATEGORY_CHIPS.map(chip => {
              const isSel = selectedCat === chip.id;
              return (
                <TouchableOpacity
                  key={chip.id}
                  style={[
                    styles.catChip,
                    {
                      backgroundColor: isSel ? colors.primary : (isDarkMode ? '#121C17' : '#F4F7F5'),
                      borderColor: isSel ? colors.primary : colors.borderLight,
                    },
                  ]}
                  onPress={() => setSelectedCat(chip.id)}
                >
                  <Text style={[styles.catChipText, { color: isSel ? '#FFFFFF' : colors.text }]}>{chip.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Priority Level Selection */}
          <Text style={[styles.fieldLabel, { color: colors.text, marginTop: 14 }]}>Priority Level</Text>
          <View style={styles.priorityRow}>
            {PRIORITIES.map(p => {
              const isP = priority === p;
              return (
                <TouchableOpacity
                  key={p}
                  style={[
                    styles.priorityChip,
                    {
                      backgroundColor: isP ? (p.includes('Urgent') ? '#D32F2F' : colors.primary) : (isDarkMode ? '#121C17' : '#F4F7F5'),
                      borderColor: isP ? (p.includes('Urgent') ? '#D32F2F' : colors.primary) : colors.borderLight,
                    },
                  ]}
                  onPress={() => setPriority(p)}
                >
                  <Text style={[styles.priorityText, { color: isP ? '#FFFFFF' : colors.text }]}>{p}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Description Textarea */}
          <Text style={[styles.fieldLabel, { color: colors.text, marginTop: 14 }]}>Detailed Description</Text>
          <TextInput
            style={[styles.textArea, { backgroundColor: isDarkMode ? '#121C17' : '#F9FBF9', borderColor: colors.borderLight, color: colors.text }]}
            placeholder="Describe your issue, error codes, or site details..."
            placeholderTextColor={colors.textLight}
            multiline
            numberOfLines={4}
            value={desc}
            onChangeText={setDesc}
          />

          {/* Attachment Box */}
          <TouchableOpacity
            style={[styles.attachBtn, { borderColor: colors.primary }]}
            onPress={() => { setAttachedFile(!attachedFile); Alert.alert('Attachment', attachedFile ? 'Attachment removed' : 'Photo / Document attached'); }}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons name={attachedFile ? 'check-circle' : 'paperclip'} size={18} color={colors.primary} />
            <Text style={[styles.attachText, { color: colors.primary }]}>
              {attachedFile ? 'Attachment Added (1 photo)' : '📎 Attach Product Photos / Warranty Specs'}
            </Text>
          </TouchableOpacity>

          {/* Submit CTA */}
          <TouchableOpacity style={[styles.submitBtn, { backgroundColor: colors.primary }]} onPress={handleSubmitTicket} activeOpacity={0.88}>
            <Text style={styles.submitText}>Submit Support Ticket</Text>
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
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: {
    padding: 6,
    marginRight: 10,
  },
  headerTextWrap: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerSub: {
    fontSize: 11,
    marginTop: 1,
  },

  body: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 10,
    marginTop: 8,
  },

  /* Support Status Card */
  statusCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
    ...SHADOWS.small,
  },
  statusTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 208, 132, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    gap: 5,
  },
  pulseDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#00D084',
  },
  statusPillText: {
    color: '#00A86B',
    fontSize: 11,
    fontWeight: '700',
  },
  statusHoursText: {
    fontSize: 11,
    fontWeight: '600',
  },
  statusMetricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    borderRadius: 14,
    paddingVertical: 10,
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricVal: {
    fontSize: 16,
    fontWeight: '800',
  },
  metricLab: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  metricDivider: {
    width: 1,
    height: 20,
  },

  /* Contact Options */
  contactRow: {
    marginBottom: 20,
    gap: 10,
  },
  contactCardPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    gap: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  contactIconWrapPrimary: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactTitlePrimary: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  contactSubPrimary: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 12,
    marginTop: 2,
  },
  contactSubRow: {
    flexDirection: 'row',
    gap: 10,
  },
  contactCardSub: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 18,
    borderWidth: 1,
    gap: 10,
    ...SHADOWS.small,
  },
  contactIconWrapSub: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactTitleSub: {
    fontSize: 13,
    fontWeight: '800',
  },
  contactSubText: {
    fontSize: 10,
    marginTop: 1,
  },

  /* Emergency Support */
  emergencyCard: {
    backgroundColor: '#FFF0F0',
    borderColor: '#FFCDD2',
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
  },
  emergencyTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  emergencyTitle: {
    color: '#D32F2F',
    fontSize: 15,
    fontWeight: '800',
  },
  emergencySub: {
    color: '#5C2C2C',
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 12,
  },
  emergencyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D32F2F',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 14,
    gap: 6,
  },
  emergencyBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  /* Smart Product Support */
  smartProductCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
    ...SHADOWS.small,
  },
  smartProductHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  smartIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  smartTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  smartSub: {
    fontSize: 12,
    marginTop: 1,
  },
  requestServiceLink: {
    fontSize: 12,
    fontWeight: '700',
  },
  smartBadgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  smartBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  smartBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },

  /* Tickets Stack */
  ticketsStack: {
    gap: 10,
    marginBottom: 20,
  },
  ticketRowCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    ...SHADOWS.small,
  },
  ticketRowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  ticketTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ticketId: {
    fontSize: 13,
    fontWeight: '800',
  },
  ticketSubject: {
    fontSize: 12,
    fontWeight: '600',
  },
  ticketStatusPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  ticketStatusText: {
    fontSize: 10,
    fontWeight: '800',
  },
  ticketDescSnippet: {
    fontSize: 12,
  },

  /* Search & FAQ */
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    height: '100%',
  },

  faqWrap: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 20,
    ...SHADOWS.small,
  },
  faqItem: {
    borderBottomWidth: 1,
  },
  faqQ: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 10,
  },
  faqQText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
  },
  faqA: {
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  faqAText: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  votingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
  },
  votingTitle: {
    fontSize: 11,
    fontWeight: '600',
  },
  votingBtns: {
    flexDirection: 'row',
    gap: 8,
  },
  voteBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.04)',
  },
  voteBtnActive: {
    backgroundColor: '#00A86B',
  },
  voteText: {
    fontSize: 11,
    fontWeight: '700',
  },

  /* Ticket Form */
  ticketCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    ...SHADOWS.small,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 8,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
  },
  catChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityChip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '700',
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    fontSize: 13,
    minHeight: 90,
    textAlignVertical: 'top',
  },
  attachBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  attachText: {
    fontSize: 12,
    fontWeight: '700',
  },
  submitBtn: {
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  submitText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
