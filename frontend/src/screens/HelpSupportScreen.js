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
import { useTheme } from '../context/ThemeContext';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQS = [
  { q: 'How do I size a heat pump for my property?', a: 'Use our Heat Pump Selection Calculator under the Calculator tab. Input water volume, inlet/outlet temperatures, and daily operating hours to receive capacity recommendations.' },
  { q: 'What is the warranty coverage on VindSol products?', a: 'All VindSol heat pumps include a standard 2-year comprehensive system warranty. Extended compressor warranties up to 5 years are included on industrial models.' },
  { q: 'How do I track my order & service status?', a: 'Navigate to My Orders or Service Requests under your Profile to view live status updates and assigned field technicians.' },
  { q: 'Can I request an on-site technical inspection?', a: 'Yes. Contact our technical team via Live Chat or Hotline. We offer site surveys for commercial and industrial installations.' },
  { q: 'What refrigerants are used in VindSol heat pumps?', a: 'VindSol systems utilize eco-friendly R32 and R410A refrigerants engineered for high COP efficiency and low GWP.' },
];

const CATEGORY_CHIPS = [
  { id: 'install', label: 'Installation', icon: 'wrench-outline' },
  { id: 'warranty', label: 'Warranty', icon: 'shield-check-outline' },
  { id: 'maint', label: 'Maintenance', icon: 'cog-outline' },
  { id: 'orders', label: 'Orders', icon: 'package-variant-closed' },
  { id: 'tech', label: 'Technical Issue', icon: 'alert-circle-outline' },
  { id: 'sizing', label: 'Sizing Tool', icon: 'calculator-variant-outline' },
];

const PRIORITIES = ['Normal', 'High', 'Urgent'];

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
    Alert.alert('Feedback Received', `Thank you for your feedback.`);
  };

  const handleEmergencyCall = () => {
    Alert.alert('Emergency Hotline', 'Connecting to 24/7 Field Service Emergency Dispatch (1800-425-VIND)...');
  };

  const handleContactPress = (type) => {
    Alert.alert(`${type} Support`, `Connecting to VindSol 24/7 ${type} team...`);
  };

  const handleSubmitTicket = () => {
    if (!desc.trim()) {
      Alert.alert('Validation Error', 'Please describe your issue before submitting.');
      return;
    }
    Alert.alert('Support Ticket Submitted', 'Ticket #SUP-1043 created. A technician will contact you shortly.');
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
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>Technical Assistance & Service Portal</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {/* Support Status Card */}
        <View style={[styles.statusCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <View style={styles.statusTopRow}>
            <View style={styles.statusPill}>
              <View style={[styles.pulseDot, { backgroundColor: colors.primary }]} />
              <Text style={[styles.statusPillText, { color: colors.text }]}>Support Systems Online</Text>
            </View>
            <Text style={[styles.statusHoursText, { color: colors.textSecondary }]}>24/7 Response Available</Text>
          </View>

          <View style={styles.statusMetricsRow}>
            <View style={styles.metricItem}>
              <Text style={[styles.metricVal, { color: colors.primary }]}>&lt; 5 Mins</Text>
              <Text style={[styles.metricLab, { color: colors.textSecondary }]}>Avg Response</Text>
            </View>
            <View style={[styles.metricDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.metricItem}>
              <Text style={[styles.metricVal, { color: colors.text }]}>99.4%</Text>
              <Text style={[styles.metricLab, { color: colors.textSecondary }]}>Resolution Rate</Text>
            </View>
          </View>
        </View>

        {/* Contact Methods */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>CONTACT SUPPORT</Text>
        <View style={{ gap: 10, marginBottom: 20 }}>
          {/* Live Chat */}
          <TouchableOpacity
            style={[styles.contactRowCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
            onPress={() => handleContactPress('Live Chat')}
            activeOpacity={0.85}
          >
            <View style={[styles.contactIconBg, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="chat-processing-outline" size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.contactTitle, { color: colors.text }]}>Live Chat Support</Text>
              <Text style={[styles.contactSub, { color: colors.textSecondary }]}>Connect with an engineering technician</Text>
            </View>
            <Feather name="chevron-right" size={18} color={colors.textSecondary} />
          </TouchableOpacity>

          {/* Call Support */}
          <TouchableOpacity
            style={[styles.contactRowCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
            onPress={() => handleContactPress('Hotline Call')}
            activeOpacity={0.85}
          >
            <View style={[styles.contactIconBg, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="phone-outline" size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.contactTitle, { color: colors.text }]}>Telephone Hotline</Text>
              <Text style={[styles.contactSub, { color: colors.textSecondary }]}>Toll-Free: 1800-425-VIND (24/7)</Text>
            </View>
            <Feather name="chevron-right" size={18} color={colors.textSecondary} />
          </TouchableOpacity>

          {/* Email Support */}
          <TouchableOpacity
            style={[styles.contactRowCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
            onPress={() => handleContactPress('Email')}
            activeOpacity={0.85}
          >
            <View style={[styles.contactIconBg, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="email-outline" size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.contactTitle, { color: colors.text }]}>Email Support</Text>
              <Text style={[styles.contactSub, { color: colors.textSecondary }]}>support@vindsol.com</Text>
            </View>
            <Feather name="chevron-right" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Registered Equipment */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>REGISTERED EQUIPMENT</Text>
        <View style={[styles.smartProductCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <View style={styles.smartProductHeader}>
            <View style={[styles.smartIconWrap, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="hvac" size={24} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.smartTitle, { color: colors.text }]}>VindSol Pro 15kW Heat Pump</Text>
              <Text style={[styles.smartSub, { color: colors.textSecondary }]}>Model: ASHP-18KW • Serial: #VD-8834</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('ServiceBookingScreen')}>
              <Text style={[styles.requestServiceLink, { color: colors.primary }]}>Book Service →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.smartBadgesRow}>
            <View style={[styles.smartBadge, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="shield-check-outline" size={13} color={colors.primary} />
              <Text style={[styles.smartBadgeText, { color: colors.primary }]}>Warranty Active (to 2031)</Text>
            </View>
            <View style={[styles.smartBadge, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.06)' : '#F4F7F5' }]}>
              <MaterialCommunityIcons name="clock-check-outline" size={13} color={colors.textSecondary} />
              <Text style={[styles.smartBadgeText, { color: colors.textSecondary }]}>Last Service: 12 Aug 2026</Text>
            </View>
          </View>
        </View>

        {/* Searchable FAQ */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>FREQUENTLY ASKED QUESTIONS</Text>
        <View style={[styles.searchWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <MaterialCommunityIcons name="magnify" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search FAQs..."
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
                    <Text style={[styles.votingTitle, { color: colors.textSecondary }]}>Was this helpful?</Text>
                    <View style={styles.votingBtns}>
                      <TouchableOpacity
                        style={[
                          styles.voteBtn,
                          { borderColor: colors.borderLight },
                          faqVotes[i] === 'yes' && { backgroundColor: colors.primary, borderColor: colors.primary }
                        ]}
                        onPress={() => handleVote(i, 'yes')}
                      >
                        <Text style={[styles.voteText, { color: faqVotes[i] === 'yes' ? '#FFFFFF' : colors.text }]}>Yes</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[
                          styles.voteBtn,
                          { borderColor: colors.borderLight },
                          faqVotes[i] === 'no' && { backgroundColor: colors.primary, borderColor: colors.primary }
                        ]}
                        onPress={() => handleVote(i, 'no')}
                      >
                        <Text style={[styles.voteText, { color: faqVotes[i] === 'no' ? '#FFFFFF' : colors.text }]}>No</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Raise Support Ticket */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>RAISE A SUPPORT TICKET</Text>
        <View style={[styles.ticketCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          {/* Issue Category */}
          <Text style={[styles.fieldLabel, { color: colors.text }]}>Category</Text>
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
                  <MaterialCommunityIcons name={chip.icon} size={14} color={isSel ? '#FFFFFF' : colors.textSecondary} />
                  <Text style={[styles.catChipText, { color: isSel ? '#FFFFFF' : colors.text }]}>{chip.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Priority */}
          <Text style={[styles.fieldLabel, { color: colors.text, marginTop: 14 }]}>Priority</Text>
          <View style={styles.priorityRow}>
            {PRIORITIES.map(p => {
              const isP = priority === p;
              return (
                <TouchableOpacity
                  key={p}
                  style={[
                    styles.priorityChip,
                    {
                      backgroundColor: isP ? colors.primary : (isDarkMode ? '#121C17' : '#F4F7F5'),
                      borderColor: isP ? colors.primary : colors.borderLight,
                    },
                  ]}
                  onPress={() => setPriority(p)}
                >
                  <Text style={[styles.priorityText, { color: isP ? '#FFFFFF' : colors.text }]}>{p}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Description */}
          <Text style={[styles.fieldLabel, { color: colors.text, marginTop: 14 }]}>Description</Text>
          <TextInput
            style={[styles.textArea, { backgroundColor: isDarkMode ? '#121C17' : '#F9FBF9', borderColor: colors.borderLight, color: colors.text }]}
            placeholder="Describe your issue or technical inquiry..."
            placeholderTextColor={colors.textLight}
            multiline
            numberOfLines={4}
            value={desc}
            onChangeText={setDesc}
          />

          {/* Attachment Button */}
          <TouchableOpacity
            style={[styles.attachBtn, { borderColor: colors.borderLight, backgroundColor: isDarkMode ? '#121C17' : '#F9FBF9' }]}
            onPress={() => { setAttachedFile(!attachedFile); Alert.alert('Attachment', attachedFile ? 'Attachment removed' : 'Document attached'); }}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons name={attachedFile ? 'check-circle' : 'paperclip'} size={18} color={colors.primary} />
            <Text style={[styles.attachText, { color: colors.text }]}>
              {attachedFile ? 'Attachment Added (1 file)' : 'Attach Photo or Document'}
            </Text>
          </TouchableOpacity>

          {/* Submit */}
          <TouchableOpacity style={[styles.submitBtn, { backgroundColor: colors.primary }]} onPress={handleSubmitTicket} activeOpacity={0.88}>
            <Text style={styles.submitText}>Submit Ticket</Text>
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
    fontSize: 18,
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
    letterSpacing: 0.8,
    marginBottom: 10,
    marginTop: 8,
  },

  /* Support Status */
  statusCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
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
    gap: 6,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusPillText: {
    fontSize: 13,
    fontWeight: '800',
  },
  statusHoursText: {
    fontSize: 11,
    fontWeight: '600',
  },
  statusMetricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  metricItem: {
    alignItems: 'center',
  },
  metricVal: {
    fontSize: 15,
    fontWeight: '800',
  },
  metricLab: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  metricDivider: {
    width: 1,
    height: 18,
  },

  /* Contact Row Cards */
  contactRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  contactIconBg: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  contactSub: {
    fontSize: 11,
    marginTop: 2,
  },

  /* Registered Equipment Card */
  smartProductCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  smartProductHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  smartIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smartTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  smartSub: {
    fontSize: 11,
    marginTop: 2,
  },
  requestServiceLink: {
    fontSize: 12,
    fontWeight: '800',
  },
  smartBadgesRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  smartBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    gap: 4,
  },
  smartBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },

  /* Search & FAQ */
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    padding: 0,
  },
  faqWrap: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 20,
  },
  faqItem: {
    borderBottomWidth: 1,
  },
  faqQ: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
  },
  faqQText: {
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
    paddingRight: 10,
  },
  faqA: {
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  faqAText: {
    fontSize: 12,
    lineHeight: 18,
  },
  votingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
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
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
  },
  voteText: {
    fontSize: 12,
    fontWeight: '700',
  },

  /* Ticket Form */
  ticketCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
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
    fontSize: 12,
    fontWeight: '700',
  },
  textArea: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    fontSize: 13,
    textAlignVertical: 'top',
    minHeight: 90,
  },
  attachBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 12,
  },
  attachText: {
    fontSize: 12,
    fontWeight: '700',
  },
  submitBtn: {
    alignItems: 'center',
    paddingVertical: 13,
    borderRadius: 14,
    marginTop: 14,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
