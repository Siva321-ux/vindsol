import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Image,
  ImageBackground,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

import { COLORS, FONTS, SIZES, SHADOWS } from '../theme/theme';
import { CATEGORIES, PRODUCTS, VCHP_MODELS, VINDSOL_BRAND_LOGO } from '../data/mockData';
import { useSaved } from '../context/SavedContext';
import { useTheme } from '../context/ThemeContext';

const DOMESTIC_HERO_IMG      = require('../../assets/domestic_monoblock_heatpump.png');
const COMMERCIAL_CARD_IMG    = require('../../assets/vchp_heatpump_1.jpg');
const POOL_CARD_IMG          = require('../../assets/vcsp_35kw_pool_1.jpg');
const SPA_CARD_IMG           = require('../../assets/vcsp_35kw_pool_2.jpg');
const THERMODYNAMIC_SOLAR_BG = require('../../assets/thermodynamic_solar_bg.png');

// ─── Compact Horizontal Product Card Component ─────────────────────────────
const HorizontalProductCard = ({ item, onPress, isVchp }) => {
  const { isSaved, toggleSave } = useSaved();
  const { colors } = useTheme();
  const pId       = item.id || item.model;
  const saved     = isSaved(pId);
  const name      = isVchp ? item.model : item.name;
  const capacity  = isVchp ? `${item.heatingCapacityKW} kW` : `${item.capacity} ${item.capacityUnit}`;
  const cop       = isVchp ? item.cop : item.cop;
  const price     = isVchp ? item.priceRange : item.price;
  const badge     = item.badge;
  const imgSource = item.image;

  return (
    <TouchableOpacity
      style={[styles.prodCard, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.88}
    >
      {/* Product Image Area with Layered Glass Effect */}
      <View style={[styles.prodImageWrap, { backgroundColor: colors.primarySurface }]}>
        {badge ? (
          <View style={[styles.prodBadge, { backgroundColor: colors.primary }]}>
            <Text style={styles.prodBadgeText}>{badge}</Text>
          </View>
        ) : null}

        <TouchableOpacity
          style={[styles.prodFavBtn, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
          onPress={() => toggleSave(item)}
        >
          <MaterialCommunityIcons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={18}
            color={colors.primary}
          />
        </TouchableOpacity>

        {imgSource ? (
          <Image source={imgSource} style={styles.prodRealImage} resizeMode="contain" />
        ) : (
          <View style={styles.prodImagePlaceholder}>
            <Text style={[styles.prodLogoText, { color: colors.primary }]}>VINDSOL</Text>
            <MaterialCommunityIcons name="heat-pump-outline" size={36} color={colors.primary} />
          </View>
        )}
      </View>

      {/* Content */}
      <View style={styles.prodContent}>
        <Text style={[styles.prodTitle, { color: colors.text }]} numberOfLines={1}>
          {name}
        </Text>
        <Text style={[styles.prodSub, { color: colors.textSecondary }]}>
          {capacity} · COP {cop}
        </Text>
        <Text style={[styles.prodPrice, { color: colors.primary }]}>{price}</Text>

        <View style={[styles.prodBtn, { backgroundColor: colors.primarySurface }]}>
          <Text style={[styles.prodBtnText, { color: colors.primary }]}>View Details →</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// ─── HomeScreen Component ────────────────────────────────────────────────────
export default function HomeScreen() {
  const navigation = useNavigation();
  const { colors, isDarkMode } = useTheme();
  const [selectedCat, setSelectedCat] = useState('all');
  const [search, setSearch]           = useState('');

  useFocusEffect(
    React.useCallback(() => {
      setSelectedCat('all');
    }, [])
  );

  const domesticProducts  = PRODUCTS.filter(p => p.category === 'domestic');
  const commercialModels  = VCHP_MODELS;

  const allSearchableItems = [
    ...PRODUCTS.map(p => ({ ...p, isVchp: false })),
    ...VCHP_MODELS.map(m => ({ ...m, id: m.id || m.model, name: m.model, isVchp: true })),
  ];

  const searchResults = search.trim()
    ? allSearchableItems.filter(item => {
        const q = search.toLowerCase().trim();
        return (
          (item.name || item.model || '').toLowerCase().includes(q) ||
          (item.description || item.badge || '').toLowerCase().includes(q) ||
          (item.category || '').toLowerCase().includes(q)
        );
      })
    : [];

  const handleSearchSubmit = () => {
    if (search.trim()) {
      navigation.navigate('ProductsTab', {
        screen: 'ProductsScreen',
        params: { searchQuery: search.trim() },
      });
    }
  };

  // Dynamic Greeting
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good Morning';
    if (hours < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ── 1. Top Navigation Bar ── */}
        <View style={[styles.headerBar, { backgroundColor: colors.headerBg }]}>
          <TouchableOpacity
            style={[styles.headerBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('ProfileTab', { screen: 'Settings' })}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons name="view-grid-outline" size={20} color={colors.text} />
          </TouchableOpacity>

          <View style={styles.brandRow}>
            <Image source={VINDSOL_BRAND_LOGO} style={styles.headerBrandLogo} resizeMode="contain" />
          </View>

          <TouchableOpacity
            style={[styles.headerBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('ProfileTab')}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons name="account-outline" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* ── 2. Premium Hero Area & Greeting ── */}
        <View style={styles.heroGreetingArea}>
          <Text style={[styles.greetingLabel, { color: colors.textSecondary }]}>
            {getGreeting()}
          </Text>
          <Text style={[styles.heroHeading, { color: colors.text }]}>
            Find the right heating solution for your property
          </Text>

          {/* Integrated Premium Search Bar */}
          <View style={[styles.searchWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <TouchableOpacity onPress={handleSearchSubmit}>
              <MaterialCommunityIcons name="magnify" size={22} color={colors.primary} />
            </TouchableOpacity>
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Search products, capacity, COP, model..."
              placeholderTextColor={colors.textLight}
              value={search}
              onChangeText={setSearch}
              onSubmitEditing={handleSearchSubmit}
              returnKeyType="search"
            />
            {search.length > 0 ? (
              <TouchableOpacity onPress={() => setSearch('')}>
                <MaterialCommunityIcons name="close-circle" size={18} color={colors.textLight} />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        {/* ── 3. Search Results Overlay (If user is typing) ── */}
        {search.trim().length > 0 ? (
          <View style={styles.sectionRow}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Search Results ({searchResults.length})
              </Text>
            </View>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={searchResults}
              keyExtractor={i => i.id || i.model}
              contentContainerStyle={styles.rowList}
              renderItem={({ item }) => (
                <HorizontalProductCard
                  item={item}
                  isVchp={item.isVchp}
                  onPress={() => navigation.navigate('ProductDetail', { product: item })}
                />
              )}
            />
          </View>
        ) : null}

        {/* ── 4. AIR SOURCE HEAT PUMP Section (Visual Hierarchy) ── */}
        <View style={styles.sectionPadding}>
          {/* Section Header with Dot Indicator & Clean Spacing */}
          <View style={styles.sectionTitleRow}>
            <View style={[styles.sectionDot, { backgroundColor: colors.primary }]} />
            <Text style={[styles.sectionTitleText, { color: colors.text }]}>
              Air Source Heat Pumps
            </Text>
          </View>

          {/* ── Primary Hero Product Card (Domestic) ── */}
          <TouchableOpacity
            style={[styles.primaryHeroCard, { backgroundColor: colors.card, borderColor: isDarkMode ? 'rgba(0, 208, 132, 0.25)' : colors.border }]}
            onPress={() => navigation.navigate('ProductsTab', { screen: 'ProductsScreen', params: { category: 'domestic' } })}
            activeOpacity={0.88}
          >
            {/* Card Badge */}
            <View style={styles.heroBadgeRow}>
              <View style={[styles.pillBadge, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="star-outline" size={14} color={colors.primary} />
                <Text style={[styles.pillBadgeText, { color: colors.primary }]}>FEATURED SOLUTION</Text>
              </View>
              <Text style={[styles.heroSpecTag, { color: colors.textSecondary }]}>Max 55°C · Inverter</Text>
            </View>

            {/* Split Content + Product Render */}
            <View style={styles.heroCardContentRow}>
              <View style={styles.heroLeftCol}>
                <Text style={[styles.heroCardTitle, { color: colors.text }]}>
                  Domestic Heat Pumps
                </Text>
                <Text style={[styles.heroCardSub, { color: colors.textSecondary }]}>
                  Ultra-quiet inverter hot water system for 1–5 bedroom residential properties.
                </Text>

                <View style={[styles.heroCtaBtn, { backgroundColor: colors.primary }]}>
                  <Text style={styles.heroCtaBtnText}>Explore Domestic Range →</Text>
                </View>
              </View>

              <View style={styles.heroRightImageWrap}>
                <Image source={DOMESTIC_HERO_IMG} style={styles.heroProductImage} resizeMode="contain" />
              </View>
            </View>
          </TouchableOpacity>

          {/* ── Secondary Product Category Grid (3 Cards) ── */}
          <View style={styles.secondaryGridRow}>
            {/* Card 1: Commercial */}
            <TouchableOpacity
              style={[styles.secondaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProductsTab', { screen: 'ProductsScreen', params: { category: 'commercial' } })}
              activeOpacity={0.88}
            >
              <View style={styles.secCardImageWrap}>
                <Image source={COMMERCIAL_CARD_IMG} style={styles.secCardImage} resizeMode="cover" />
                <View style={styles.secCardOverlay} />
              </View>

              <View style={styles.secCardContent}>
                <Text style={[styles.secCardTitle, { color: colors.text }]}>Commercial VCHP</Text>
                <Text style={[styles.secCardSub, { color: colors.textSecondary }]}>Multi-unit high capacity</Text>
                <Text style={[styles.secCardLink, { color: colors.primary }]}>View Series →</Text>
              </View>
            </TouchableOpacity>

            {/* Card 2: Swimming Pool */}
            <TouchableOpacity
              style={[styles.secondaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProductsTab', { screen: 'ProductsScreen', params: { category: 'swimming-pool' } })}
              activeOpacity={0.88}
            >
              <View style={styles.secCardImageWrap}>
                <Image source={POOL_CARD_IMG} style={styles.secCardImage} resizeMode="cover" />
                <View style={styles.secCardOverlay} />
              </View>

              <View style={styles.secCardContent}>
                <Text style={[styles.secCardTitle, { color: colors.text }]}>Swimming Pool</Text>
                <Text style={[styles.secCardSub, { color: colors.textSecondary }]}>Save up to 70% energy</Text>
                <Text style={[styles.secCardLink, { color: colors.primary }]}>View Series →</Text>
              </View>
            </TouchableOpacity>

            {/* Card 3: Spa Pool */}
            <TouchableOpacity
              style={[styles.secondaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProductsTab', { screen: 'ProductsScreen', params: { category: 'spa-pool' } })}
              activeOpacity={0.88}
            >
              <View style={styles.secCardImageWrap}>
                <Image source={SPA_CARD_IMG} style={styles.secCardImage} resizeMode="cover" />
                <View style={styles.secCardOverlay} />
              </View>

              <View style={styles.secCardContent}>
                <Text style={[styles.secCardTitle, { color: colors.text }]}>Spa Pool</Text>
                <Text style={[styles.secCardSub, { color: colors.textSecondary }]}>Compact hydro-heating</Text>
                <Text style={[styles.secCardLink, { color: colors.primary }]}>View Series →</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── 5. THERMODYNAMIC SOLAR Section (Premium Dark Glass Banner) ── */}
        <View style={styles.sectionPadding}>
          <View style={styles.sectionTitleRow}>
            <View style={[styles.sectionDot, { backgroundColor: colors.primary }]} />
            <Text style={[styles.sectionTitleText, { color: colors.text }]}>
              Thermodynamic Solar
            </Text>
          </View>

          <ImageBackground
            source={THERMODYNAMIC_SOLAR_BG}
            style={[styles.solarGlassHeroCard, { borderColor: isDarkMode ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)' }]}
            imageStyle={styles.solarHeroBgImg}
            resizeMode="cover"
          >
            <View style={styles.solarGlassOverlay}>
              <View style={styles.solarStatPill}>
                <MaterialCommunityIcons name="weather-sunny" size={14} color="#00D084" />
                <Text style={styles.solarStatText}>95% ENERGY EFFICIENCY</Text>
              </View>

              <Text style={styles.solarMainHeader}>
                Thermodynamic Solar Systems
              </Text>
              <Text style={styles.solarMainSub}>
                Continuous 24/7 solar-thermal collection designed for all weather & freezing conditions.
              </Text>

              <TouchableOpacity
                style={[styles.solarPrimaryCta, { backgroundColor: colors.primary }]}
                onPress={() => navigation.navigate('ProductsTab', { screen: 'ProductsScreen', params: { category: 'solar' } })}
                activeOpacity={0.88}
              >
                <Text style={styles.solarPrimaryCtaText}>Explore Systems →</Text>
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </View>

        {/* ── 6. Custom Installation Sizing Banner ── */}
        <View style={styles.sectionPadding}>
          <View
            style={[
              styles.customSizingBox,
              {
                backgroundColor: colors.card,
                borderColor: isDarkMode ? 'rgba(0, 208, 132, 0.3)' : colors.border,
              },
            ]}
          >
            <View style={styles.sizingLeftWrap}>
              <View style={[styles.sizingIconBox, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="calculator-variant-outline" size={24} color={colors.primary} />
              </View>

              <View style={styles.sizingTextWrap}>
                <Text style={[styles.sizingTitle, { color: colors.text }]}>
                  Need custom installation sizing?
                </Text>
                <Text style={[styles.sizingSub, { color: colors.textSecondary }]}>
                  Calculate required kW using official VindSol sizing formulas.
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.sizingBtn, { backgroundColor: colors.primary }]}
              onPress={() => navigation.navigate('CalculatorScreen')}
              activeOpacity={0.88}
            >
              <Text style={styles.sizingBtnText}>Use Sizing Tool →</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── 7. Commercial Series Carousel ── */}
        <View style={styles.sectionRow}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Commercial VCHP Series</Text>
            <TouchableOpacity onPress={() => navigation.navigate('ProductsTab')}>
              <Text style={[styles.seeAllText, { color: colors.primary }]}>See All →</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={commercialModels}
            keyExtractor={i => i.id}
            contentContainerStyle={styles.rowList}
            renderItem={({ item }) => (
              <HorizontalProductCard
                item={item}
                isVchp={true}
                onPress={() => navigation.navigate('ProductDetail', { product: item })}
              />
            )}
          />
        </View>

        {/* ── 8. Domestic Series Carousel ── */}
        <View style={styles.sectionRow}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Domestic Series</Text>
            <TouchableOpacity onPress={() => navigation.navigate('ProductsTab')}>
              <Text style={[styles.seeAllText, { color: colors.primary }]}>See All →</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={domesticProducts}
            keyExtractor={i => i.id}
            contentContainerStyle={styles.rowList}
            renderItem={({ item }) => (
              <HorizontalProductCard
                item={item}
                isVchp={false}
                onPress={() => navigation.navigate('ProductDetail', { product: item })}
              />
            )}
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },

  /* ── 1. Top Navigation Bar ── */
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
  },
  headerBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerBrandLogo: {
    width: 135,
    height: 32,
  },

  /* ── 2. Hero Greeting & Search Bar ── */
  heroGreetingArea: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 18,
  },
  greetingLabel: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  heroHeading: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
    marginBottom: 16,
    letterSpacing: -0.3,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },

  /* ── Section Padding & Header Design System ── */
  sectionPadding: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  sectionTitleText: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  /* ── Primary Hero Product Card ── */
  primaryHeroCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    marginBottom: 14,
    shadowColor: 'rgba(0,0,0,0.08)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 3,
  },
  heroBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  pillBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  pillBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  heroSpecTag: {
    fontSize: 11,
    fontWeight: '600',
  },
  heroCardContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroLeftCol: {
    flex: 1,
    paddingRight: 10,
  },
  heroCardTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  heroCardSub: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 18,
    marginBottom: 16,
  },
  heroCtaBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 16,
  },
  heroCtaBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroRightImageWrap: {
    width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroProductImage: {
    width: '100%',
    height: '100%',
  },

  /* ── Secondary Cards Grid ── */
  secondaryGridRow: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryCard: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  secCardImageWrap: {
    height: 80,
    position: 'relative',
    backgroundColor: '#0D1713',
  },
  secCardImage: {
    width: '100%',
    height: '100%',
    opacity: 0.85,
  },
  secCardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
  },
  secCardContent: {
    padding: 12,
  },
  secCardTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  secCardSub: {
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 14,
    marginBottom: 8,
  },
  secCardLink: {
    fontSize: 11,
    fontWeight: '700',
  },

  /* ── 5. Thermodynamic Solar Glass Hero ── */
  solarGlassHeroCard: {
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    minHeight: 185,
  },
  solarHeroBgImg: {
    borderRadius: 24,
    opacity: 0.65,
  },
  solarGlassOverlay: {
    padding: 22,
    backgroundColor: 'rgba(8, 25, 18, 0.75)',
    flex: 1,
    justifyContent: 'center',
  },
  solarStatPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(0, 208, 132, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(0, 208, 132, 0.3)',
    marginBottom: 10,
  },
  solarStatText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#00D084',
    letterSpacing: 0.8,
  },
  solarMainHeader: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  solarMainSub: {
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.88)',
    lineHeight: 18,
    marginBottom: 16,
  },
  solarPrimaryCta: {
    alignSelf: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 16,
  },
  solarPrimaryCtaText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  /* ── 6. Custom Installation Sizing Banner ── */
  customSizingBox: {
    flexDirection: 'column',
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
    gap: 14,
  },
  sizingLeftWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sizingIconBox: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizingTextWrap: {
    flex: 1,
  },
  sizingTitle: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 19,
    marginBottom: 2,
  },
  sizingSub: {
    fontSize: 11,
    fontWeight: '500',
    lineHeight: 15,
  },
  sizingBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 16,
  },
  sizingBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  /* ── 7 & 8. Section Carousels ── */
  sectionRow: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '700',
  },
  rowList: {
    paddingHorizontal: 20,
    gap: 14,
  },

  /* ── Compact Product Card ── */
  prodCard: {
    width: 215,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    elevation: 2,
  },
  prodImageWrap: {
    height: 120,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  prodBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    zIndex: 2,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  prodBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  prodFavBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 2,
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  prodRealImage: {
    width: '100%',
    height: '100%',
  },
  prodImagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  prodLogoText: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 4,
  },
  prodContent: {
    padding: 14,
  },
  prodTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 3,
  },
  prodSub: {
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 6,
  },
  prodPrice: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 10,
  },
  prodBtn: {
    paddingVertical: 8,
    borderRadius: 14,
    alignItems: 'center',
  },
  prodBtnText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
