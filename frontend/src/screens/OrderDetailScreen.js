import React from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  ScrollView, TouchableOpacity, Image, Alert, Linking,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { STATUS_CONFIG } from './MyOrdersScreen';
import { exportOrderInvoicePDF } from '../services/pdfGenerator';
import { useOrders } from '../context/OrdersContext';

const STEPS = ['Order Placed', 'Confirmed', 'Dispatched', 'In Transit', 'Delivered'];
const STEP_INDEX = { Processing: 1, Shipped: 3, Delivered: 4, Cancelled: 0 };

const SPECS = [
  { label: 'Capacity',     icon: 'lightning-bolt',   value: '—' },
  { label: 'COP',          icon: 'leaf',              value: '4.2' },
  { label: 'Refrigerant',  icon: 'snowflake',         value: 'R410A' },
  { label: 'Power Supply', icon: 'power-plug',        value: '3-Phase' },
  { label: 'Noise Level',  icon: 'volume-high',       value: '48 dB' },
  { label: 'Warranty',     icon: 'shield-check',      value: '2 Years' },
];

export default function OrderDetailScreen({ route, navigation }) {
  const { getOrderById } = useOrders();
  const targetId = route?.params?.orderId || route?.params?.order?.id;
  const contextOrder = getOrderById(targetId);

  const order = contextOrder || route?.params?.order || {
    id: 'VND-2026-001',
    product: 'VindSol Pro 15kW',
    date: '28 Jul 2026',
    status: 'Delivered',
    price: '₹1,24,500',
    capacity: '15 kW',
    category: 'Completed',
    model: 'VS-PRO-15',
  };
  const sc       = STATUS_CONFIG[order.status] || STATUS_CONFIG.Processing;
  const stepIdx  = STEP_INDEX[order.status] ?? 1;
  const isCancelled = order.status === 'Cancelled';

  const handleDownloadInvoice = () => {
    exportOrderInvoicePDF(order);
  };

  const handleContactSupport = () => {
    Linking.openURL('tel:18001234567').catch(() =>
      Alert.alert('VindSol Order Support', 'Call toll-free: 1800-123-4567 or email support@vindsol.com')
    );
  };

  const handleReorder = () => {
    Alert.alert(
      'Reorder Product',
      `Would you like to place a new order for ${order.product || order.model}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Proceed to Buy',
          onPress: () => navigation.navigate('Payment', { product: order }),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Detail</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Product hero */}
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            {order.image ? (
              <Image source={order.image} style={{ width: 52, height: 52, borderRadius: 10 }} resizeMode="contain" />
            ) : (
              <MaterialCommunityIcons name="air-conditioner" size={52} color={COLORS.primary} />
            )}
          </View>
          <View style={styles.heroInfo}>
            <Text style={styles.heroProduct}>{order.product}</Text>
            <Text style={styles.heroModel}>{order.model}</Text>
            <View style={[styles.badge, { backgroundColor: sc.bg }]}>
              <MaterialCommunityIcons name={sc.icon} size={13} color={sc.color} />
              <Text style={[styles.badgeText, { color: sc.color }]}>{order.status}</Text>
            </View>
          </View>
        </View>

        {/* Meta row */}
        <View style={styles.metaRow}>
          {[
            { icon: 'pound', label: 'Order ID', val: order.id },
            { icon: 'calendar', label: 'Date', val: order.date },
            { icon: 'currency-inr', label: 'Amount', val: order.price },
          ].map(m => (
            <View key={m.label} style={styles.metaItem}>
              <MaterialCommunityIcons name={m.icon} size={18} color={COLORS.primary} />
              <Text style={styles.metaLabel}>{m.label}</Text>
              <Text style={styles.metaVal}>{m.val}</Text>
            </View>
          ))}
        </View>

        {/* Delivery tracker */}
        {!isCancelled && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Delivery Progress</Text>
            {STEPS.map((step, i) => {
              const done    = i <= stepIdx;
              const current = i === stepIdx;
              return (
                <View key={step} style={styles.stepRow}>
                  <View style={styles.stepLeft}>
                    <View style={[styles.stepDot,
                      done && styles.stepDotDone,
                      current && styles.stepDotCurrent,
                    ]}>
                      {done && !current && (
                        <MaterialCommunityIcons name="check" size={12} color="#fff" />
                      )}
                      {current && <View style={styles.stepDotInner} />}
                    </View>
                    {i < STEPS.length - 1 && (
                      <View style={[styles.stepLine, done && i < stepIdx && styles.stepLineDone]} />
                    )}
                  </View>
                  <View style={styles.stepRight}>
                    <Text style={[styles.stepLabel, current && styles.stepLabelCurrent]}>{step}</Text>
                    {current && <Text style={styles.stepSub}>In progress…</Text>}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* Specs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Technical Specs</Text>
          <View style={styles.specsGrid}>
            {SPECS.map(s => (
              <View key={s.label} style={styles.specItem}>
                <MaterialCommunityIcons name={s.icon} size={20} color={COLORS.primary} />
                <Text style={styles.specLabel}>{s.label}</Text>
                <Text style={styles.specVal}>{s.label === 'Capacity' ? order.capacity : s.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.invoiceBtn} onPress={handleDownloadInvoice} activeOpacity={0.8}>
            <MaterialCommunityIcons name="file-pdf-box" size={20} color={COLORS.primary} />
            <Text style={styles.invoiceBtnText}>Download Invoice</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.supportBtn} onPress={handleContactSupport} activeOpacity={0.8}>
            <MaterialCommunityIcons name="headset" size={20} color={COLORS.textSecondary} />
            <Text style={styles.supportBtnText}>Contact Support</Text>
          </TouchableOpacity>
        </View>

        {/* Reorder */}
        <TouchableOpacity style={styles.reorderBtn} onPress={handleReorder} activeOpacity={0.85}>
          <MaterialCommunityIcons name="refresh" size={20} color="#fff" />
          <Text style={styles.reorderText}>Reorder This Product</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#F7F8FA' },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  back:        { padding: 4 },
  headerTitle: { fontSize: SIZES.lg, ...FONTS.bold, color: COLORS.text },
  body:        { padding: 16, paddingBottom: 36 },

  hero:        { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 12, ...SHADOWS.card, gap: 14 },
  heroIcon:    { width: 80, height: 80, borderRadius: 16, backgroundColor: COLORS.primarySurface, alignItems: 'center', justifyContent: 'center' },
  heroInfo:    { flex: 1, gap: 4 },
  heroProduct: { fontSize: SIZES.base, ...FONTS.bold, color: COLORS.text },
  heroModel:   { fontSize: SIZES.sm, color: COLORS.textSecondary },
  badge:       { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, gap: 5, marginTop: 4 },
  badgeText:   { fontSize: 11, ...FONTS.semiBold },

  metaRow:     { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12, ...SHADOWS.small },
  metaItem:    { flex: 1, alignItems: 'center', gap: 3 },
  metaLabel:   { fontSize: 10, color: COLORS.textSecondary },
  metaVal:     { fontSize: SIZES.xs, ...FONTS.bold, color: COLORS.text, textAlign: 'center' },

  section:      { backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 12, ...SHADOWS.small },
  sectionTitle: { fontSize: SIZES.base, ...FONTS.bold, color: COLORS.text, marginBottom: 16 },

  stepRow:   { flexDirection: 'row', minHeight: 52 },
  stepLeft:  { alignItems: 'center', width: 28, marginRight: 14 },
  stepDot:   { width: 22, height: 22, borderRadius: 11, backgroundColor: COLORS.borderLight, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: COLORS.borderLight },
  stepDotDone:    { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  stepDotCurrent: { backgroundColor: '#fff', borderColor: COLORS.primary },
  stepDotInner:   { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary },
  stepLine:  { flex: 1, width: 2, backgroundColor: COLORS.borderLight, marginVertical: 2 },
  stepLineDone: { backgroundColor: COLORS.primary },
  stepRight:      { flex: 1, paddingTop: 2 },
  stepLabel:      { fontSize: SIZES.sm, ...FONTS.medium, color: COLORS.textSecondary },
  stepLabelCurrent: { color: COLORS.primary, ...FONTS.bold },
  stepSub:        { fontSize: SIZES.xs, color: COLORS.textLight, marginTop: 2 },

  specsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  specItem:  { width: '30%', backgroundColor: '#F7F8FA', borderRadius: 12, padding: 12, alignItems: 'center', gap: 4, flexGrow: 1 },
  specLabel: { fontSize: 10, color: COLORS.textSecondary, textAlign: 'center' },
  specVal:   { fontSize: SIZES.sm, ...FONTS.bold, color: COLORS.text },

  actions:       { flexDirection: 'row', gap: 10, marginBottom: 12 },
  invoiceBtn:    { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, backgroundColor: COLORS.primarySurface, gap: 6 },
  invoiceBtnText:{ fontSize: SIZES.sm, ...FONTS.semiBold, color: COLORS.primary },
  supportBtn:    { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, backgroundColor: '#F0F0F0', gap: 6 },
  supportBtnText:{ fontSize: SIZES.sm, ...FONTS.semiBold, color: COLORS.textSecondary },

  reorderBtn:  { backgroundColor: COLORS.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: 16, gap: 8 },
  reorderText: { fontSize: SIZES.base, ...FONTS.bold, color: '#fff' },
});
