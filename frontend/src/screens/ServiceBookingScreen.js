import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useTickets } from '../context/TicketsContext';
import Header from '../components/common/Header';
import Button from '../components/common/Button';
import { PRODUCTS, VDHP_SERIES, MY_SERVICE_REQUESTS } from '../data/mockData';

const SERVICE_TYPES = [
  { id: 'installation', label: 'Installation & Commissioning', icon: 'wrench-clock' },
  { id: 'maintenance', label: 'Preventive Maintenance', icon: 'shield-check' },
  { id: 'repair', label: 'Breakdown / Repair', icon: 'alert-decagram' },
  { id: 'amc', label: 'AMC Service Booking', icon: 'file-certificate' },
];

const TIME_SLOTS = [
  '09:00 AM - 12:00 PM',
  '12:00 PM - 03:00 PM',
  '03:00 PM - 06:00 PM',
];

export default function ServiceBookingScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { colors, isDarkMode } = useTheme();
  const { addTicket } = useTickets();

  const initialCat = route.params?.category || 'maintenance';

  const [serviceType, setServiceType] = useState(initialCat);
  const [selectedProduct, setSelectedProduct] = useState('VCHP-5058 Commercial (58 kW)');
  const [issueDescription, setIssueDescription] = useState('');
  const [customerName, setCustomerName] = useState('John Doe');
  const [contactPhone, setContactPhone] = useState('+91 98765 43210');
  const [siteAddress, setSiteAddress] = useState('Peenya Industrial Area, Bengaluru, KA');
  const [preferredDate, setPreferredDate] = useState('August 18, 2026');
  const [preferredSlot, setPreferredSlot] = useState(TIME_SLOTS[0]);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successModalVisible, setSuccessModalVisible] = useState(false);
  const [generatedTicketId, setGeneratedTicketId] = useState('');

  const allProductOptions = [
    ...PRODUCTS.map((p) => p.name || p.model),
    ...VDHP_SERIES.map((p) => p.productName || p.model),
  ];

  const handleSubmitRequest = () => {
    if (!issueDescription.trim()) {
      Alert.alert('Incomplete Form', 'Please enter a brief description of your service requirement.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const ticketId = `SRV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const sTypeLabel = SERVICE_TYPES.find((s) => s.id === serviceType)?.label || 'Service Request';
      
      const newTicket = {
        id: ticketId,
        title: sTypeLabel,
        serviceType: sTypeLabel,
        systemModel: selectedProduct,
        systemSerial: `VS-${selectedProduct.replace(/\s+/g, '')}-2026-99`,
        scheduledVisit: `${preferredDate} (${preferredSlot})`,
        status: 'Technician Assigned',
        statusTag: 'In Progress',
        address: 'Customer Primary Site Address',
        detail: `Scheduled Visit: ${preferredDate} @ ${preferredSlot}`,
        issueSummary: issueDescription,
      };

      addTicket(newTicket);
      MY_SERVICE_REQUESTS.unshift(newTicket);

      setGeneratedTicketId(ticketId);
      setSubmitting(false);
      setSuccessModalVisible(true);
    }, 1200);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Raise Service Request" subtitle="After-Sales & Technical Assistance" />

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Service Type Selection ───────────────────────────────────────── */}
        <Text style={[styles.label, { color: colors.text }]}>1. Select Service Category</Text>
        <View style={styles.typesGrid}>
          {SERVICE_TYPES.map((type) => {
            const isSelected = serviceType === type.id;
            return (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.typeCard,
                  {
                    backgroundColor: isSelected ? colors.primarySurface : colors.card,
                    borderColor: isSelected ? colors.primary : colors.borderLight,
                  },
                ]}
                onPress={() => setServiceType(type.id)}
              >
                <MaterialCommunityIcons
                  name={type.icon}
                  size={22}
                  color={isSelected ? colors.primary : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.typeCardText,
                    { color: isSelected ? colors.primary : colors.text },
                  ]}
                >
                  {type.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ── Product Selection ────────────────────────────────────────────── */}
        <Text style={[styles.label, { color: colors.text }]}>2. Select Your VindSol Product / Model</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.prodPickerScroll}>
          {allProductOptions.slice(0, 6).map((prodName, idx) => {
            const isSelected = selectedProduct === prodName;
            return (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.prodChip,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.surface,
                    borderColor: isSelected ? colors.primary : colors.borderLight,
                  },
                ]}
                onPress={() => setSelectedProduct(prodName)}
              >
                <Text style={[styles.prodChipText, { color: isSelected ? '#FFFFFF' : colors.text }]}>
                  {prodName}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ── Issue Description & Attachments ─────────────────────────────────── */}
        <Text style={[styles.label, { color: colors.text }]}>3. Issue Description & Details</Text>
        <TextInput
          style={[
            styles.textArea,
            {
              backgroundColor: colors.card,
              borderColor: colors.borderLight,
              color: colors.text,
            },
          ]}
          placeholder="Describe your service requirement, error codes, or symptoms..."
          placeholderTextColor={colors.textLight}
          multiline
          numberOfLines={4}
          value={issueDescription}
          onChangeText={setIssueDescription}
        />

        <TouchableOpacity
          style={[styles.attachBtn, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
          onPress={() => setHasPhoto(!hasPhoto)}
        >
          <MaterialCommunityIcons
            name={hasPhoto ? 'image-check' : 'camera-plus-outline'}
            size={20}
            color={hasPhoto ? colors.primary : colors.textSecondary}
          />
          <Text style={[styles.attachText, { color: hasPhoto ? colors.primary : colors.textSecondary }]}>
            {hasPhoto ? 'Photo Attached (1 File)' : '+ Attach Photo of Equipment Nameplate / Issue'}
          </Text>
        </TouchableOpacity>

        {/* ── Contact & Site Details ────────────────────────────────────────── */}
        <Text style={[styles.label, { color: colors.text }]}>4. Site & Contact Information</Text>

        <View style={styles.inputGroup}>
          <Text style={[styles.fieldSubLabel, { color: colors.textSecondary }]}>Customer Name</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.borderLight, color: colors.text }]}
            value={customerName}
            onChangeText={setCustomerName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.fieldSubLabel, { color: colors.textSecondary }]}>Contact Number</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.borderLight, color: colors.text }]}
            value={contactPhone}
            onChangeText={setContactPhone}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.fieldSubLabel, { color: colors.textSecondary }]}>Installation Site Address</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.borderLight, color: colors.text }]}
            value={siteAddress}
            onChangeText={setSiteAddress}
          />
        </View>

        {/* ── Preferred Date & Time Slot ──────────────────────────────────────── */}
        <Text style={[styles.label, { color: colors.text }]}>5. Preferred Visit Schedule</Text>
        <View style={styles.slotRow}>
          {TIME_SLOTS.map((slot) => {
            const isSelected = preferredSlot === slot;
            return (
              <TouchableOpacity
                key={slot}
                style={[
                  styles.slotChip,
                  {
                    backgroundColor: isSelected ? colors.primarySurface : colors.card,
                    borderColor: isSelected ? colors.primary : colors.borderLight,
                  },
                ]}
                onPress={() => setPreferredSlot(slot)}
              >
                <Text style={[styles.slotChipText, { color: isSelected ? colors.primary : colors.text }]}>
                  {slot}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ── Submit Button ─────────────────────────────────────────────────── */}
        <Button
          title={submitting ? 'Generating Ticket...' : 'Submit Service Ticket'}
          onPress={handleSubmitRequest}
          loading={submitting}
          icon="ticket-confirmation-outline"
          style={styles.submitBtn}
        />
      </ScrollView>

      {/* ── Success Confirmation Modal ─────────────────────────────────────── */}
      <Modal visible={successModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.card }]}>
            <View style={[styles.successIconWrap, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="check-decagram" size={56} color={colors.primary} />
            </View>

            <Text style={[styles.modalTitle, { color: colors.text }]}>Service Ticket Generated!</Text>
            <Text style={[styles.modalSub, { color: colors.textSecondary }]}>
              Your ticket reference number is:
            </Text>
            <View style={[styles.ticketBadge, { backgroundColor: colors.surface }]}>
              <Text style={[styles.ticketBadgeText, { color: colors.primary }]}>{generatedTicketId}</Text>
            </View>

            <Text style={[styles.modalDesc, { color: colors.textSecondary }]}>
              A VindSol service engineer will contact you shortly to confirm your on-site visit.
            </Text>

            <Button
              title="Track Service Progress →"
              onPress={() => {
                setSuccessModalVisible(false);
                navigation.navigate('TicketDetail', { ticketId: generatedTicketId });
              }}
              style={styles.modalBtn}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 16 },
  label: { fontSize: 15, fontWeight: '700', marginTop: 16, marginBottom: 10 },
  typesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  typeCard: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  typeCardText: { fontSize: 12, fontWeight: '600', flex: 1 },
  prodPickerScroll: { marginBottom: 4 },
  prodChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  prodChipText: { fontSize: 12, fontWeight: '600' },
  textArea: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    fontSize: 13,
    textAlignVertical: 'top',
    height: 90,
  },
  attachBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    padding: 12,
    marginTop: 8,
    gap: 8,
  },
  attachText: { fontSize: 12, fontWeight: '600' },
  inputGroup: { marginBottom: 10 },
  fieldSubLabel: { fontSize: 11, fontWeight: '600', marginBottom: 4 },
  input: { borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 10, fontSize: 13 },
  slotRow: { gap: 8, marginBottom: 16 },
  slotChip: { borderRadius: 10, borderWidth: 1, padding: 10, alignItems: 'center' },
  slotChipText: { fontSize: 12, fontWeight: '600' },
  submitBtn: { marginTop: 12 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  successIconWrap: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 6, textAlign: 'center' },
  modalSub: { fontSize: 13, marginBottom: 8 },
  ticketBadge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginBottom: 12 },
  ticketBadgeText: { fontSize: 16, fontWeight: '800', letterSpacing: 1 },
  modalDesc: { fontSize: 12, textAlign: 'center', lineHeight: 18, marginBottom: 20 },
  modalBtn: { width: '100%' },
});
