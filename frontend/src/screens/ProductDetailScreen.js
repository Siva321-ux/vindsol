import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  Image,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useSaved } from '../context/SavedContext';
import { useCompare } from '../context/CompareContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS, VCHP_GLOBAL_SPECS, PRODUCT_DOCUMENTS } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';
import { exportProductCatalogPDF } from '../services/pdfGenerator';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen({ route, navigation }) {
  const { colors, isDarkMode } = useTheme();
  const product = route.params?.product || PRODUCTS[0];
  const { isSaved, toggleSave } = useSaved();
  const { isComparing, toggleCompare, setCompareProducts } = useCompare();
  const { addToCart, cartCount } = useCart();

  const pId = product.id || product.model;
  const saved = isSaved(pId);
  const inCompare = isComparing(pId);

  const name        = product.name || product.model;
  const capacity    = product.capacity ? `${product.capacity} ${product.capacityUnit || 'kW'}` : `${product.heatingCapacityKW || '15'} kW`;
  const cop         = product.cop || '4.8';
  const price       = product.price || product.priceRange || '₹2,85,000';
  const category    = (product.category || 'commercial').toUpperCase();
  const refrigerant = product.refrigerant || VCHP_GLOBAL_SPECS.refrigerant || 'R32';

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [cartAdded, setCartAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setCartAdded(true);
    Alert.alert('🛒 Added to Cart!', `${quantity}x ${name} has been added to your equipment cart.`, [
      { text: 'View Cart', onPress: () => navigation.navigate('Cart') },
      { text: 'Continue Shopping' },
    ]);
  };

  const handleBuyNow = () => {
    navigation.navigate('Payment', { product, quantity });
  };

  const handleGetQuote = () => {
    Alert.alert('Request Official Quote', `A VindSol energy consultant will generate an official quotation for ${name} within 2 hours.`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Navigation Bar */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]} numberOfLines={1}>{name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <TouchableOpacity onPress={() => toggleCompare(product)} style={styles.headerBtn} activeOpacity={0.7}>
            <MaterialCommunityIcons
              name="swap-horizontal"
              size={22}
              color={inCompare ? '#00D084' : colors.text}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => toggleSave(product)} style={styles.headerBtn} activeOpacity={0.7}>
            <MaterialCommunityIcons
              name={saved ? 'bookmark' : 'bookmark-outline'}
              size={22}
              color={saved ? colors.primary : colors.text}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={styles.headerBtn} activeOpacity={0.7}>
            <MaterialCommunityIcons name="cart-outline" size={22} color={colors.text} />
            {cartCount > 0 && (
              <View style={[styles.cartBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Dominant Product Image Showcase (2x Larger Image) */}
        <View style={[styles.heroSection, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <View style={styles.heroBadgeRow}>
            <View style={[styles.badgePill, { backgroundColor: 'rgba(0, 208, 132, 0.15)' }]}>
              <MaterialCommunityIcons name="lightning-bolt" size={12} color="#00D084" />
              <Text style={styles.badgePillText}>{refrigerant} HIGH COP</Text>
            </View>
            <View style={[styles.badgePill, { backgroundColor: isDarkMode ? '#121C17' : '#F4F7F5' }]}>
              <Text style={[styles.badgePillText, { color: colors.textSecondary }]}>{category}</Text>
            </View>
          </View>

          {/* 2x Larger Product Image */}
          <View style={[styles.imageWrap, { backgroundColor: isDarkMode ? '#121C17' : '#F7FAF8' }]}>
            {product.image ? (
              <Image source={product.image} style={styles.detailProductImg} resizeMode="contain" />
            ) : (
              <MaterialCommunityIcons name="air-conditioner" size={96} color={colors.primary} />
            )}
          </View>

          {/* Gallery Pagination Dots */}
          <View style={styles.galleryDotsRow}>
            {[0, 1, 2].map((dot) => (
              <TouchableOpacity
                key={dot}
                onPress={() => setActiveImageIndex(dot)}
                style={[
                  styles.galleryDot,
                  { backgroundColor: activeImageIndex === dot ? colors.primary : colors.borderLight },
                ]}
              />
            ))}
          </View>
        </View>

        {/* Title, Subtitle, Pricing & Rating Header Card */}
        <View style={[styles.titleCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <View style={styles.ratingRow}>
            <View style={styles.starsGroup}>
              {[1, 2, 3, 4, 5].map((star) => (
                <MaterialCommunityIcons key={star} name="star" size={15} color="#FFB800" />
              ))}
            </View>
            <Text style={[styles.ratingText, { color: colors.textSecondary }]}>4.9 (120+ Verified Installations)</Text>
          </View>

          <Text style={[styles.productMainTitle, { color: colors.text }]}>{name}</Text>
          <Text style={[styles.productSubtitle, { color: colors.textSecondary }]}>
            High-Efficiency Air-to-Water Monobloc Heat Pump • Series 2026
          </Text>

          <View style={styles.priceRow}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Starting From</Text>
              <Text style={[styles.priceValue, { color: isDarkMode ? '#00D084' : '#085F45' }]} numberOfLines={1}>{price}</Text>
            </View>

            <TouchableOpacity style={[styles.quoteBtn, { borderColor: colors.primary }]} onPress={handleGetQuote} activeOpacity={0.8}>
              <MaterialCommunityIcons name="file-document-outline" size={15} color={colors.primary} />
              <Text style={[styles.quoteBtnText, { color: colors.primary }]}>Get Official Quote</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Business Outcome & ROI Metrics Card */}
        <View style={[styles.roiCard, { backgroundColor: '#062C21', borderColor: '#0E523E' }]}>
          <Text style={styles.roiHeaderTitle}>ESTIMATED FINANCIAL & ECOLOGICAL OUTCOMES</Text>
          <View style={styles.roiGrid}>
            <View style={styles.roiCol}>
              <Text style={styles.roiVal}>Up to 75%</Text>
              <Text style={styles.roiLab}>Energy Savings</Text>
            </View>
            <View style={styles.roiDivider} />
            <View style={styles.roiCol}>
              <Text style={styles.roiVal}>2.8 Years</Text>
              <Text style={styles.roiLab}>Est. Financial ROI</Text>
            </View>
            <View style={styles.roiDivider} />
            <View style={styles.roiCol}>
              <Text style={styles.roiVal}>75%</Text>
              <Text style={styles.roiLab}>CO₂ Reduction</Text>
            </View>
          </View>
        </View>

        {/* 2x2 Key Specs Grid */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>CORE SYSTEM SPECS</Text>
        <View style={styles.grid2x2Specs}>
          <View style={[styles.specBox, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <MaterialCommunityIcons name="thermometer-high" size={20} color={colors.primary} style={{ marginBottom: 6 }} />
            <Text style={[styles.specBoxVal, { color: colors.text }]}>55°C</Text>
            <Text style={[styles.specBoxSub, { color: colors.textSecondary }]}>MAX OUTPUT TEMP</Text>
          </View>

          <View style={[styles.specBox, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <MaterialCommunityIcons name="cube-outline" size={20} color={colors.primary} style={{ marginBottom: 6 }} />
            <Text style={[styles.specBoxVal, { color: colors.text }]}>Monobloc</Text>
            <Text style={[styles.specBoxSub, { color: colors.textSecondary }]}>SYSTEM FORMAT</Text>
          </View>

          <View style={[styles.specBox, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <MaterialCommunityIcons name="pipe" size={20} color={colors.primary} style={{ marginBottom: 6 }} />
            <Text style={[styles.specBoxVal, { color: colors.text }]}>Copper</Text>
            <Text style={[styles.specBoxSub, { color: colors.textSecondary }]}>TUBE-IN-SHELL</Text>
          </View>

          <View style={[styles.specBox, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <MaterialCommunityIcons name="clock-outline" size={20} color={colors.primary} style={{ marginBottom: 6 }} />
            <Text style={[styles.specBoxVal, { color: colors.text }]}>24h / 365d</Text>
            <Text style={[styles.specBoxSub, { color: colors.textSecondary }]}>CONTINUOUS OPERATION</Text>
          </View>
        </View>

        {/* OVERVIEW Section */}
        <View style={styles.sectionWrap}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>OVERVIEW</Text>
          <View style={[styles.cardContainer, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <Text style={[styles.overviewText, { color: colors.textSecondary }]}>
              The VindSol Pro Heat Pump is engineered for industrial and large-scale residential hot water heating. Delivering a high COP seasonal performance factor of up to 4.8, it operates continuously in ambient temperatures ranging from -10°C to +45°C without auxiliary electrical boosters.
            </Text>
          </View>
        </View>

        {/* Key Advantages Grid */}
        <View style={styles.sectionWrap}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>KEY ADVANTAGES</Text>
          <View style={styles.advantagesGrid}>
            <View style={[styles.advantageCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <View style={[styles.advantageIcon, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="leaf" size={22} color={colors.primary} />
              </View>
              <Text style={[styles.advantageTitle, { color: colors.text }]}>Low Carbon Footprint</Text>
              <Text style={[styles.advantageSub, { color: colors.textSecondary }]}>75% CO₂ Emission Reduction</Text>
            </View>

            <View style={[styles.advantageCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <View style={[styles.advantageIcon, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="water-boiler" size={22} color={colors.primary} />
              </View>
              <Text style={[styles.advantageTitle, { color: colors.text }]}>24h Hot Water Supply</Text>
              <Text style={[styles.advantageSub, { color: colors.textSecondary }]}>Continuous Day & Night Operation</Text>
            </View>
          </View>
        </View>

        {/* "Best For" Applicability Section */}
        <View style={styles.sectionWrap}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>BEST FOR APPLICABILITY</Text>
          <View style={[styles.cardContainer, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <View style={styles.bestForGrid}>
              <View style={styles.bestForItem}>
                <MaterialCommunityIcons name="check-circle" size={16} color="#00A86B" />
                <Text style={[styles.bestForText, { color: colors.text }]}>Hotels & Hospitality</Text>
              </View>
              <View style={styles.bestForItem}>
                <MaterialCommunityIcons name="check-circle" size={16} color="#00A86B" />
                <Text style={[styles.bestForText, { color: colors.text }]}>Hospitals & Healthcare</Text>
              </View>
              <View style={styles.bestForItem}>
                <MaterialCommunityIcons name="check-circle" size={16} color="#00A86B" />
                <Text style={[styles.bestForText, { color: colors.text }]}>Residential Apartments</Text>
              </View>
              <View style={styles.bestForItem}>
                <MaterialCommunityIcons name="check-circle" size={16} color="#00A86B" />
                <Text style={[styles.bestForText, { color: colors.text }]}>Industrial Process Heating</Text>
              </View>
            </View>
          </View>
        </View>

        {/* ── Compare Systems in Same Category ── */}
        {(() => {
          const sameCatItems = PRODUCTS.filter(
            (p) =>
              (p.id || p.model) !== pId &&
              ((p.category && product.category && p.category === product.category) ||
                ((p.model || '').slice(0, 4).toLowerCase() === (product.model || '').slice(0, 4).toLowerCase()))
          ).slice(0, 3);

          if (sameCatItems.length === 0) return null;

          return (
            <View style={styles.sectionWrap}>
              <View style={styles.sameCatHeaderRow}>
                <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
                  COMPARE WITH SIMILAR MODELS IN THIS CATEGORY
                </Text>
              </View>

              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingVertical: 4 }}>
                {sameCatItems.map((otherItem) => (
                  <TouchableOpacity
                    key={otherItem.id || otherItem.model}
                    style={[styles.sameCatCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
                    onPress={() => {
                      setCompareProducts([product, otherItem]);
                      navigation.navigate('ModelComparisonMatrix');
                    }}
                    activeOpacity={0.88}
                  >
                    <View style={styles.sameCatBadge}>
                      <MaterialCommunityIcons name="swap-horizontal-bold" size={14} color={colors.primary} />
                      <Text style={[styles.sameCatBadgeText, { color: colors.primary }]}>Compare Models</Text>
                    </View>

                    <Text style={[styles.sameCatTitle, { color: colors.text }]} numberOfLines={1}>
                      {product.model || product.name} vs {otherItem.model || otherItem.name}
                    </Text>

                    <Text style={[styles.sameCatSub, { color: colors.textSecondary }]}>
                      {product.capacity ? `${product.capacity} kW` : `${product.heatingCapacityKW || '15'} kW`} vs {otherItem.capacity ? `${otherItem.capacity} kW` : `${otherItem.heatingCapacityKW || '15'} kW`} • COP {product.cop || '4.8'} vs {otherItem.cop || '4.8'}
                    </Text>

                    <View style={[styles.sameCatBtn, { backgroundColor: colors.primary }]}>
                      <Text style={styles.sameCatBtnText}>Compare Specs →</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          );
        })()}



        {/* Technical Documentation & PDF System (Single Official Catalog Card) */}
        <View style={styles.sectionWrap}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>TECHNICAL DOCUMENTATION</Text>
          <View style={styles.docsList}>
            <View style={[styles.docCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <View style={[styles.docIconWrap, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="file-pdf-box" size={28} color={colors.primary} />
              </View>
              <View style={styles.docInfo}>
                <Text style={[styles.docTitle, { color: colors.text }]} numberOfLines={1}>
                  {name} Official Datasheet & Engineering Catalog
                </Text>
                <View style={styles.docBadgeRow}>
                  <View style={styles.pdfFormatBadge}>
                    <Text style={styles.pdfFormatText}>PDF • 3.5 MB</Text>
                  </View>
                  <Text style={[styles.docMeta, { color: colors.textSecondary }]}>Official Catalog</Text>
                </View>
              </View>

              <View style={styles.docActions}>
                <TouchableOpacity
                  style={[styles.docBtn, { backgroundColor: colors.primarySurface }]}
                  onPress={() => exportProductCatalogPDF(product)}
                >
                  <MaterialCommunityIcons name="eye-outline" size={20} color={colors.primary} />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.docBtn, { backgroundColor: colors.primarySurface }]}
                  onPress={() => exportProductCatalogPDF(product)}
                >
                  <MaterialCommunityIcons name="download-outline" size={20} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Grouped Full Specifications Table */}
        <View style={styles.sectionWrap}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>FULL TECHNICAL SPECIFICATIONS</Text>
          <View style={[styles.specsTable, { borderColor: colors.borderLight, backgroundColor: colors.card }]}>
            {/* Group 1: Performance */}
            <View style={[styles.tableGroupHeader, { backgroundColor: isDarkMode ? '#121C17' : '#F4F7F5' }]}>
              <Text style={[styles.tableGroupTitle, { color: colors.primary }]}>PERFORMANCE</Text>
            </View>
            {[
              { label: 'Heating Capacity', val: capacity },
              { label: 'COP Efficiency', val: `${cop} (Up to 75% Savings)` },
              { label: 'Max Hot Water Temp', val: '55°C (Optional 75°C High Temp)' },
            ].map((spec) => (
              <View key={spec.label} style={[styles.tableRow, { borderBottomColor: colors.borderLight }]}>
                <Text style={[styles.tableLabel, { color: colors.textSecondary }]}>{spec.label}</Text>
                <Text style={[styles.tableVal, { color: colors.text }]}>{spec.val}</Text>
              </View>
            ))}

            {/* Group 2: Construction & Refrigerant */}
            <View style={[styles.tableGroupHeader, { backgroundColor: isDarkMode ? '#121C17' : '#F4F7F5' }]}>
              <Text style={[styles.tableGroupTitle, { color: colors.primary }]}>CONSTRUCTION & REFRIGERANT</Text>
            </View>
            {[
              { label: 'Compressor Brand', val: product.compressor || 'Copeland / Danfoss / Panasonic' },
              { label: 'Heat Exchanger', val: 'Tube-in-Shell High Efficiency Copper' },
              { label: 'Refrigerant Type', val: `${refrigerant} Eco Refrigerant` },
            ].map((spec) => (
              <View key={spec.label} style={[styles.tableRow, { borderBottomColor: colors.borderLight }]}>
                <Text style={[styles.tableLabel, { color: colors.textSecondary }]}>{spec.label}</Text>
                <Text style={[styles.tableVal, { color: colors.text }]}>{spec.val}</Text>
              </View>
            ))}

            {/* Group 3: Environment & Operating */}
            <View style={[styles.tableGroupHeader, { backgroundColor: isDarkMode ? '#121C17' : '#F4F7F5' }]}>
              <Text style={[styles.tableGroupTitle, { color: colors.primary }]}>ENVIRONMENT & OPERATING</Text>
            </View>
            {[
              { label: 'Ambient Operating Range', val: '-10°C to +45°C' },
              { label: 'Acoustic Noise Level', val: '≤ 55 dB (Axial Low Noise Fan)' },
              { label: 'Power Supply', val: '415V / 3 Phase / 50Hz' },
            ].map((spec, i) => (
              <View key={spec.label} style={[styles.tableRow, { borderBottomColor: colors.borderLight }, i === 2 && { borderBottomWidth: 0 }]}>
                <Text style={[styles.tableLabel, { color: colors.textSecondary }]}>{spec.label}</Text>
                <Text style={[styles.tableVal, { color: colors.text }]}>{spec.val}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Warranty & Guarantee Card */}
        <View style={styles.sectionWrap}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>WARRANTY & ASSURANCE</Text>
          <View style={[styles.warrantyCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <View style={styles.warrantyRow}>
              <MaterialCommunityIcons name="shield-check" size={24} color="#00A86B" />
              <View style={styles.warrantyTextWrap}>
                <Text style={[styles.warrantyTitle, { color: colors.text }]}>5-Year Compressor Warranty</Text>
                <Text style={[styles.warrantySub, { color: colors.textSecondary }]}>Comprehensive 2-Year Full System & 24/7 Field Service</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Action Bar */}
      <View style={[styles.bottomBar, { backgroundColor: colors.card, borderTopColor: colors.borderLight }]}>
        {/* Quantity Selector Pill */}
        <View style={[styles.bottomQtyPill, { backgroundColor: isDarkMode ? '#121C17' : '#F1F5F3', borderColor: colors.borderLight }]}>
          <TouchableOpacity
            style={[styles.bottomQtyBtn, quantity <= 1 && { opacity: 0.3 }]}
            onPress={() => {
              setQuantity((prev) => Math.max(1, prev - 1));
              setCartAdded(false);
            }}
            disabled={quantity <= 1}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="minus" size={16} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.bottomQtyText, { color: colors.text }]}>{quantity}</Text>
          <TouchableOpacity
            style={styles.bottomQtyBtn}
            onPress={() => {
              setQuantity((prev) => prev + 1);
              setCartAdded(false);
            }}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="plus" size={16} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Add to Cart Button (Changes color when tapped!) */}
        <TouchableOpacity
          style={[
            styles.cartBtn,
            cartAdded
              ? { backgroundColor: isDarkMode ? '#00D084' : '#085F45' }
              : { backgroundColor: colors.primarySurface }
          ]}
          onPress={handleAddToCart}
          activeOpacity={0.85}
        >
          <MaterialCommunityIcons
            name={cartAdded ? "check-circle" : "cart-outline"}
            size={18}
            color={cartAdded ? "#FFFFFF" : colors.primary}
          />
          <Text
            style={[
              styles.cartBtnText,
              { color: cartAdded ? "#FFFFFF" : colors.primary }
            ]}
            numberOfLines={1}
          >
            {cartAdded ? `Added (${quantity})` : 'Add to Cart'}
          </Text>
        </TouchableOpacity>

        {/* Proceed to Payment Button */}
        <TouchableOpacity style={[styles.buyBtn, { backgroundColor: colors.primary }]} onPress={handleBuyNow} activeOpacity={0.88}>
          <Text style={styles.buyBtnText} numberOfLines={1}>Proceed to Pay</Text>
          <MaterialCommunityIcons name="arrow-right" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  headerBtn: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 12,
  },

  body: {
    padding: 16,
    paddingBottom: 110,
  },

  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 10,
    marginTop: 8,
  },

  /* 2x Larger Hero Image Showcase */
  heroSection: {
    borderRadius: 24,
    padding: 18,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    ...SHADOWS.small,
  },
  heroBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 12,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  badgePillText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#00D084',
  },
  imageWrap: {
    width: '100%',
    height: 260,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: 12,
  },
  detailProductImg: {
    width: '94%',
    height: '94%',
  },
  galleryDotsRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
  },
  galleryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  /* Header Title & Price Card */
  titleCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 18,
    marginBottom: 16,
    ...SHADOWS.small,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  starsGroup: {
    flexDirection: 'row',
    gap: 1,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '600',
  },
  productMainTitle: {
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -0.4,
    marginBottom: 4,
  },
  productSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 14,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  priceLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  priceValue: {
    fontSize: 22,
    fontWeight: '900',
  },
  quoteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    gap: 6,
  },
  quoteBtnText: {
    fontSize: 12,
    fontWeight: '800',
  },

  /* ROI Metrics Card */
  roiCard: {
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    ...SHADOWS.small,
  },
  roiHeaderTitle: {
    color: '#97CFC0',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 12,
    textAlign: 'center',
  },
  roiGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  roiCol: {
    flex: 1,
    alignItems: 'center',
  },
  roiVal: {
    color: '#00D084',
    fontSize: 18,
    fontWeight: '900',
  },
  roiLab: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  roiDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },

  /* 2x2 Specs Grid */
  grid2x2Specs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  specBox: {
    flex: 1,
    minWidth: '45%',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    ...SHADOWS.small,
  },
  specBoxVal: {
    fontSize: 16,
    fontWeight: '800',
  },
  specBoxSub: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginTop: 2,
  },

  /* Section Wrap */
  sectionWrap: {
    marginBottom: 16,
  },
  cardContainer: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    ...SHADOWS.small,
  },
  overviewText: {
    fontSize: 13,
    lineHeight: 20,
  },

  /* Key Advantages Grid */
  advantagesGrid: {
    gap: 10,
  },
  advantageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    gap: 12,
    ...SHADOWS.small,
  },
  advantageIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  advantageTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  advantageSub: {
    fontSize: 11,
    marginTop: 2,
  },

  /* Best For Grid */
  bestForGrid: {
    gap: 10,
  },
  bestForItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bestForText: {
    fontSize: 13,
    fontWeight: '700',
  },

  /* Technical Docs */
  docsList: {
    gap: 10,
  },
  docCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 18,
    borderWidth: 1,
    gap: 10,
    ...SHADOWS.small,
  },
  docIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docInfo: {
    flex: 1,
  },
  docTitle: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 3,
  },
  docBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pdfFormatBadge: {
    backgroundColor: 'rgba(0, 208, 132, 0.12)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  pdfFormatText: {
    color: '#00A86B',
    fontSize: 10,
    fontWeight: '800',
  },
  docMeta: {
    fontSize: 11,
  },
  docActions: {
    flexDirection: 'row',
    gap: 6,
  },
  docBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Grouped Specs Table */
  specsTable: {
    borderWidth: 1,
    borderRadius: 20,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  tableGroupHeader: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tableGroupTitle: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  tableLabel: {
    fontSize: 12,
    flex: 1,
  },
  tableVal: {
    fontSize: 12,
    fontWeight: '700',
    flex: 1,
    textAlign: 'right',
  },

  /* Warranty Card */
  warrantyCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    ...SHADOWS.small,
  },
  warrantyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  warrantyTextWrap: {
    flex: 1,
  },
  warrantyTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  warrantySub: {
    fontSize: 11,
    marginTop: 2,
  },

  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
  },

  /* Bottom Bar */
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    borderTopWidth: 1,
    ...SHADOWS.large,
  },
  bottomQtyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 2,
    flexShrink: 0,
  },
  bottomQtyBtn: {
    paddingHorizontal: 6,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomQtyText: {
    fontSize: 13,
    fontWeight: '900',
    minWidth: 16,
    textAlign: 'center',
  },
  qtyCardWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  qtyCardBtn: {
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyCardNum: {
    fontSize: 14,
    fontWeight: '800',
    minWidth: 16,
    textAlign: 'center',
  },
  cartBtn: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 14,
    gap: 4,
    overflow: 'hidden',
  },
  cartBtnText: {
    fontSize: 11.5,
    fontWeight: '800',
    flexShrink: 1,
  },
  buyBtn: {
    flex: 1.1,
    flexShrink: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 14,
    gap: 4,
    overflow: 'hidden',
  },
  buyBtnText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#FFFFFF',
    flexShrink: 1,
  },

  /* Same Category Compare Section Styles */
  sameCatHeaderRow: {
    marginBottom: 8,
  },
  sameCatCard: {
    width: 240,
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 6,
  },
  sameCatBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sameCatBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  sameCatTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  sameCatSub: {
    fontSize: 11,
    fontWeight: '500',
  },
  sameCatBtn: {
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  sameCatBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
});
