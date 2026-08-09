import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { PRODUCTS } from '../data/mockData';

import { useTheme } from '../context/ThemeContext';

const PAYMENT_METHODS = [
  { id: 'upi',     title: 'UPI Payment',         sub: 'Google Pay, PhonePe, Paytm, BHIM', icon: 'qrcode-scan',        color: '#1565C0', bg: '#E3F2FD' },
  { id: 'card',    title: 'Credit / Debit Card',  sub: 'Visa, MasterCard, RuPay',          icon: 'credit-card-outline', color: '#1B5E20', bg: '#E8F5E9' },
  { id: 'netbank', title: 'Net Banking',          sub: 'All major Indian banks',           icon: 'bank-outline',        color: '#6A1B9A', bg: '#F3E5F5' },
  { id: 'emi',     title: 'Industrial EMI',       sub: 'Zero cost EMI financing',          icon: 'finance',             color: '#E65100', bg: '#FFF3E0' },
];

export default function PaymentScreen({ route, navigation }) {
  const { colors } = useTheme();
  const product = route.params?.product || PRODUCTS[0];

  const name  = product.name || product.model;
  const priceStr = product.price || product.priceRange || '₹4,50,000';
  
  // Calculate price numbers
  const numericPrice = parseInt(priceStr.replace(/[^0-9]/g, ''), 10) || 450000;
  const gst = Math.round(numericPrice * 0.18);
  const totalPrice = numericPrice + gst;

  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [upiId, setUpiId]                   = useState('');
  const [address, setAddress]               = useState('Plot 42, Peenya Industrial Area, Bengaluru, KA - 560058');
  const [phone, setPhone]                   = useState('+91 98765 43210');
  const [processing, setProcessing]         = useState(false);

  const handlePayNow = () => {
    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      const newOrder = {
        id: `VND-2026-${Math.floor(100 + Math.random() * 900)}`,
        product: name,
        model: product.model || name,
        date: 'Today',
        status: 'Processing',
        price: `₹${totalPrice.toLocaleString()}`,
        capacity: product.capacity ? `${product.capacity} ${product.capacityUnit || 'kW'}` : `${product.heatingCapacityKW || 20} kW`,
      };

      Alert.alert(
        '🎉 Payment Successful!',
        `Order #${newOrder.id} has been placed successfully.\nTotal Paid: ₹${totalPrice.toLocaleString()}`,
        [
          {
            text: 'Track Order',
            onPress: () => navigation.navigate('OrderDetail', { order: newOrder }),
          },
        ]
      );
    }, 1800);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Order & Payment</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Order Summary */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Order Summary</Text>
          <View style={styles.prodRow}>
            <View style={[styles.prodIconWrap, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="air-conditioner" size={32} color={colors.primary} />
            </View>
            <View style={styles.prodInfo}>
              <Text style={[styles.prodName, { color: colors.text }]}>{name}</Text>
              <Text style={[styles.prodSub, { color: colors.textSecondary }]}>Category: {(product.category || 'Commercial').toUpperCase()}</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Base Unit Price</Text>
            <Text style={[styles.priceVal, { color: colors.text }]}>₹{numericPrice.toLocaleString()}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>GST (18%)</Text>
            <Text style={[styles.priceVal, { color: colors.text }]}>₹{gst.toLocaleString()}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Delivery & Installation</Text>
            <Text style={[styles.priceVal, { color: colors.primary }]}>FREE</Text>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

          <View style={styles.priceRow}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Total Payable</Text>
            <Text style={[styles.totalVal, { color: colors.primary }]}>₹{totalPrice.toLocaleString()}</Text>
          </View>
        </View>

        {/* Delivery Address */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
          <View style={styles.cardHeaderRow}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Installation Address</Text>
            <TouchableOpacity><Text style={[styles.changeLink, { color: colors.primary }]}>Edit</Text></TouchableOpacity>
          </View>
          <View style={[styles.addressBox, { backgroundColor: colors.surface }]}>
            <MaterialCommunityIcons name="map-marker" size={20} color={colors.primary} />
            <View style={styles.addressInfo}>
              <Text style={[styles.addressText, { color: colors.text }]}>{address}</Text>
              <Text style={[styles.phoneText, { color: colors.textSecondary }]}>Mobile: {phone}</Text>
            </View>
          </View>
        </View>

        {/* Payment Method Selection */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Select Payment Method</Text>
          {PAYMENT_METHODS.map(method => {
            const isSelected = selectedMethod === method.id;
            return (
              <TouchableOpacity
                key={method.id}
                style={[styles.methodItem, { borderColor: colors.borderLight }, isSelected && { borderColor: colors.primary, backgroundColor: colors.primarySurface }]}
                onPress={() => setSelectedMethod(method.id)}
                activeOpacity={0.8}
              >
                <View style={[styles.methodIconWrap, { backgroundColor: colors.surface }]}>
                  <MaterialCommunityIcons name={method.icon} size={22} color={colors.primary} />
                </View>
                <View style={styles.methodInfo}>
                  <Text style={[styles.methodTitle, { color: colors.text }]}>{method.title}</Text>
                  <Text style={[styles.methodSub, { color: colors.textSecondary }]}>{method.sub}</Text>
                </View>
                <MaterialCommunityIcons
                  name={isSelected ? 'radiobox-marked' : 'radiobox-blank'}
                  size={22}
                  color={isSelected ? colors.primary : colors.textLight}
                />
              </TouchableOpacity>
            );
          })}

          {selectedMethod === 'upi' && (
            <View style={styles.upiInputWrap}>
              <TextInput
                style={styles.upiInput}
                placeholder="Enter UPI ID (e.g. 9876543210@paytm)"
                placeholderTextColor={COLORS.textLight}
                value={upiId}
                onChangeText={setUpiId}
              />
            </View>
          )}
        </View>
      </ScrollView>

      {/* Pay Now Button */}
      <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.borderLight }]}>
        <TouchableOpacity
          style={styles.payBtn}
          onPress={handlePayNow}
          disabled={processing}
          activeOpacity={0.88}
        >
          {processing ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <MaterialCommunityIcons name="lock-check" size={20} color="#fff" />
              <Text style={styles.payBtnText}>Pay ₹{totalPrice.toLocaleString()}</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F9F7' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: SIZES.lg, ...FONTS.bold, color: COLORS.text },

  body: { padding: 16, paddingBottom: 100 },

  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    ...SHADOWS.small,
  },
  cardTitle: { fontSize: SIZES.base, ...FONTS.bold, color: COLORS.text, marginBottom: 12 },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  changeLink: { fontSize: SIZES.sm, color: COLORS.primary, ...FONTS.bold },

  prodRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  prodIconWrap: { width: 48, height: 48, borderRadius: 12, backgroundColor: COLORS.primarySurface, alignItems: 'center', justifyContent: 'center' },
  prodInfo: { flex: 1 },
  prodName: { fontSize: SIZES.base, ...FONTS.bold, color: COLORS.text },
  prodSub: { fontSize: SIZES.xs, color: COLORS.textSecondary },

  divider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 12 },

  priceRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  priceLabel: { fontSize: SIZES.sm, color: COLORS.textSecondary },
  priceVal: { fontSize: SIZES.sm, ...FONTS.semiBold, color: COLORS.text },
  totalLabel: { fontSize: SIZES.base, ...FONTS.bold, color: COLORS.text },
  totalVal: { fontSize: 18, ...FONTS.bold, color: COLORS.primary },

  addressBox: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginTop: 6, backgroundColor: '#F7F9F7', padding: 12, borderRadius: 12 },
  addressInfo: { flex: 1 },
  addressText: { fontSize: SIZES.sm, color: COLORS.text, lineHeight: 18 },
  phoneText: { fontSize: SIZES.xs, color: COLORS.textSecondary, marginTop: 4 },

  methodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EEF4EF',
    marginBottom: 10,
    gap: 12,
  },
  methodItemActive: { borderColor: COLORS.primary, backgroundColor: '#F0F7F2' },
  methodIconWrap: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  methodInfo: { flex: 1 },
  methodTitle: { fontSize: SIZES.sm, ...FONTS.bold, color: COLORS.text },
  methodSub: { fontSize: SIZES.xs, color: COLORS.textSecondary },

  upiInputWrap: { marginTop: 4 },
  upiInput: { borderWidth: 1, borderColor: COLORS.borderLight, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, fontSize: SIZES.sm, color: COLORS.text },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    ...SHADOWS.large,
  },
  payBtn: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 16,
    gap: 8,
  },
  payBtnText: { fontSize: SIZES.base, ...FONTS.bold, color: '#fff' },
});
