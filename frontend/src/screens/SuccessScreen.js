import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Animated,
  Easing,
  Share,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { exportCommercialPDF } from '../services/pdfGenerator';

const PAYTM_NAVY = '#002E6E';
const PAYTM_CYAN = '#00BAF2';
const PAYTM_BLUE = '#002970';
const PAYTM_GREEN = '#00B9F1';

export default function SuccessScreen({ route, navigation }) {
  const { colors, isDarkMode } = useTheme();

  // Get order data passed from PaymentScreen or set defaults
  const order = route.params?.order || {
    id: `VND-2026-${Math.floor(100 + Math.random() * 900)}`,
    product: 'VCHP-1720 Commercial Heat Pump',
    category: 'COMMERCIAL',
    price: '₹3,95,300',
    capacity: '20 kW',
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    status: 'Confirmed & Processing',
    paymentMethod: 'Paytm UPI',
    address: 'Plot 42, Peenya Industrial Area, Bengaluru, KA - 560058',
  };

  const txnId = useRef(`2026081112${Math.floor(1000000000 + Math.random() * 9000000000)}`).current;
  const upiRrn = useRef(`${Math.floor(400000000000 + Math.random() * 900000000000)}`).current;

  // Animation values
  const scaleAnim   = useRef(new Animated.Value(0)).current;
  const fadeAnim    = useRef(new Animated.Value(0)).current;
  const slideAnim   = useRef(new Animated.Value(30)).current;
  const soundboxAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 500,
          easing: Easing.out(Easing.back(1.5)),
          useNativeDriver: true,
        }),
        Animated.spring(soundboxAnim, {
          toValue: 1,
          friction: 7,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const handleShareReceipt = async () => {
    try {
      await Share.share({
        message: `Paytm Payment Successful!\nPaid to: VindSol Renewable Systems\nAmount: ${order.price}\nPaytm Txn ID: ${txnId}\nUPI Ref No: ${upiRrn}\nOrder ID: ${order.id}`,
      });
    } catch (err) {
      console.warn('Share error:', err);
    }
  };

  const handleDownloadInvoice = async () => {
    try {
      const mockParams = {
        flats: 200,
        occupancyPerFlat: 4,
        diversifiedDemand: 12000,
        workingHours: 8,
        coldWaterTemp: 12,
        hotWaterTemp: 60,
        requiredKW: parseFloat(order.capacity) || 20,
      };
      await exportCommercialPDF(mockParams);
    } catch (err) {
      console.warn('PDF download error:', err);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDarkMode ? '#0F172A' : '#F0F4F8' }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* ── 1. Paytm Brand Header Bar ── */}
        <View style={styles.paytmHeaderBar}>
          <View style={styles.paytmLogoWrap}>
            <Text style={styles.paytmTextDark}>pay</Text>
            <Text style={styles.paytmTextCyan}>tm</Text>
          </View>
          <View style={styles.verifiedBadge}>
            <MaterialCommunityIcons name="check-decagram" size={16} color={PAYTM_CYAN} />
            <Text style={styles.verifiedText}>Verified Merchant</Text>
          </View>
        </View>

        {/* ── 2. Paytm Checkmark & Amount Section ── */}
        <View style={styles.heroSection}>
          <Animated.View
            style={[
              styles.iconCircleOuter,
              {
                backgroundColor: isDarkMode ? 'rgba(0, 186, 242, 0.15)' : '#E0F7FE',
                borderColor: PAYTM_CYAN,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <View style={[styles.iconCircleInner, { backgroundColor: PAYTM_CYAN }]}>
              <MaterialCommunityIcons name="check-bold" size={54} color="#FFFFFF" />
            </View>
          </Animated.View>

          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }], alignItems: 'center' }}>
            <Text style={styles.paytmStatusBadge}>PAYMENT SUCCESSFUL</Text>

            {/* Paid To Merchant */}
            <Text style={[styles.merchantText, { color: isDarkMode ? '#94A3B8' : '#64748B' }]}>Paid to</Text>
            <Text style={[styles.merchantName, { color: isDarkMode ? '#F8FAFC' : PAYTM_NAVY }]}>
              VindSol Renewable Systems Pvt Ltd
            </Text>

            {/* Amount */}
            <Text style={[styles.amountText, { color: isDarkMode ? '#38BDF8' : PAYTM_NAVY }]}>
              {order.price}
            </Text>
            <Text style={[styles.timestampText, { color: isDarkMode ? '#64748B' : '#94A3B8' }]}>
              {order.date} at {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </Animated.View>
        </View>

        {/* ── 3. Paytm Soundbox Audio Alert Banner ── */}
        <Animated.View
          style={[
            styles.soundboxBanner,
            {
              transform: [{ scale: soundboxAnim }],
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.soundboxIconWrap}>
            <MaterialCommunityIcons name="volume-high" size={22} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.soundboxTitle}>Paytm Soundbox Alert</Text>
            <Text style={styles.soundboxSub}>"Paytm par {order.price} praapt hue"</Text>
          </View>
          <MaterialCommunityIcons name="check-circle" size={20} color="#34D399" />
        </Animated.View>

        {/* ── 4. Paytm Transaction Details Card ── */}
        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF',
              borderColor: isDarkMode ? '#334155' : '#E2E8F0',
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={[styles.cardTitle, { color: isDarkMode ? '#F8FAFC' : PAYTM_NAVY }]}>
            Paytm Transaction Details
          </Text>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: isDarkMode ? '#94A3B8' : '#64748B' }]}>Paytm Txn ID</Text>
            <Text style={[styles.detailValueMono, { color: isDarkMode ? '#38BDF8' : PAYTM_NAVY }]}>{txnId}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: isDarkMode ? '#94A3B8' : '#64748B' }]}>UPI Ref No (RRN)</Text>
            <Text style={[styles.detailValueMono, { color: isDarkMode ? '#CBD5E1' : '#334155' }]}>{upiRrn}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: isDarkMode ? '#94A3B8' : '#64748B' }]}>Debited From</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <MaterialCommunityIcons name="bank" size={16} color={PAYTM_CYAN} style={{ marginRight: 4 }} />
              <Text style={[styles.detailValue, { color: isDarkMode ? '#CBD5E1' : '#334155' }]}>
                HDFC Bank **4892
              </Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: isDarkMode ? '#94A3B8' : '#64748B' }]}>Payment Mode</Text>
            <Text style={[styles.detailValue, { color: isDarkMode ? '#CBD5E1' : '#334155' }]}>
              {order.paymentMethod || 'Paytm UPI'}
            </Text>
          </View>
        </Animated.View>

        {/* ── 5. VindSol Product & Order Summary Card ── */}
        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF',
              borderColor: isDarkMode ? '#334155' : '#E2E8F0',
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.vindsHeaderRow}>
            <Text style={[styles.cardTitle, { color: isDarkMode ? '#F8FAFC' : PAYTM_NAVY }]}>
              VindSol Order Summary
            </Text>
            <Text style={[styles.orderTag, { color: colors.primary, backgroundColor: colors.primarySurface }]}>
              #{order.id}
            </Text>
          </View>

          <View style={styles.prodRow}>
            <View style={[styles.prodIconWrap, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="air-conditioner" size={30} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.prodName, { color: isDarkMode ? '#F8FAFC' : '#0F172A' }]}>{order.product}</Text>
              <Text style={[styles.prodSub, { color: isDarkMode ? '#94A3B8' : '#64748B' }]}>
                {order.capacity} Heating Capacity · {order.category || 'Commercial'}
              </Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: isDarkMode ? '#334155' : '#E2E8F0' }]} />

          <View style={styles.addressBox}>
            <MaterialCommunityIcons name="map-marker" size={18} color={colors.primary} style={{ marginTop: 2 }} />
            <View style={{ flex: 1, marginLeft: 6 }}>
              <Text style={[styles.addressLabel, { color: isDarkMode ? '#94A3B8' : '#64748B' }]}>Installation Address</Text>
              <Text style={[styles.addressValue, { color: isDarkMode ? '#CBD5E1' : '#334155' }]}>{order.address}</Text>
            </View>
          </View>
        </Animated.View>

        {/* ── 6. Paytm Style Actions Group ── */}
        <Animated.View style={[styles.actionsGroup, { opacity: fadeAnim }]}>
          <TouchableOpacity
            style={styles.paytmShareBtn}
            onPress={handleShareReceipt}
            activeOpacity={0.88}
          >
            <MaterialCommunityIcons name="share-variant" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.paytmShareBtnText}>Share Paytm Receipt</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.trackOrderBtn, { backgroundColor: colors.primary }]}
            onPress={() => {
              navigation.navigate('ProfileTab', { screen: 'MyOrders' });
            }}
            activeOpacity={0.88}
          >
            <MaterialCommunityIcons name="package-variant" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.trackOrderBtnText}>Track VindSol Order</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.homeBtn, { backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF', borderColor: isDarkMode ? '#334155' : '#CBD5E1' }]}
            onPress={() => {
              navigation.navigate('HomeTab');
            }}
            activeOpacity={0.88}
          >
            <MaterialCommunityIcons name="home-outline" size={20} color={isDarkMode ? '#F8FAFC' : PAYTM_NAVY} style={{ marginRight: 8 }} />
            <Text style={[styles.homeBtnText, { color: isDarkMode ? '#F8FAFC' : PAYTM_NAVY }]}>Back to Home</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.invoiceLink} onPress={handleDownloadInvoice}>
            <MaterialCommunityIcons name="file-download-outline" size={18} color={PAYTM_CYAN} style={{ marginRight: 6 }} />
            <Text style={[styles.invoiceLinkText, { color: PAYTM_CYAN }]}>Download Official Invoice PDF</Text>
          </TouchableOpacity>
        </Animated.View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  paytmHeaderBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  paytmLogoWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paytmTextDark: {
    fontSize: 26,
    fontWeight: '900',
    color: PAYTM_NAVY,
    letterSpacing: -1,
  },
  paytmTextCyan: {
    fontSize: 26,
    fontWeight: '900',
    color: PAYTM_CYAN,
    letterSpacing: -1,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 186, 242, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: SIZES.radiusFull,
  },
  verifiedText: {
    fontSize: 12,
    ...FONTS.bold,
    color: PAYTM_CYAN,
    marginLeft: 4,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircleOuter: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    marginBottom: 16,
  },
  iconCircleInner: {
    width: 74,
    height: 74,
    borderRadius: 37,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.card,
  },
  paytmStatusBadge: {
    fontSize: 12,
    ...FONTS.bold,
    letterSpacing: 1.5,
    color: PAYTM_CYAN,
    marginBottom: 8,
  },
  merchantText: {
    fontSize: SIZES.xs,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 2,
  },
  merchantName: {
    fontSize: SIZES.base,
    ...FONTS.bold,
    marginBottom: 10,
    textAlign: 'center',
  },
  amountText: {
    fontSize: 36,
    ...FONTS.bold,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  timestampText: {
    fontSize: SIZES.xs,
  },
  soundboxBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PAYTM_NAVY,
    borderRadius: SIZES.radiusLg,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 20,
    ...SHADOWS.card,
  },
  soundboxIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: PAYTM_CYAN,
    alignItems: 'center',
    justifyContent: 'center',
  },
  soundboxTitle: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  soundboxSub: {
    fontSize: SIZES.sm,
    color: '#FFFFFF',
    ...FONTS.bold,
    marginTop: 1,
  },
  card: {
    borderRadius: SIZES.radiusLg,
    padding: 18,
    borderWidth: 1,
    ...SHADOWS.card,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: SIZES.base,
    ...FONTS.bold,
    marginBottom: 14,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  detailLabel: {
    fontSize: SIZES.xs,
  },
  detailValue: {
    fontSize: SIZES.sm,
    ...FONTS.semiBold,
  },
  detailValueMono: {
    fontSize: SIZES.xs,
    ...FONTS.bold,
    letterSpacing: 0.5,
  },
  vindsHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  orderTag: {
    fontSize: SIZES.xs,
    ...FONTS.bold,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: SIZES.radiusSm,
    overflow: 'hidden',
  },
  prodRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prodIconWrap: {
    width: 48,
    height: 48,
    borderRadius: SIZES.radiusMd,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  prodName: {
    fontSize: SIZES.sm,
    ...FONTS.bold,
    marginBottom: 2,
  },
  prodSub: {
    fontSize: SIZES.xs,
  },
  divider: {
    height: 1,
    marginVertical: 14,
  },
  addressBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  addressLabel: {
    fontSize: SIZES.xs,
    marginBottom: 2,
  },
  addressValue: {
    fontSize: SIZES.xs,
    lineHeight: 16,
  },
  actionsGroup: {
    gap: 10,
    marginTop: 8,
  },
  paytmShareBtn: {
    flexDirection: 'row',
    height: 50,
    borderRadius: SIZES.radiusFull,
    backgroundColor: PAYTM_CYAN,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.card,
  },
  paytmShareBtnText: {
    color: '#FFFFFF',
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
  trackOrderBtn: {
    flexDirection: 'row',
    height: 50,
    borderRadius: SIZES.radiusFull,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.card,
  },
  trackOrderBtnText: {
    color: '#FFFFFF',
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
  homeBtn: {
    flexDirection: 'row',
    height: 50,
    borderRadius: SIZES.radiusFull,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  homeBtnText: {
    fontSize: SIZES.base,
    ...FONTS.semiBold,
  },
  invoiceLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    marginTop: 2,
  },
  invoiceLinkText: {
    fontSize: SIZES.sm,
    ...FONTS.semiBold,
  },
});
