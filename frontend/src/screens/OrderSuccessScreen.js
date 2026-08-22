import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { exportOrderInvoicePDF } from '../services/pdfGenerator';

export default function OrderSuccessScreen({ route, navigation }) {
  const { colors, isDarkMode } = useTheme();
  const order = route.params?.order || {
    id: 'VND-2026-982',
    product: 'VindSol Commercial VCHP-17',
    price: '₹4,50,000',
    date: 'Today',
    status: 'Processing',
    address: 'Plot 42, Peenya Industrial Area, Bengaluru, KA - 560058',
  };

  const handleTrackOrder = () => {
    try {
      navigation.navigate('OrderDetail', { orderId: order.id });
    } catch (e) {
      navigation.navigate('ProfileTab', {
        screen: 'OrderDetail',
        params: { orderId: order.id },
      });
    }
  };

  const handleDownloadInvoice = () => {
    exportOrderInvoicePDF(order);
  };

  const handleViewAllOrders = () => {
    try {
      navigation.navigate('MyOrders');
    } catch (e) {
      navigation.navigate('ProfileTab', { screen: 'MyOrders' });
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header with Back Button */}
      <View style={[styles.topHeader, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity
          onPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else {
              navigation.navigate('ProductsTab');
            }
          }}
          style={styles.backBtn}
          activeOpacity={0.7}
        >
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.topHeaderTitle, { color: colors.text }]}>Order Confirmation</Text>
        <View style={{ width: 34 }} />
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Success Icon Header */}
        <View style={styles.successHeader}>
          <View style={[styles.iconRing, { backgroundColor: isDarkMode ? 'rgba(0, 208, 132, 0.15)' : '#E6F4F0' }]}>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons name="check" size={48} color="#FFFFFF" />
            </View>
          </View>
          <Text style={[styles.title, { color: colors.text }]}>Order Placed Successfully!</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Thank you for choosing VindSol Green Energy. Your heat pump installation order has been confirmed.
          </Text>
        </View>

        {/* Order Details Card */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
          <View style={styles.orderIdRow}>
            <View>
              <Text style={[styles.orderIdLabel, { color: colors.textSecondary }]}>OFFICIAL ORDER ID</Text>
              <Text style={[styles.orderIdValue, { color: isDarkMode ? '#00D084' : '#085F45' }]}>#{order.id}</Text>
            </View>
            <View style={styles.statusBadge}>
              <MaterialCommunityIcons name="clock-outline" size={14} color="#E65100" />
              <Text style={styles.statusBadgeText}>Processing</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

          {/* Purchased Item Info */}
          <View style={styles.productRow}>
            <View style={[styles.imageWrap, { backgroundColor: colors.primarySurface }]}>
              {order.image ? (
                <Image source={order.image} style={styles.prodImg} resizeMode="contain" />
              ) : (
                <MaterialCommunityIcons name="air-conditioner" size={32} color={colors.primary} />
              )}
            </View>
            <View style={styles.prodDetails}>
              <Text style={[styles.prodName, { color: colors.text }]}>{order.product}</Text>
              <Text style={[styles.prodMeta, { color: colors.textSecondary }]}>{order.model || order.capacity || 'Inverter Heat Pump'}</Text>
              <Text style={[styles.prodPrice, { color: isDarkMode ? '#00D084' : '#085F45' }]}>{order.price}</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

          {/* Delivery Address */}
          <View style={styles.addressRow}>
            <MaterialCommunityIcons name="map-marker-check" size={20} color={colors.primary} style={{ marginTop: 2 }} />
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={[styles.addressTitle, { color: colors.text }]}>Installation Address</Text>
              <Text style={[styles.addressText, { color: colors.textSecondary }]}>{order.address}</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.primaryBtn, { backgroundColor: colors.primary }]}
            onPress={handleTrackOrder}
            activeOpacity={0.88}
          >
            <MaterialCommunityIcons name="crosshairs-gps" size={20} color="#FFFFFF" />
            <Text style={styles.primaryBtnText}>Track Order Details →</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.secondaryBtn, { backgroundColor: colors.primarySurface, borderColor: colors.primary, borderWidth: 1 }]}
            onPress={handleDownloadInvoice}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons name="file-pdf-box" size={20} color={colors.primary} />
            <Text style={[styles.secondaryBtnText, { color: colors.primary }]}>Download Tax Invoice (PDF)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.outlineBtn, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}
            onPress={handleViewAllOrders}
            activeOpacity={0.85}
          >
            <Feather name="list" size={18} color={colors.text} />
            <Text style={[styles.outlineBtnText, { color: colors.text }]}>View All My Orders</Text>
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
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: {
    padding: 6,
  },
  topHeaderTitle: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  body: {
    padding: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  successHeader: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 24,
  },
  iconRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#00A86B',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00A86B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.4,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 16,
  },
  card: {
    width: '100%',
    borderRadius: 18,
    padding: 18,
    marginBottom: 24,
  },
  orderIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  orderIdLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  orderIdValue: {
    fontSize: 20,
    fontWeight: '900',
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 4,
  },
  statusBadgeText: {
    color: '#E65100',
    fontSize: 12,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginVertical: 14,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageWrap: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    overflow: 'hidden',
  },
  prodImg: {
    width: '85%',
    height: '85%',
  },
  prodDetails: {
    flex: 1,
  },
  prodName: {
    fontSize: 16,
    fontWeight: '800',
  },
  prodMeta: {
    fontSize: 12,
    marginTop: 2,
  },
  prodPrice: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 4,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  addressTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  addressText: {
    fontSize: 12,
    marginTop: 2,
    lineHeight: 18,
  },
  actions: {
    width: '100%',
    gap: 12,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 14,
    gap: 8,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  outlineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
  },
  outlineBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
