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
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS, FONTS, SIZES, SHADOWS } from '../theme/theme';
import { CATEGORIES, PRODUCTS, VCHP_MODELS, VINDSOL_BRAND_LOGO } from '../data/mockData';
import { useSaved } from '../context/SavedContext';
import { useTheme } from '../context/ThemeContext';
import { FloatingCompareBar } from '../components';


const HERO_BANNER_IMG        = require('../../assets/hero_heatpump_banner.jpg');
const DOMESTIC_HERO_IMG      = require('../../assets/domestic_hero_product.jpg');
const COMMERCIAL_CARD_IMG    = require('../../assets/vchp_heatpump_1.jpg');
const POOL_CARD_IMG          = require('../../assets/vcsp_35kw_pool_1.jpg');
const SPA_CARD_IMG           = require('../../assets/vcsp_35kw_pool_2.jpg');
const THERMODYNAMIC_SOLAR_BG = require('../../assets/thermodynamic_solar_bg.png');

const CATEGORY_PILLS = [
  { id: 'domestic', label: 'Domestic', category: 'domestic' },
  { id: 'commercial', label: 'Commercial', category: 'commercial' },
  { id: 'pool', label: 'Pool', category: 'swimming-pool' },
  { id: 'industrial', label: 'Industrial', category: 'industrial' },
  { id: 'high-temp', label: 'High Temp', category: 'high-temp' },
];

// ─── Horizontal Product Card Component ─────────────────────────────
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
      {/* Product Image Area */}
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
  const insets = useSafeAreaInsets();
  const [selectedCat, setSelectedCat] = useState('domestic');
  const [search, setSearch]           = useState('');

  useFocusEffect(
    React.useCallback(() => {
      setSelectedCat('domestic');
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

  const handleCategoryPress = (catId, catCategory) => {
    setSelectedCat(catId);
    navigation.navigate('ProductsTab', {
      screen: 'ProductsScreen',
      params: { category: catCategory },
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ── 1. Top Navigation Bar matching Mockup ── */}
        <View style={[styles.headerBar, { backgroundColor: colors.background, paddingTop: Math.max(insets.top + 8, 28) }]}>
          <View style={styles.headerLeftGroup}>
            <TouchableOpacity
              style={[styles.avatarWrap, { backgroundColor: colors.card, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' }]}
              onPress={() => navigation.navigate('ProfileTab', { screen: 'ProfileScreen' })}
              activeOpacity={0.85}
            >
              <MaterialCommunityIcons name="account-outline" size={22} color={colors.text} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.headerGridBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProfileTab', { screen: 'Settings' })}
              activeOpacity={0.85}
            >
              <MaterialCommunityIcons name="view-grid-outline" size={19} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Centered VindSol Brand Logo */}
          <Image
            source={require('../../assets/vindsol_brand_logo.png')}
            style={{ width: 120, height: 34 }}
            resizeMode="contain"
          />

          <View style={styles.headerRightGroup}>
            <TouchableOpacity
              style={[styles.headerBellBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProfileTab', { screen: 'Notifications' })}
              activeOpacity={0.85}
            >
              <MaterialCommunityIcons name="bell-outline" size={20} color={colors.text} />
              <View style={styles.bellBadgeDot} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── 2. Hero Banner "Discover Your Perfect Heating Solution" ── */}
        <View style={styles.heroContainer}>
          <View style={[styles.heroCardBg, { backgroundColor: isDarkMode ? '#131F19' : '#F5F7F6' }]}>
            <View style={styles.heroTextCol}>
              <Text style={styles.heroTagText}>Discover</Text>
              <Text style={[styles.heroTitleText, { color: colors.text }]}>
                Your Perfect{'\n'}Heating Solution
              </Text>
              <Text style={[styles.heroSubText, { color: colors.textSecondary }]}>
                Efficient. Reliable. Sustainable.
              </Text>
            </View>

            <View style={styles.heroImageWrap}>
              <Image source={HERO_BANNER_IMG} style={styles.heroBannerImage} resizeMode="cover" />
            </View>
          </View>

          {/* Integrated Search Input matching Mockup */}
          <View style={[styles.heroSearchContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <TouchableOpacity onPress={handleSearchSubmit}>
              <MaterialCommunityIcons name="magnify" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
            <TextInput
              style={[styles.heroSearchInput, { color: colors.text }]}
              placeholder="Search products, models, capacity..."
              placeholderTextColor={colors.textLight || '#94A3B8'}
              value={search}
              onChangeText={setSearch}
              onSubmitEditing={handleSearchSubmit}
              returnKeyType="search"
            />
            {search.length > 0 ? (
              <TouchableOpacity onPress={() => setSearch('')}>
                <MaterialCommunityIcons name="close-circle" size={18} color={colors.textLight} />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={handleSearchSubmit}>
                <MaterialCommunityIcons name="tune-variant" size={18} color={colors.primary} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* ── 3. Category Filter Pills Row ── */}
        <View style={styles.pillsRowPadding}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillsScroll}>
            {CATEGORY_PILLS.map((pill) => {
              const isSelected = selectedCat === pill.id;
              return (
                <TouchableOpacity
                  key={pill.id}
                  style={[
                    styles.pillBtn,
                    isSelected
                      ? { backgroundColor: isDarkMode ? '#00D084' : '#1C1E21' }
                      : { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 },
                  ]}
                  onPress={() => handleCategoryPress(pill.id, pill.category)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.pillBtnText,
                      isSelected
                        ? { color: isDarkMode ? '#0B1D16' : '#FFFFFF', fontWeight: '700' }
                        : { color: colors.text, fontWeight: '500' },
                    ]}
                  >
                    {pill.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>


        {/* Search Results Overlay (If User Types) */}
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

        {/* ── 4. Featured Card (Domestic Heat Pumps) ── */}
        <View style={styles.sectionPadding}>
          <TouchableOpacity
            style={[
              styles.featuredCard,
              {
                backgroundColor: isDarkMode ? '#111A16' : '#F7FAF8',
                borderColor: isDarkMode ? 'rgba(0, 208, 132, 0.25)' : 'rgba(0, 168, 107, 0.15)',
              },
            ]}
            onPress={() => navigation.navigate('ProductsTab', { screen: 'ProductsScreen', params: { category: 'domestic' } })}
            activeOpacity={0.9}
          >
            <View style={styles.featuredLeftCol}>
              <View style={[styles.featuredBadgePill, { backgroundColor: 'rgba(0, 208, 132, 0.15)' }]}>
                <MaterialCommunityIcons name="star-outline" size={13} color="#00A86B" />
                <Text style={styles.featuredBadgeText}>FEATURED</Text>
              </View>

              <Text style={[styles.featuredTitle, { color: colors.text }]}>
                Domestic Heat Pumps
              </Text>
              <Text style={[styles.featuredSub, { color: colors.textSecondary }]}>
                Ultra-quiet inverter hot water system for 1–5 bedroom homes.
              </Text>

              <View style={[styles.featuredCtaBtn, { backgroundColor: isDarkMode ? '#00D084' : '#1C1E21' }]}>
                <Text style={[styles.featuredCtaText, { color: isDarkMode ? '#0B1D16' : '#FFFFFF' }]}>
                  Explore Domestic Range →
                </Text>
              </View>
            </View>

            <View style={styles.featuredRightImgWrap}>
              <Image source={DOMESTIC_HERO_IMG} style={styles.featuredImg} resizeMode="contain" />
            </View>
          </TouchableOpacity>
        </View>

        {/* ── 5. Explore Our Solutions Section ── */}
        <View style={styles.sectionPadding}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionHeadingTitle, { color: colors.text }]}>Explore Our Solutions</Text>
            <TouchableOpacity onPress={() => navigation.navigate('ProductsTab')}>
              <Text style={[styles.viewAllLink, { color: colors.primary }]}>View all →</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.solutionsScroll}>
            {/* Card 1: Commercial */}
            <TouchableOpacity
              style={[styles.solutionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProductsTab', { screen: 'ProductsScreen', params: { category: 'commercial' } })}
              activeOpacity={0.88}
            >
              <View style={styles.solutionImgWrap}>
                <Image source={COMMERCIAL_CARD_IMG} style={styles.solutionImg} resizeMode="cover" />
                <TouchableOpacity style={styles.infoBadgeBtn}>
                  <MaterialCommunityIcons name="information-variant" size={14} color="#64748B" />
                </TouchableOpacity>
              </View>
              <View style={styles.solutionContent}>
                <Text style={[styles.solutionTitle, { color: colors.text }]} numberOfLines={1}>
                  Commercial VCHP Series
                </Text>
                <Text style={[styles.solutionSub, { color: colors.textSecondary }]} numberOfLines={1}>
                  Multi-unit high capacity systems
                </Text>
                <Text style={[styles.solutionLink, { color: colors.primary }]}>View Series →</Text>
              </View>
            </TouchableOpacity>

            {/* Card 2: Swimming Pool */}
            <TouchableOpacity
              style={[styles.solutionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProductsTab', { screen: 'ProductsScreen', params: { category: 'swimming-pool' } })}
              activeOpacity={0.88}
            >
              <View style={styles.solutionImgWrap}>
                <Image source={POOL_CARD_IMG} style={styles.solutionImg} resizeMode="cover" />
                <TouchableOpacity style={styles.infoBadgeBtn}>
                  <MaterialCommunityIcons name="information-variant" size={14} color="#64748B" />
                </TouchableOpacity>
              </View>
              <View style={styles.solutionContent}>
                <Text style={[styles.solutionTitle, { color: colors.text }]} numberOfLines={1}>
                  Swimming Pool Heat Pumps
                </Text>
                <Text style={[styles.solutionSub, { color: colors.textSecondary }]} numberOfLines={1}>
                  Save up to 70% energy
                </Text>
                <Text style={[styles.solutionLink, { color: colors.primary }]}>View Series →</Text>
              </View>
            </TouchableOpacity>

            {/* Card 3: Spa Pool */}
            <TouchableOpacity
              style={[styles.solutionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProductsTab', { screen: 'ProductsScreen', params: { category: 'spa-pool' } })}
              activeOpacity={0.88}
            >
              <View style={styles.solutionImgWrap}>
                <Image source={SPA_CARD_IMG} style={styles.solutionImg} resizeMode="cover" />
                <TouchableOpacity style={styles.infoBadgeBtn}>
                  <MaterialCommunityIcons name="information-variant" size={14} color="#64748B" />
                </TouchableOpacity>
              </View>
              <View style={styles.solutionContent}>
                <Text style={[styles.solutionTitle, { color: colors.text }]} numberOfLines={1}>
                  Spa Pool Heat Pumps
                </Text>
                <Text style={[styles.solutionSub, { color: colors.textSecondary }]} numberOfLines={1}>
                  Compact hydro-heating solutions
                </Text>
                <Text style={[styles.solutionLink, { color: colors.primary }]}>View Series →</Text>
              </View>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* ── 6. Recommended For You Section ── */}
        <View style={styles.sectionPadding}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionHeadingTitle, { color: colors.text }]}>Recommended For You</Text>
            <TouchableOpacity onPress={() => navigation.navigate('ProductsTab')}>
              <Text style={[styles.viewAllLink, { color: colors.primary }]}>See all →</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.recommendedGridRow}>
            {/* Rec Card 1 */}
            <TouchableOpacity
              style={[styles.recCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProductDetail', { product: VCHP_MODELS[0] })}
              activeOpacity={0.88}
            >
              <View style={styles.recLeftCol}>
                <View style={styles.recHeaderWrap}>
                  <View style={[styles.recIconCircle, { backgroundColor: colors.primarySurface }]}>
                    <MaterialCommunityIcons name="home-outline" size={16} color={colors.primary} />
                  </View>
                  <Text style={[styles.recPropLabel, { color: colors.textSecondary }]}>For Your Villa</Text>
                </View>

                <Text style={[styles.recModelSub, { color: colors.textSecondary }]}>Recommended</Text>
                <Text style={[styles.recModelName, { color: colors.text }]}>VCHP-17</Text>

                <View style={[styles.matchBadge, { backgroundColor: 'rgba(0, 208, 132, 0.12)' }]}>
                  <MaterialCommunityIcons name="creation" size={11} color="#00A86B" />
                  <Text style={styles.matchBadgeText}>98% Match</Text>
                </View>
              </View>

              <View style={styles.recRightImgWrap}>
                <Image source={COMMERCIAL_CARD_IMG} style={styles.recImg} resizeMode="contain" />
              </View>
            </TouchableOpacity>

            {/* Rec Card 2 */}
            <TouchableOpacity
              style={[styles.recCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProductDetail', { product: VCHP_MODELS[2] })}
              activeOpacity={0.88}
            >
              <View style={styles.recLeftCol}>
                <View style={styles.recHeaderWrap}>
                  <View style={[styles.recIconCircle, { backgroundColor: colors.primarySurface }]}>
                    <MaterialCommunityIcons name="office-building-outline" size={16} color={colors.primary} />
                  </View>
                  <Text style={[styles.recPropLabel, { color: colors.textSecondary }]}>For Apartment</Text>
                </View>

                <Text style={[styles.recModelSub, { color: colors.textSecondary }]}>Recommended</Text>
                <Text style={[styles.recModelName, { color: colors.text }]}>VCHP-100</Text>

                <View style={[styles.matchBadge, { backgroundColor: 'rgba(0, 208, 132, 0.12)' }]}>
                  <MaterialCommunityIcons name="creation" size={11} color="#00A86B" />
                  <Text style={styles.matchBadgeText}>98% Match</Text>
                </View>
              </View>

              <View style={styles.recRightImgWrap}>
                <Image source={DOMESTIC_HERO_IMG} style={styles.recImg} resizeMode="contain" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── 7. Expert Engineer Support CTA Card ("Talk to an Engineer") ── */}
        <View style={styles.sectionPadding}>
          <TouchableOpacity
            style={{
              backgroundColor: isDarkMode ? '#13211B' : '#EDF7F2',
              borderColor: isDarkMode ? 'rgba(0, 208, 132, 0.25)' : 'rgba(0, 168, 107, 0.2)',
              borderRadius: 24,
              borderWidth: 1,
              padding: 18,
            }}
            onPress={() => navigation.navigate('ServicesTab', { screen: 'ServiceBookingScreen' })}
            activeOpacity={0.9}
          >
            {/* Top Text Content */}
            <View style={{ marginBottom: 14 }}>
              <Text style={{ color: colors.text, fontSize: 16, fontWeight: '800', lineHeight: 22 }}>
                Need help choosing the right system?
              </Text>
              <Text style={{ color: colors.textSecondary, fontSize: 12.5, marginTop: 4 }}>
                Talk to our certified heating & thermodynamic experts.
              </Text>
            </View>

            {/* Bottom Row: Icon on Left, Button on Right */}
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="headset" size={22} color="#FFFFFF" />
              </View>

              <View style={{ backgroundColor: colors.primary, paddingHorizontal: 18, paddingVertical: 11, borderRadius: 16, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '800' }}>Talk to an Engineer →</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* ── 8. Thermodynamic Solar Glass Hero ── */}
        <View style={styles.sectionPadding}>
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

        {/* ── 9. Custom Sizing Tool Banner ── */}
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
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 110,
  },

  /* ── 1. Top Header ── */
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 12,
  },
  headerLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#00A86B',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  headerGridBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  headerRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerBellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    position: 'relative',
  },
  bellBadgeDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#00A86B',
  },

  /* ── 2. Hero Banner ── */
  heroContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  heroCardBg: {
    borderRadius: 24,
    padding: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 170,
    overflow: 'hidden',
    position: 'relative',
  },
  heroTextCol: {
    flex: 1,
    paddingRight: 10,
    zIndex: 2,
  },
  heroTagText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#00A86B',
    marginBottom: 4,
    fontStyle: 'italic',
  },
  heroTitleText: {
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
    letterSpacing: -0.4,
    marginBottom: 8,
  },
  heroSubText: {
    fontSize: 12,
    fontWeight: '500',
  },
  heroImageWrap: {
    width: 140,
    height: 140,
    borderRadius: 18,
    overflow: 'hidden',
  },
  heroBannerImage: {
    width: '100%',
    height: '100%',
  },
  heroSearchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    gap: 10,
    marginTop: -20,
    marginHorizontal: 10,
    shadowColor: 'rgba(0, 0, 0, 0.08)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  heroSearchInput: {
    flex: 1,
    fontSize: 13.5,
    paddingVertical: 0,
  },

  /* ── 3. Pills Row ── */
  pillsRowPadding: {
    marginBottom: 20,
  },
  pillsScroll: {
    paddingHorizontal: 20,
    gap: 10,
  },
  pillBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillBtnText: {
    fontSize: 13,
  },

  /* ── 4. Featured Card ── */
  sectionPadding: {
    paddingHorizontal: 20,
    marginBottom: 22,
  },
  featuredCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: 'rgba(0, 0, 0, 0.06)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  featuredLeftCol: {
    flex: 1,
    paddingRight: 10,
  },
  featuredBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  featuredBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#00A86B',
    letterSpacing: 0.6,
  },
  featuredTitle: {
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginBottom: 6,
  },
  featuredSub: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 17,
    marginBottom: 14,
  },
  featuredCtaBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  featuredCtaText: {
    fontSize: 12,
    fontWeight: '700',
  },
  featuredRightImgWrap: {
    width: 100,
    height: 100,
  },
  featuredImg: {
    width: '100%',
    height: '100%',
  },

  /* ── 5. Explore Our Solutions Section ── */
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionHeadingTitle: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  viewAllLink: {
    fontSize: 13,
    fontWeight: '700',
  },
  solutionsScroll: {
    gap: 12,
  },
  solutionCard: {
    width: 175,
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  solutionImgWrap: {
    height: 105,
    position: 'relative',
    backgroundColor: '#0D1713',
  },
  solutionImg: {
    width: '100%',
    height: '100%',
  },
  infoBadgeBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  solutionContent: {
    padding: 12,
  },
  solutionTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  solutionSub: {
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 8,
  },
  solutionLink: {
    fontSize: 11.5,
    fontWeight: '700',
  },

  /* ── 6. Recommended For You Section ── */
  recommendedGridRow: {
    flexDirection: 'row',
    gap: 12,
  },
  recCard: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recLeftCol: {
    flex: 1,
  },
  recHeaderWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  recIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recPropLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
  recModelSub: {
    fontSize: 10,
    fontWeight: '500',
  },
  recModelName: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 6,
  },
  matchBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  matchBadgeText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#00A86B',
  },
  recRightImgWrap: {
    width: 54,
    height: 54,
  },
  recImg: {
    width: '100%',
    height: '100%',
  },

  /* ── 7. Expert Engineer Banner ── */
  engineerBanner: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  engineerAvatarWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#00A86B',
  },
  engineerAvatarImg: {
    width: '100%',
    height: '100%',
  },
  engineerTextWrap: {
    flex: 1,
  },
  engineerTitle: {
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 17,
    marginBottom: 2,
  },
  engineerSub: {
    fontSize: 11,
    fontWeight: '500',
  },
  engineerCtaBtn: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 16,
  },
  engineerCtaText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  /* ── 8. Thermodynamic Solar Glass Hero ── */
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

  /* ── 9. Custom Installation Sizing Banner ── */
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

  /* ── Shared Search Overlay & Card Styles ── */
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
  rowList: {
    paddingHorizontal: 20,
    gap: 14,
  },

  /* Compact Product Card */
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
