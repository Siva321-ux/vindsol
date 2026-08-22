import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
  Modal,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useTickets } from '../context/TicketsContext';

const RESCHEDULE_SLOTS = [
  { id: 's1', dateLabel: 'Tomorrow, 23 Aug 2026', timeLabel: '09:00 AM - 11:30 AM (Morning)' },
  { id: 's2', dateLabel: 'Tomorrow, 23 Aug 2026', timeLabel: '02:30 PM - 05:00 PM (Afternoon)' },
  { id: 's3', dateLabel: 'Monday, 24 Aug 2026', timeLabel: '10:30 AM - 01:00 PM (Morning)' },
  { id: 's4', dateLabel: 'Tuesday, 25 Aug 2026', timeLabel: '03:30 PM - 06:00 PM (Evening)' },
];

export default function TicketDetailScreen({ route, navigation }) {
  const { colors, isDarkMode } = useTheme();
  const { getTicketById, updateTicket, cancelTicket } = useTickets();
  const insets = useSafeAreaInsets();

  const ticketParam = route?.params?.ticketId || 'SRV-2345';
  const foundTicket = getTicketById(ticketParam);

  const [rescheduleModalVisible, setRescheduleModalVisible] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(RESCHEDULE_SLOTS[0]);
  const [customScheduledVisit, setCustomScheduledVisit] = useState(
    foundTicket?.scheduledVisit || 'Tomorrow, 22 Aug 2026 @ 10:30 AM'
  );

  const rawId = foundTicket?.id || ticketParam;
  const ticketId = rawId.startsWith('#') ? rawId : `#${rawId}`;

  const ticketData = {
    id: ticketId,
    serviceType: foundTicket?.serviceType || foundTicket?.title || 'Repair & Maintenance Inspection',
    systemModel: foundTicket?.systemModel || 'VindSol Commercial VCHP-17 (17.0 kW)',
    systemSerial: foundTicket?.systemSerial || 'VS-VCHP17-2025-9841',
    address: foundTicket?.address || 'Luxury Villa, Green Valley Enclave, Erode',
    dateCreated: foundTicket?.dateCreated || '20 Aug 2026, 02:45 PM',
    scheduledVisit: customScheduledVisit,
    status: foundTicket?.status || 'Technician Assigned',
    statusTag: foundTicket?.statusTag || 'In Progress',
    technician: foundTicket?.technician || {
      name: 'R. Karthik',
      role: 'Senior HVAC Field Specialist',
      experience: '7+ Years Exp',
      rating: '4.95 ★',
      jobsCompleted: '420+ Services',
      phone: '+91 98421-55210',
    },
    issueSummary: foundTicket?.issueSummary || foundTicket?.detail || 'Service request submitted via VindSol customer portal.',
    warrantyStatus: foundTicket?.warrantyStatus || 'Active 5-Year Full Warranty (Valid till 2030)',
    timeline: [
      { id: 1, title: 'Service Request Received', date: foundTicket?.dateCreated || '20 Aug 2026', completed: true, desc: 'Ticket logged successfully via VindSol Portal.' },
      { id: 2, title: 'Specialist Assigned', date: 'Assigned', completed: true, desc: 'Assigned to Senior Field Engineer R. Karthik.' },
      { id: 3, title: 'On-Site Visit Scheduled', date: customScheduledVisit, active: true, desc: 'Technician equipped with OEM replacement parts.' },
      { id: 4, title: 'Diagnostics & Service Inspection', date: 'Pending', completed: false, desc: 'Compressor cycle & COP efficiency benchmark test.' },
      { id: 5, title: 'Quality Checklist & Ticket Sign-off', date: 'Pending', completed: false, desc: 'Customer sign-off & digital warranty report generation.' },
    ],
  };

  const handleCallTechnician = () => {
    Alert.alert(
      'Calling Specialist',
      `Connecting call to ${ticketData.technician.name} (${ticketData.technician.phone})...`,
      [{ text: 'OK' }]
    );
  };

  const handleMessageTechnician = () => {
    Alert.alert(
      'Direct Support Chat',
      `Opening direct messaging channel with ${ticketData.technician.name}...`,
      [{ text: 'OK' }]
    );
  };

  const handleShareTicket = async () => {
    try {
      await Share.share({
        message: `VindSol Service Ticket ${ticketData.id} - ${ticketData.serviceType}. Scheduled Visit: ${ticketData.scheduledVisit}`,
      });
    } catch (e) {
      console.log(e);
    }
  };

  const handleConfirmReschedule = () => {
    const formattedVisit = `${selectedSlot.dateLabel} @ ${selectedSlot.timeLabel.split(' ')[0]}`;
    setCustomScheduledVisit(formattedVisit);
    updateTicket(rawId, {
      scheduledVisit: formattedVisit,
      detail: `${ticketData.serviceType} · Visit: ${formattedVisit}`,
    });
    setRescheduleModalVisible(false);

    Alert.alert(
      '📅 Visit Rescheduled',
      `Technician visit for ${ticketData.id} has been rescheduled to:\n\n${formattedVisit}`,
      [{ text: 'OK' }]
    );
  };

  const handleCancelTicket = () => {
    Alert.alert(
      'Cancel Service Request',
      `Are you sure you want to cancel service ticket ${ticketData.id}?`,
      [
        { text: 'No, Keep Ticket', style: 'cancel' },
        {
          text: 'Yes, Cancel Request',
          style: 'destructive',
          onPress: () => {
            cancelTicket(rawId);
            Alert.alert('Ticket Cancelled', `Service ticket ${ticketData.id} has been cancelled successfully.`);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* ── Header ── */}
      <View style={[styles.headerBar, { backgroundColor: colors.card, borderBottomColor: colors.borderLight, paddingTop: Math.max(insets.top + 4, 16) }]}>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.background, borderColor: colors.border }]} onPress={() => navigation.goBack()} activeOpacity={0.8}>
          <Feather name="arrow-left" size={20} color={colors.text} />
        </TouchableOpacity>

        <View style={styles.headerTitleWrap}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Service Request Detail</Text>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>{ticketData.id}</Text>
        </View>

        <TouchableOpacity style={[styles.shareBtn, { backgroundColor: colors.background, borderColor: colors.border }]} onPress={handleShareTicket} activeOpacity={0.8}>
          <Feather name="share-2" size={18} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* ── Ticket Hero Summary Card ── */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.typeIconBox, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="wrench-clock-outline" size={22} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.ticketIdText, { color: colors.text }]}>{ticketData.id}</Text>
                <Text style={[styles.serviceTypeText, { color: colors.textSecondary }]} numberOfLines={1} ellipsizeMode="tail">
                  {ticketData.serviceType}
                </Text>
              </View>
            </View>

            <View style={[styles.statusBadge, { backgroundColor: isDarkMode ? 'rgba(0, 208, 132, 0.18)' : 'rgba(0, 168, 107, 0.12)' }]}>
              <View style={styles.pulseDot} />
              <Text style={[styles.statusBadgeText, { color: isDarkMode ? '#00D084' : '#0E7A53' }]}>
                {ticketData.status}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Key Info Grid */}
          <View style={styles.infoGrid}>
            <View style={styles.infoCol}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Heat Pump System</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{ticketData.systemModel}</Text>
            </View>

            <View style={styles.infoCol}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Scheduled Visit</Text>
              <Text style={[styles.infoValueHighlight, { color: colors.primary }]}>{ticketData.scheduledVisit}</Text>
            </View>

            <View style={styles.infoColFull}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Service Location</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{ticketData.address}</Text>
            </View>
          </View>
        </View>

        {/* ── Assigned Specialist Card ── */}
        <View style={styles.sectionMargin}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Assigned Field Engineer</Text>

          <View style={[styles.techCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.techTopRow}>
              <View style={[styles.techAvatarWrap, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="account-hard-hat" size={28} color={colors.primary} />
              </View>

              <View style={{ flex: 1 }}>
                <View style={styles.techNameRow}>
                  <Text style={[styles.techName, { color: colors.text }]}>{ticketData.technician.name}</Text>
                  <View style={styles.ratingBadge}>
                    <MaterialCommunityIcons name="star" size={12} color="#EAB308" />
                    <Text style={styles.ratingText}>{ticketData.technician.rating}</Text>
                  </View>
                </View>
                <Text style={[styles.techRole, { color: colors.textSecondary }]}>{ticketData.technician.role}</Text>
                <Text style={[styles.techMeta, { color: colors.textSecondary }]}>
                  {ticketData.technician.experience} · {ticketData.technician.jobsCompleted}
                </Text>
              </View>
            </View>

            {/* Direct Contact Buttons */}
            <View style={styles.techActionRow}>
              <TouchableOpacity
                style={[styles.techBtn, { backgroundColor: colors.primary }]}
                onPress={handleCallTechnician}
                activeOpacity={0.88}
              >
                <MaterialCommunityIcons name="phone-outline" size={18} color="#FFFFFF" />
                <Text style={styles.techBtnText}>Call Specialist</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.techBtnOutline, { backgroundColor: colors.primarySurface, borderColor: colors.primary }]}
                onPress={handleMessageTechnician}
                activeOpacity={0.88}
              >
                <MaterialCommunityIcons name="message-text-outline" size={18} color={colors.primary} />
                <Text style={[styles.techBtnOutlineText, { color: colors.primary }]}>Message</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ── Live Service Timeline ── */}
        <View style={styles.sectionMargin}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Service Progress Timeline</Text>

          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {ticketData.timeline.map((step, idx) => {
              const isLast = idx === ticketData.timeline.length - 1;
              return (
                <View key={step.id} style={styles.timelineRow}>
                  <View style={styles.timelineCol}>
                    <View
                      style={[
                        styles.timelineDot,
                        step.completed
                          ? { backgroundColor: '#00A86B' }
                          : step.active
                          ? { backgroundColor: colors.primary, borderWidth: 3, borderColor: 'rgba(0, 208, 132, 0.3)' }
                          : { backgroundColor: colors.border },
                      ]}
                    >
                      {step.completed && <MaterialCommunityIcons name="check" size={11} color="#FFF" />}
                    </View>
                    {!isLast && (
                      <View
                        style={[
                          styles.timelineLine,
                          { backgroundColor: step.completed ? '#00A86B' : colors.border },
                        ]}
                      />
                    )}
                  </View>

                  <View style={styles.timelineBody}>
                    <View style={styles.timelineHeaderRow}>
                      <Text style={[styles.timelineTitle, { color: colors.text, fontWeight: step.active || step.completed ? '700' : '500' }]}>
                        {step.title}
                      </Text>
                      <Text style={[styles.timelineDate, { color: step.active ? colors.primary : colors.textSecondary }]}>
                        {step.date}
                      </Text>
                    </View>
                    <Text style={[styles.timelineDesc, { color: colors.textSecondary }]}>{step.desc}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* ── Problem Notes & System Specs Card ── */}
        <View style={styles.sectionMargin}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Issue Notes & System Specs</Text>

          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.specLabel, { color: colors.textSecondary }]}>REPORTED SYMPTOMS</Text>
            <Text style={[styles.specDesc, { color: colors.text }]}>{ticketData.issueSummary}</Text>

            <View style={styles.divider} />

            <View style={styles.specRow}>
              <MaterialCommunityIcons name="shield-check-outline" size={18} color="#00A86B" />
              <Text style={[styles.specValueText, { color: '#00A86B' }]}>{ticketData.warrantyStatus}</Text>
            </View>

            <View style={styles.specRow}>
              <MaterialCommunityIcons name="barcode-scan" size={18} color={colors.textSecondary} />
              <Text style={[styles.specValueText, { color: colors.textSecondary }]}>Serial: {ticketData.systemSerial}</Text>
            </View>
          </View>
        </View>

        {/* ── Action Buttons Footer ── */}
        <View style={styles.sectionMargin}>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1.5 }]}
            onPress={() => setRescheduleModalVisible(true)}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons name="calendar-clock" size={20} color={colors.primary} />
            <Text style={[styles.actionBtnText, { color: colors.text }]}>Reschedule Visit Time</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.cancelBtn, { backgroundColor: isDarkMode ? 'rgba(239, 68, 68, 0.1)' : '#FEF2F2', borderColor: 'rgba(239, 68, 68, 0.3)', borderWidth: 1.5 }]}
            onPress={handleCancelTicket}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons name="cancel" size={18} color="#EF4444" />
            <Text style={styles.cancelBtnText}>Cancel Service Request</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>

      {/* ── Reschedule Visit Interactive Modal ── */}
      <Modal
        visible={rescheduleModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setRescheduleModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, { backgroundColor: colors.card }]}>
            <View style={[styles.modalHeader, { borderBottomColor: colors.borderLight }]}>
              <View style={styles.modalHeaderTitleWrap}>
                <MaterialCommunityIcons name="calendar-clock" size={24} color={colors.primary} />
                <View>
                  <Text style={[styles.modalTitle, { color: colors.text }]}>Reschedule Visit</Text>
                  <Text style={[styles.modalSub, { color: colors.textSecondary }]}>Select a new preferred technician visit slot</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => setRescheduleModalVisible(false)} style={styles.closeBtn}>
                <MaterialCommunityIcons name="close" size={20} color={colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <Text style={[styles.slotSelectHeader, { color: colors.textSecondary }]}>AVAILABLE TIME SLOTS</Text>
              {RESCHEDULE_SLOTS.map((slot) => {
                const isSelected = selectedSlot.id === slot.id;
                return (
                  <TouchableOpacity
                    key={slot.id}
                    style={[
                      styles.slotCard,
                      { backgroundColor: isDarkMode ? '#111D17' : '#F9FAF9', borderColor: colors.borderLight },
                      isSelected && { borderColor: colors.primary, backgroundColor: colors.primarySurface },
                    ]}
                    onPress={() => setSelectedSlot(slot)}
                    activeOpacity={0.85}
                  >
                    <View style={styles.slotRadioCircle}>
                      {isSelected && <View style={[styles.slotRadioInner, { backgroundColor: colors.primary }]} />}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.slotDateText, { color: colors.text }]}>{slot.dateLabel}</Text>
                      <Text style={[styles.slotTimeText, { color: colors.textSecondary }]}>{slot.timeLabel}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View style={[styles.modalFooter, { borderTopColor: colors.borderLight }]}>
              <TouchableOpacity
                style={[styles.confirmBtn, { backgroundColor: colors.primary }]}
                onPress={handleConfirmReschedule}
                activeOpacity={0.88}
              >
                <MaterialCommunityIcons name="check" size={18} color="#FFFFFF" />
                <Text style={styles.confirmBtnText}>Confirm New Visit Slot</Text>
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
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleWrap: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  headerSub: {
    fontSize: 11,
    marginTop: 1,
  },
  shareBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionMargin: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 10,
    letterSpacing: 0.2,
  },

  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    marginRight: 8,
  },
  typeIconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ticketIdText: {
    fontSize: 15,
    fontWeight: '800',
  },
  serviceTypeText: {
    fontSize: 12,
    marginTop: 1,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#00A86B',
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '800',
  },

  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.06)',
    marginVertical: 14,
  },

  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  infoCol: {
    flex: 1,
    minWidth: '45%',
  },
  infoColFull: {
    width: '100%',
  },
  infoLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 3,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '700',
  },
  infoValueHighlight: {
    fontSize: 13,
    fontWeight: '800',
  },

  techCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  techTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  techAvatarWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  techNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  techName: {
    fontSize: 15,
    fontWeight: '800',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(234, 179, 8, 0.12)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#D97706',
  },
  techRole: {
    fontSize: 12,
    marginTop: 1,
  },
  techMeta: {
    fontSize: 11,
    marginTop: 2,
  },
  techActionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  techBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  techBtnText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  techBtnOutline: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
  },
  techBtnOutlineText: {
    fontSize: 12.5,
    fontWeight: '800',
  },

  timelineRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 12,
  },
  timelineCol: {
    alignItems: 'center',
    width: 20,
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
    marginTop: 4,
  },
  timelineBody: {
    flex: 1,
  },
  timelineHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timelineTitle: {
    fontSize: 13,
  },
  timelineDate: {
    fontSize: 11,
    fontWeight: '600',
  },
  timelineDesc: {
    fontSize: 11.5,
    lineHeight: 16,
    marginTop: 2,
  },

  specLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  specDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
  specRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  specValueText: {
    fontSize: 12,
    fontWeight: '700',
  },

  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 16,
    gap: 8,
    marginBottom: 10,
  },
  actionBtnText: {
    fontSize: 14,
    fontWeight: '800',
  },
  cancelBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 16,
    gap: 8,
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#EF4444',
  },

  /* Modal Styles */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '75%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  modalHeaderTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  modalSub: {
    fontSize: 11.5,
    marginTop: 1,
  },
  closeBtn: {
    padding: 4,
  },
  modalBody: {
    paddingVertical: 16,
  },
  slotSelectHeader: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  slotCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
    marginBottom: 10,
  },
  slotRadioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#00A86B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  slotDateText: {
    fontSize: 13.5,
    fontWeight: '800',
  },
  slotTimeText: {
    fontSize: 12,
    marginTop: 2,
  },
  modalFooter: {
    paddingTop: 12,
    borderTopWidth: 1,
  },
  confirmBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 16,
    gap: 8,
  },
  confirmBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
