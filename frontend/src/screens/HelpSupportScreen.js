import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TouchableOpacity, TextInput, LayoutAnimation,
  UIManager, Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQS = [
  { q: 'How do I size a heat pump for my home?', a: 'Use our Heat Pump Selection Calculator under the Calc tab. Enter your water volume, inlet/outlet temperatures, and daily usage hours to get accurate capacity recommendations.' },
  { q: 'What is the warranty on VindSol products?', a: 'All VindSol heat pumps come with a 2-year comprehensive warranty covering parts and labor. Extended warranty up to 5 years is available on request.' },
  { q: 'How do I track my order?', a: 'Navigate to My Orders in your Profile. Each order shows a live delivery tracker with real-time status updates.' },
  { q: 'Can I get a product demonstration?', a: 'Yes! Contact our sales team via Live Chat or Call Support below. We offer on-site demos for commercial installations.' },
  { q: 'What refrigerants do VindSol products use?', a: 'Our domestic and commercial range uses R32 and R410A — both eco-friendly refrigerants with high energy efficiency.' },
];

const ISSUE_TYPES = ['Product Query', 'Order Issue', 'Technical Support', 'Billing', 'Other'];

export default function HelpSupportScreen({ navigation }) {
  const [openFaq, setOpenFaq]     = useState(null);
  const [issueType, setIssueType] = useState('');
  const [desc, setDesc]           = useState('');
  const [showTypes, setShowTypes] = useState(false);

  const toggleFaq = idx => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">

        {/* Contact options */}
        <Text style={styles.sectionLabel}>Get in Touch</Text>
        <View style={styles.contactRow}>
          {[
            { icon: 'chat-processing', label: 'Live Chat', color: '#1565C0', bg: '#E3F2FD' },
            { icon: 'phone',           label: 'Call Us',   color: '#1B5E20', bg: '#E8F5E9' },
            { icon: 'email-outline',   label: 'Email',     color: '#6A1B9A', bg: '#F3E5F5' },
          ].map(c => (
            <TouchableOpacity key={c.label} style={styles.contactCard} activeOpacity={0.8}>
              <View style={[styles.contactIcon, { backgroundColor: c.bg }]}>
                <MaterialCommunityIcons name={c.icon} size={24} color={c.color} />
              </View>
              <Text style={styles.contactLabel}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* FAQ */}
        <Text style={styles.sectionLabel}>Frequently Asked Questions</Text>
        <View style={styles.faqWrap}>
          {FAQS.map((faq, i) => (
            <View key={i} style={styles.faqItem}>
              <TouchableOpacity style={styles.faqQ} onPress={() => toggleFaq(i)} activeOpacity={0.75}>
                <Text style={styles.faqQText}>{faq.q}</Text>
                <MaterialCommunityIcons
                  name={openFaq === i ? 'chevron-up' : 'chevron-down'}
                  size={20} color={COLORS.textSecondary} />
              </TouchableOpacity>
              {openFaq === i && (
                <View style={styles.faqA}>
                  <Text style={styles.faqAText}>{faq.a}</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Raise a ticket */}
        <Text style={styles.sectionLabel}>Raise a Support Ticket</Text>
        <View style={styles.ticketCard}>
          {/* Issue type dropdown */}
          <Text style={styles.fieldLabel}>Issue Category</Text>
          <TouchableOpacity style={styles.dropdown} onPress={() => setShowTypes(!showTypes)}>
            <Text style={[styles.dropdownText, !issueType && styles.placeholder]}>
              {issueType || 'Select issue type…'}
            </Text>
            <MaterialCommunityIcons name={showTypes ? 'chevron-up' : 'chevron-down'} size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>
          {showTypes && (
            <View style={styles.dropdownMenu}>
              {ISSUE_TYPES.map(t => (
                <TouchableOpacity key={t} style={styles.dropdownItem}
                  onPress={() => { setIssueType(t); setShowTypes(false); }}>
                  <Text style={[styles.dropdownItemText, issueType === t && styles.dropdownItemActive]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Description */}
          <Text style={[styles.fieldLabel, { marginTop: 14 }]}>Description</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Describe your issue in detail…"
            placeholderTextColor={COLORS.textLight}
            multiline
            numberOfLines={4}
            value={desc}
            onChangeText={setDesc}
          />

          {/* Attachment */}
          <TouchableOpacity style={styles.attachBtn}>
            <MaterialCommunityIcons name="paperclip" size={18} color={COLORS.primary} />
            <Text style={styles.attachText}>Attach a file (optional)</Text>
          </TouchableOpacity>

          {/* Submit */}
          <TouchableOpacity style={styles.submitBtn} activeOpacity={0.85}>
            <Text style={styles.submitText}>Submit Ticket</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#F7F8FA' },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  back:         { padding: 4 },
  headerTitle:  { fontSize: SIZES.lg, ...FONTS.bold, color: COLORS.text },
  body:         { padding: 16, paddingBottom: 36 },
  sectionLabel: { fontSize: SIZES.sm, ...FONTS.bold, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10, marginTop: 4 },

  contactRow:   { flexDirection: 'row', gap: 10, marginBottom: 20 },
  contactCard:  { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 14, alignItems: 'center', gap: 8, ...SHADOWS.small },
  contactIcon:  { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  contactLabel: { fontSize: SIZES.sm, ...FONTS.semiBold, color: COLORS.text },

  faqWrap:     { backgroundColor: '#fff', borderRadius: 18, marginBottom: 20, overflow: 'hidden', ...SHADOWS.small },
  faqItem:     { borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  faqQ:        { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  faqQText:    { flex: 1, fontSize: SIZES.base, ...FONTS.medium, color: COLORS.text },
  faqA:        { paddingHorizontal: 16, paddingBottom: 14, paddingTop: 0 },
  faqAText:    { fontSize: SIZES.sm, color: COLORS.textSecondary, lineHeight: 20 },

  ticketCard:   { backgroundColor: '#fff', borderRadius: 18, padding: 16, ...SHADOWS.small },
  fieldLabel:   { fontSize: SIZES.sm, ...FONTS.semiBold, color: COLORS.text, marginBottom: 6 },
  dropdown:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: COLORS.borderLight, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12 },
  dropdownText: { fontSize: SIZES.base, color: COLORS.text },
  placeholder:  { color: COLORS.textLight },
  dropdownMenu: { borderWidth: 1, borderColor: COLORS.borderLight, borderRadius: 12, marginTop: 4, overflow: 'hidden' },
  dropdownItem: { paddingHorizontal: 14, paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  dropdownItemText:   { fontSize: SIZES.base, color: COLORS.text },
  dropdownItemActive: { color: COLORS.primary, ...FONTS.semiBold },
  textArea:     { borderWidth: 1, borderColor: COLORS.borderLight, borderRadius: 12, padding: 12, fontSize: SIZES.base, color: COLORS.text, minHeight: 100, textAlignVertical: 'top', marginTop: 0 },
  attachBtn:    { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: COLORS.borderLight, borderStyle: 'dashed' },
  attachText:   { fontSize: SIZES.sm, color: COLORS.primary, ...FONTS.medium },
  submitBtn:    { backgroundColor: COLORS.primary, borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 16 },
  submitText:   { fontSize: SIZES.base, ...FONTS.bold, color: '#fff' },
});
