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
  Modal,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';

const PAYMENT_METHODS = [
  { id: 'upi',     title: 'UPI Payment',         sub: 'Google Pay, PhonePe, Paytm, BHIM', icon: 'qrcode-scan',        color: '#1565C0', bg: '#E3F2FD' },
  { id: 'card',    title: 'Credit / Debit Card',  sub: 'Visa, MasterCard, RuPay',          icon: 'credit-card-outline', color: '#1B5E20', bg: '#E8F5E9' },
  { id: 'netbank', title: 'Net Banking',          sub: 'All major Indian banks',           icon: 'bank-outline',        color: '#6A1B9A', bg: '#F3E5F5' },
  { id: 'emi',     title: 'Industrial EMI',       sub: 'Zero cost EMI financing',          icon: 'finance',             color: '#E65100', bg: '#FFF3E0' },
];

export default function PaymentScreen({ route, navigation }) {
  const { colors } = useTheme();
  const { user, updateUser } = useAuth();

  const product = route.params?.product || { id: 'vchp-1720', name: 'VCHP-1720 Commercial Heat Pump', price: '₹3,35,000' };

  const name  = product.name || product.model;
  const priceStr = product.price || product.priceRange || '₹3,35,000';
  
  // Calculate price numbers
  const numericPrice = parseInt(String(priceStr).replace(/[^0-9]/g, ''), 10) || 335000;
  const gst = Math.round(numericPrice * 0.18);
  const totalPrice = numericPrice + gst;

  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [upiId, setUpiId]                   = useState('');
  const [processing, setProcessing]         = useState(false);

  // Central Installation Address & Phone from User Profile
  const defaultAddress = user?.address || 'Plot 42, Peenya Industrial Area, Bengaluru, KA - 560058';
  const defaultPhone   = user?.phone || '+91 98765 43210';

  const [address, setAddress]               = useState(defaultAddress);
  const [phone, setPhone]                   = useState(defaultPhone);

  // Address Edit Modal State
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [tempAddress, setTempAddress]           = useState(address);
  const [tempPhone, setTempPhone]               = useState(phone);

  const handleOpenEditAddress = () => {
    setTempAddress(address);
    setTempPhone(phone);
    setEditModalVisible(true);
  };

  const handleSaveAddress = async () => {
    if (!tempAddress.trim()) {
      Alert.alert('Validation Error', 'Address cannot be empty.');
      return;
    }
    setAddress(tempAddress.trim());
    setPhone(tempPhone.trim());
    setEditModalVisible(false);

    // Save to user profile & local storage so it's fixed for all product orders
    try {
      await updateUser({
        address: tempAddress.trim(),
        phone: tempPhone.trim(),
      });
    } catch (err) {
      console.warn('[PaymentScreen] Failed to save updated address to profile:', err);
    }
  };

  const handlePayNow = async () => {
    setProcessing(true);

    const newOrder = {
      id: `VND-2026-${Math.floor(100 + Math.random() * 900)}`,
      product: name,
      model: product.model || name,
      category: (product.category || 'COMMERCIAL').toUpperCase(),
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'Confirmed & Processing',
      price: `₹${totalPrice.toLocaleString()}`,
      capacity: product.capacity ? `${product.capacity} ${product.capacityUnit || 'kW'}` : `${product.heatingCapacityKW || 20} kW`,
      paymentMethod: selectedMethod.toUpperCase(),
      address: address,
      phone: phone,
    };

    try {
      await api.createOrder(newOrder);
    } catch (apiErr) {
      console.warn('[PaymentScreen] Online backend order sync warning:', apiErr.message);
    }

    setTimeout(() => {
      setProcessing(false);
      navigation.navigate('SuccessScreen', { order: newOrder });
    }, 1200);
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

        {/* Installation Address */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
          <View style={styles.cardHeaderRow}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Installation Address</Text>
            <TouchableOpacity onPress={handleOpenEditAddress} activeOpacity={0.7}>
              <Text style={[styles.changeLink, { color: colors.primary }]}>Edit</Text>
            </TouchableOpacity>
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
                  <MaterialCommunityIcons name={method.icon} size={24} color={colors.primary} />
                </View>
                <View style={styles.methodMeta}>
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
        </View>

        {/* Dynamic Payment Method Fields */}
        {selectedMethod === 'upi' && (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Enter UPI ID</Text>
            <TextInput
              style={[styles.input, { color: colors.text, borderColor: colors.borderLight, backgroundColor: colors.surface }]}
              placeholder="e.g. mobile@upi or username@paytm"
              placeholderTextColor={colors.textLight}
              value={upiId}
              onChangeText={setUpiId}
              autoCapitalize="none"
            />
          </View>
        )}
      </ScrollView>

      {/* Pay Now Sticky Button */}
      <View style={[styles.footer, { backgroundColor: colors.headerBg, borderTopColor: colors.borderLight }]}>
        <TouchableOpacity
          style={[styles.payBtn, { backgroundColor: colors.primary }, processing && { opacity: 0.7 }]}
          onPress={handlePayNow}
          disabled={processing}
          activeOpacity={0.88}
        >
          {processing ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <MaterialCommunityIcons name="lock-outline" size={20} color="#fff" />
              <Text style={styles.payBtnText}>Pay ₹{totalPrice.toLocaleString()}</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* Edit Address Modal */}
      <Modal
        visible={editModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Edit Installation Address</Text>
              <TouchableOpacity onPress={() => setEditModalVisible(false)}>
                <MaterialCommunityIcons name="close-circle" size={24} color={colors.textLight} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.modalLabel, { color: colors.textSecondary }]}>
              This address will be saved as your fixed default profile address for all product orders.
            </Text>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Site / Office Address</Text>
              <TextInput
                style={[styles.modalInput, { color: colors.text, borderColor: colors.borderLight, backgroundColor: colors.surface }]}
                value={tempAddress}
                onChangeText={setTempAddress}
                placeholder="Enter complete installation site address"
                placeholderTextColor={colors.textLight}
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Contact Mobile Number</Text>
              <TextInput
                style={[styles.modalInputSingle, { color: colors.text, borderColor: colors.borderLight, backgroundColor: colors.surface }]}
                value={tempPhone}
                onChangeText={setTempPhone}
                placeholder="+91 98765 43210"
                placeholderTextColor={colors.textLight}
                keyboardType="phone-pad"
              />
            </View>

            <TouchableOpacity
              style={[styles.saveAddressBtn, { backgroundColor: colors.primary }]}
              onPress={handleSaveAddress}
              activeOpacity={0.88}
            >
              <MaterialCommunityIcons name="check" size={20} color="#FFFFFF" style={{ marginRight: 6 }} />
              <Text style={styles.saveAddressBtnText}>Save Default Address</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing20,
    paddingBottom: SIZES.spacing16,
    borderBottomWidth: 1,
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: SIZES.xl, ...FONTS.bold },
  body: { padding: SIZES.spacing16, gap: SIZES.spacing14, paddingBottom: 100 },
  card: { borderRadius: SIZES.radiusLg, padding: SIZES.spacing16, ...SHADOWS.card },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SIZES.spacing10 },
  cardTitle: { fontSize: SIZES.base, ...FONTS.bold, marginBottom: SIZES.spacing10 },
  changeLink: { fontSize: SIZES.sm, ...FONTS.bold },
  prodRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  prodIconWrap: { width: 48, height: 48, borderRadius: SIZES.radiusMd, alignItems: 'center', justifyContent: 'center' },
  prodInfo: { flex: 1 },
  prodName: { fontSize: SIZES.base, ...FONTS.bold },
  prodSub: { fontSize: SIZES.xs, marginTop: 2 },
  divider: { height: 1, marginVertical: 12 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  priceLabel: { fontSize: SIZES.sm },
  priceVal: { fontSize: SIZES.sm, ...FONTS.semiBold },
  totalLabel: { fontSize: SIZES.base, ...FONTS.bold },
  totalVal: { fontSize: SIZES.xl, ...FONTS.bold },
  addressBox: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, padding: 12, borderRadius: SIZES.radiusMd },
  addressInfo: { flex: 1 },
  addressText: { fontSize: SIZES.sm, lineHeight: 18, ...FONTS.medium },
  phoneText: { fontSize: SIZES.xs, marginTop: 4 },
  methodItem: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: SIZES.radiusMd, borderWidth: 1, marginBottom: 10, gap: 12 },
  methodIconWrap: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  methodMeta: { flex: 1 },
  methodTitle: { fontSize: SIZES.sm, ...FONTS.bold },
  methodSub: { fontSize: SIZES.xs },
  input: { borderWidth: 1, borderRadius: SIZES.radiusMd, paddingHorizontal: 12, paddingVertical: 10, fontSize: SIZES.sm },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24, borderTopWidth: 1 },
  payBtn: { flexDirection: 'row', height: 50, borderRadius: SIZES.radiusFull, alignItems: 'center', justifyContent: 'center', gap: 8, ...SHADOWS.card },
  payBtnText: { color: '#fff', fontSize: SIZES.base, ...FONTS.bold },

  // Modal styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.6)', justifyContent: 'center', padding: 20 },
  modalSheet: { borderRadius: 20, padding: 20, borderWidth: 1, gap: 14, ...SHADOWS.card },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTitle: { fontSize: SIZES.lg, ...FONTS.bold },
  modalLabel: { fontSize: SIZES.xs, lineHeight: 16 },
  inputGroup: { gap: 6 },
  inputLabel: { fontSize: SIZES.xs, ...FONTS.bold },
  modalInput: { borderWidth: 1, borderRadius: 12, padding: 12, fontSize: SIZES.sm, textAlignVertical: 'top' },
  modalInputSingle: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: SIZES.sm },
  saveAddressBtn: { flexDirection: 'row', height: 48, borderRadius: SIZES.radiusFull, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  saveAddressBtnText: { color: '#FFFFFF', fontSize: SIZES.base, ...FONTS.bold },
});
