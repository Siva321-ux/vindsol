import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
import { Modal, TextInput } from 'react-native';
import { useCart } from '../context/CartContext';
import { useSaved } from '../context/SavedContext';
import { VCHP_GLOBAL_SPECS, VCHP_FEATURES, VCHP_PROTECTIONS } from '../constants/appConstants';
import { useTheme } from '../context/ThemeContext';

export default function ProductDetailScreen({ route, navigation }) {
  const { colors } = useTheme();
  const product = route.params?.product || { id: 'vchp-1720', name: 'VCHP-1720 Commercial Heat Pump', heatingCapacityKW: 20, cop: '4.44', priceRange: '₹3,20,000 – ₹3,50,000', category: 'commercial' };
  const { isSaved, toggleSave } = useSaved();
  const { addToCart } = useCart();

  const pId = product.id || product.model;
  const saved = isSaved(pId);

  const name        = product.name || product.model;
  const capacity    = product.capacity ? `${product.capacity} ${product.capacityUnit || 'kW'}` : `${product.heatingCapacityKW} kW`;
  const cop         = product.cop;
  const price       = product.price || product.priceRange || '₹3,35,000';
  const category    = (product.category || 'commercial').toUpperCase();
  const refrigerant = product.refrigerant || VCHP_GLOBAL_SPECS.refrigerant;

  // Quantity Modal State
  const [modalVisible, setModalVisible] = useState(false);
  const [quantity, setQuantity]         = useState(1);

  // Price calculations
  const numericPrice = parseInt(String(price).replace(/[^0-9]/g, ''), 10) || 335000;
  const subtotal     = numericPrice * quantity;

  const handleOpenQtyModal = () => {
    setQuantity(1);
    setModalVisible(true);
  };

  const handleConfirmAddToCart = () => {
    addToCart(product, quantity);
    setModalVisible(false);

    Alert.alert(
      '🛒 Added to Cart!',
      `Added ${quantity}× ${name} (Total: ₹${subtotal.toLocaleString()}) to your cart.`,
      [
        {
          text: 'View Cart',
          onPress: () => navigation.navigate('SavedTab'),
        },
        {
          text: 'Continue Shopping',
        },
      ]
    );
  };

  const handleBuyNow = () => {
    navigation.navigate('Payment', { product });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Navigation Bar */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]} numberOfLines={1}>{name}</Text>
        <TouchableOpacity onPress={() => toggleSave(product)} style={styles.headerBtn}>
          <MaterialCommunityIcons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={24}
            color={saved ? colors.primary : colors.text}
          />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Product Image Hero Showcase */}
        <View style={[styles.heroSection, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
          <View style={styles.heroBadgeRow}>
            <View style={[styles.catBadge, { backgroundColor: colors.primarySurface }]}>
              <Text style={[styles.catBadgeText, { color: colors.primary }]}>{category}</Text>
            </View>
            {product.badge ? (
              <View style={styles.highlightBadge}>
                <Text style={styles.highlightBadgeText}>{product.badge}</Text>
              </View>
            ) : null}
          </View>

          <View style={[styles.imageWrap, { backgroundColor: colors.primarySurface }]}>
            <Text style={[styles.watermark, { color: colors.primary }]}>VINDSOL</Text>
            <MaterialCommunityIcons name="air-conditioner" size={88} color={colors.primary} />
          </View>
        </View>

        {/* Header Information Card */}
        <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
          <Text style={[styles.productTitle, { color: colors.text }]}>{name}</Text>
          <Text style={[styles.productPrice, { color: colors.primary }]}>{price}</Text>

          {/* Quick Metrics */}
          <View style={[styles.metricsRow, { backgroundColor: colors.surface }]}>
            <View style={styles.metricItem}>
              <MaterialCommunityIcons name="lightning-bolt" size={20} color={colors.primary} />
              <Text style={[styles.metricVal, { color: colors.text }]}>{capacity}</Text>
              <Text style={[styles.metricSub, { color: colors.textSecondary }]}>Capacity</Text>
            </View>
            <View style={[styles.metricDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.metricItem}>
              <MaterialCommunityIcons name="leaf" size={20} color="#4CAF50" />
              <Text style={[styles.metricVal, { color: colors.text }]}>COP {cop}</Text>
              <Text style={[styles.metricSub, { color: colors.textSecondary }]}>Efficiency</Text>
            </View>
            <View style={[styles.metricDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.metricItem}>
              <MaterialCommunityIcons name="molecule" size={20} color="#42A5F5" />
              <Text style={[styles.metricVal, { color: colors.text }]}>{refrigerant}</Text>
              <Text style={[styles.metricSub, { color: colors.textSecondary }]}>Refrigerant</Text>
            </View>
          </View>
        </View>

        {/* Technical Description */}
        <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Technical Overview</Text>
          <Text style={[styles.descriptionText, { color: colors.textSecondary }]}>
            The {name} is a high-performance, eco-friendly heat pump engineered for max energy output and minimal operating cost.
            Equipped with Emerson Copeland / Danfoss scroll compression and high-efficiency tube-in-shell heat exchanger technology,
            it delivers constant hot water output up to 60°C across ambient temperatures ranging from -10°C to +45°C.
          </Text>
        </View>

        {/* Technical Specifications Table */}
        <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Technical Specifications</Text>
          <View style={[styles.specsTable, { borderColor: colors.borderLight }]}>
            {[
              { label: 'Heating Capacity', val: capacity },
              { label: 'COP Efficiency', val: `${cop} (Up to 75% Energy Saving)` },
              { label: 'Power Supply', val: VCHP_GLOBAL_SPECS.powerSupply },
              { label: 'Compressor Type', val: product.compressor || VCHP_GLOBAL_SPECS.compressorBrand },
              { label: 'Heat Exchanger', val: VCHP_GLOBAL_SPECS.heatExchanger.type },
              { label: 'Expansion Valve', val: VCHP_GLOBAL_SPECS.throttleType },
              { label: 'Ambient Temp Range', val: VCHP_GLOBAL_SPECS.ambientTempRange },
              { label: 'Cabinet Material', val: VCHP_GLOBAL_SPECS.cabinet },
              { label: 'Pipe Size', val: product.pipeSize || 'DN25 / DN40 Standard' },
              { label: 'Noise Level', val: '≤ 48–52 dB (Low Noise Axial Fan)' },
            ].map((spec, i) => (
              <View key={spec.label} style={[styles.tableRow, { borderBottomColor: colors.borderLight }, i % 2 === 1 && { backgroundColor: colors.surface }]}>
                <Text style={[styles.tableLabel, { color: colors.textSecondary }]}>{spec.label}</Text>
                <Text style={[styles.tableVal, { color: colors.text }]}>{spec.val}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Key Features */}
        <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Key Features & Engineering</Text>
          <View style={styles.featureList}>
            {(product.features?.length > 0 ? product.features : VCHP_FEATURES).map((f, i) => (
              <View key={i} style={styles.featureItem}>
                <MaterialCommunityIcons name="check-circle" size={18} color={colors.primary} />
                <Text style={[styles.featureText, { color: colors.text }]}>{f}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Safety Protections */}
        <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Built-In Safety Protections</Text>
          <View style={styles.featureList}>
            {VCHP_PROTECTIONS.map((p, i) => (
              <View key={i} style={styles.featureItem}>
                <MaterialCommunityIcons name="shield-check" size={18} color="#42A5F5" />
                <Text style={[styles.featureText, { color: colors.text }]}>{p}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Action Bar: Add to Cart + Buy Now */}
      <View style={[styles.bottomBar, { backgroundColor: colors.headerBg, borderTopColor: colors.borderLight }]}>
        <TouchableOpacity style={[styles.cartBtn, { backgroundColor: colors.primarySurface }]} onPress={handleOpenQtyModal} activeOpacity={0.85}>
          <MaterialCommunityIcons name="cart-outline" size={20} color={colors.primary} />
          <Text style={[styles.cartBtnText, { color: colors.primary }]}>Add to Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.buyBtn, { backgroundColor: colors.primary }]} onPress={handleBuyNow} activeOpacity={0.88}>
          <Text style={styles.buyBtnText}>Proceed to Payment</Text>
          <MaterialCommunityIcons name="arrow-right" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Quantity Selection Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={styles.modalBackdrop} onPress={() => setModalVisible(false)} activeOpacity={1} />
          
          <View style={[styles.modalSheet, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Select Quantity</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <MaterialCommunityIcons name="close-circle" size={24} color={colors.textLight} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalProdInfo}>
              <View style={[styles.modalProdIconWrap, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="air-conditioner" size={32} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.modalProdName, { color: colors.text }]}>{name}</Text>
                <Text style={[styles.modalProdPrice, { color: colors.primary }]}>{price} / unit</Text>
              </View>
            </View>

            {/* Quantity Stepper Control */}
            <View style={styles.qtyControlRow}>
              <Text style={[styles.qtyLabel, { color: colors.textSecondary }]}>Quantity Units:</Text>

              <View style={[styles.stepperContainer, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
                <TouchableOpacity
                  style={[styles.stepBtn, { backgroundColor: colors.card }]}
                  onPress={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  <MaterialCommunityIcons name="minus" size={20} color={colors.text} />
                </TouchableOpacity>

                <TextInput
                  style={[styles.qtyInput, { color: colors.text }]}
                  value={String(quantity)}
                  keyboardType="number-pad"
                  onChangeText={(val) => {
                    const parsed = parseInt(val, 10);
                    setQuantity(isNaN(parsed) || parsed < 1 ? 1 : parsed);
                  }}
                />

                <TouchableOpacity
                  style={[styles.stepBtn, { backgroundColor: colors.card }]}
                  onPress={() => setQuantity((prev) => prev + 1)}
                >
                  <MaterialCommunityIcons name="plus" size={20} color={colors.text} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Subtotal display */}
            <View style={[styles.subtotalRow, { backgroundColor: colors.primarySurface }]}>
              <Text style={[styles.subtotalLabel, { color: colors.textSecondary }]}>Subtotal ({quantity} {quantity === 1 ? 'unit' : 'units'})</Text>
              <Text style={[styles.subtotalVal, { color: colors.primary }]}>₹{subtotal.toLocaleString()}</Text>
            </View>

            {/* Confirm Add button */}
            <TouchableOpacity
              style={[styles.confirmAddBtn, { backgroundColor: colors.primary }]}
              onPress={handleConfirmAddToCart}
              activeOpacity={0.88}
            >
              <MaterialCommunityIcons name="cart-plus" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.confirmAddBtnText}>Confirm & Add to Cart</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9F7',
  },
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
  headerBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: SIZES.base,
    ...FONTS.bold,
    color: COLORS.text,
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 12,
  },

  body: {
    padding: 16,
    paddingBottom: 110,
  },

  heroSection: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 14,
    ...SHADOWS.card,
  },
  heroBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 12,
  },
  catBadge: {
    backgroundColor: COLORS.primarySurface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
  },
  catBadgeText: {
    fontSize: 10,
    ...FONTS.bold,
    color: COLORS.primary,
  },
  highlightBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
  },
  highlightBadgeText: {
    fontSize: 10,
    ...FONTS.bold,
    color: '#fff',
  },
  imageWrap: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#F0F7F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  watermark: {
    position: 'absolute',
    top: 24,
    fontSize: 12,
    ...FONTS.bold,
    color: '#A8D5B5',
    letterSpacing: 2,
  },

  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    ...SHADOWS.small,
  },
  productTitle: {
    fontSize: 20,
    ...FONTS.bold,
    color: COLORS.text,
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 22,
    ...FONTS.bold,
    color: COLORS.primary,
    marginBottom: 16,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#F7F9F7',
    borderRadius: 14,
    paddingVertical: 12,
  },
  metricItem: {
    alignItems: 'center',
  },
  metricVal: {
    fontSize: 14,
    ...FONTS.bold,
    color: COLORS.text,
    marginTop: 4,
  },
  metricSub: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  metricDivider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.borderLight,
  },

  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    ...SHADOWS.small,
  },
  sectionTitle: {
    fontSize: SIZES.base,
    ...FONTS.bold,
    color: COLORS.text,
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },

  specsTable: {
    borderWidth: 1,
    borderColor: '#EEF4EF',
    borderRadius: 12,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF4EF',
  },
  tableRowAlt: {
    backgroundColor: '#F9FBF9',
  },
  tableLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    flex: 1,
  },
  tableVal: {
    fontSize: 12,
    ...FONTS.semiBold,
    color: COLORS.text,
    flex: 1,
    textAlign: 'right',
  },

  featureList: {
    gap: 10,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  featureText: {
    fontSize: SIZES.sm,
    color: COLORS.text,
    flex: 1,
  },

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
    flexDirection: 'row',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    ...SHADOWS.large,
  },
  cartBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: COLORS.primarySurface,
    gap: 6,
  },
  cartBtnText: {
    fontSize: SIZES.sm,
    ...FONTS.bold,
    color: COLORS.primary,
  },
  buyBtn: {
    flex: 1.4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    gap: 6,
  },
  buyBtnText: {
    fontSize: SIZES.sm,
    ...FONTS.bold,
    color: '#fff',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    flex: 1,
  },
  modalSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    borderWidth: 1,
    gap: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: SIZES.lg,
    ...FONTS.bold,
  },
  modalProdInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  modalProdIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalProdName: {
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
  modalProdPrice: {
    fontSize: SIZES.sm,
    ...FONTS.semiBold,
    marginTop: 2,
  },
  qtyControlRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  qtyLabel: {
    fontSize: SIZES.sm,
    ...FONTS.semiBold,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: SIZES.radiusFull,
    borderWidth: 1,
    padding: 4,
  },
  stepBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyInput: {
    width: 48,
    textAlign: 'center',
    fontSize: SIZES.base,
    ...FONTS.bold,
    paddingVertical: 0,
  },
  subtotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: SIZES.radiusMd,
  },
  subtotalLabel: {
    fontSize: SIZES.sm,
    ...FONTS.medium,
  },
  subtotalVal: {
    fontSize: SIZES.lg,
    ...FONTS.bold,
  },
  confirmAddBtn: {
    flexDirection: 'row',
    height: 50,
    borderRadius: SIZES.radiusFull,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  confirmAddBtnText: {
    color: '#FFFFFF',
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
});
