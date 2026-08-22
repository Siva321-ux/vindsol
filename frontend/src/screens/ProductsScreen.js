import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
  Modal,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PRODUCTS, VCHP_MODELS, CATEGORIES } from '../data/mockData';
import { useSaved } from '../context/SavedContext';
import { useTheme } from '../context/ThemeContext';
import { useCompare } from '../context/CompareContext';
import { useCart } from '../context/CartContext';
import { FloatingSizingBadge, FloatingCompareBar } from '../components';
const HERO_BANNER_IMG     = require('../../assets/hero_heatpump_banner.jpg');
const POOL_CARD_IMG       = require('../../assets/vcsp_35kw_pool_1.jpg');
const COMMERCIAL_IMG      = require('../../assets/vchp_heatpump_1.jpg');
const DOMESTIC_IMG        = require('../../assets/domestic_hero_product.jpg');
const LUXURY_VILLA_IMG    = require('../../assets/luxury_villa_project.jpg');
const SWIMMING_RESORT_IMG = require('../../assets/swimming_resort_project.jpg');
const VCHP_17_REC_IMG     = require('../../assets/vchp_17_rec.jpg');
const VCHP_100_REC_IMG    = require('../../assets/vchp_100_rec.jpg');
const VCHP_250_REC_IMG    = require('../../assets/vchp_250_rec.jpg');
const COMPARE_BANNER_BG   = require('../../assets/compare_banner_bg.jpg');

const CATEGORY_PILLS = [
  { id: 'all',         label: 'All' },
  { id: 'all-in-one',  label: 'All in One' },
  { id: 'domestic',    label: 'Domestic' },
  { id: 'commercial',  label: 'Commercial' },
  { id: 'swimming-pool', label: 'Pool' },
  { id: 'industrial',  label: 'Industrial' },
  { id: 'high-temp',   label: 'High Temp' },
];

const QUICK_FILTERS = [
  'Most Efficient',
  'Popular',
  'Newest',
  'Highest COP',
  'Capacity',
];



const INSTALLED_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Luxury Villa, Erode',
    system: 'VCHP-17 Installed',
    savings: '35% Energy Savings',
    icon: 'home-city-outline',
    image: LUXURY_VILLA_IMG,
  },
  {
    id: 'proj-2',
    title: 'Swimming Resort, Ooty',
    system: 'VCSP-35 Installed',
    savings: '70% Energy Savings',
    icon: 'pool',
    image: SWIMMING_RESORT_IMG,
  },
];

export default function ProductsScreen({ route }) {
  const navigation = useNavigation();
  const { isSaved, toggleSave } = useSaved();
  const { colors, isDarkMode } = useTheme();
  const { setCompareProducts, activeCompareItems } = useCompare();
  const { cartCount } = useCart();
  const insets = useSafeAreaInsets();

  const initialCategory = route?.params?.category || 'all';
  const initialSearch   = route?.params?.searchQuery || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [activeFilter, setActiveFilter]         = useState('Most Efficient');
  const [searchQuery, setSearchQuery]           = useState(initialSearch);
  const [aiModalVisible, setAiModalVisible]     = useState(false);
  const [selectedProduct, setSelectedProduct]   = useState(null);

  useFocusEffect(
    React.useCallback(() => {
      if (route?.params?.category) {
        setSelectedCategory(route.params.category);
      }
      if (route?.params?.searchQuery) {
        setSearchQuery(route.params.searchQuery);
      }
    }, [route?.params?.category, route?.params?.searchQuery])
  );

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCat = selectedCategory === 'all'
      || p.category === selectedCategory
      || (selectedCategory === 'swimming-pool' && (p.category === 'swimming-pool' || p.category === 'spa-pool'));
    if (!matchesCat) return false;
    if (!searchQuery.trim()) return true;

    const q = searchQuery.toLowerCase().trim();
    
    // Smart intent matching for query chips
    if (q.includes('villa') || q.includes('home') || q.includes('residential')) {
      return p.category === 'domestic' || (p.model || '').toLowerCase().includes('vchp-17') || (p.model || '').toLowerCase().includes('vaio') || (p.model || '').toLowerCase().includes('vdhp');
    }
    if (q.includes('hotel') || q.includes('commercial') || q.includes('resort')) {
      return p.category === 'commercial' || (p.model || '').toLowerCase().includes('vchp') || (p.capacity && parseFloat(p.capacity) >= 50);
    }
    if (q.includes('pool') || q.includes('swim')) {
      return p.category === 'swimming-pool' || p.category === 'spa-pool' || (p.model || '').toLowerCase().includes('vcsp');
    }

    return (
      (p.name || p.model || '').toLowerCase().includes(q) ||
      (p.description || p.badge || '').toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q) ||
      (p.tagline || '').toLowerCase().includes(q)
    );
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (activeFilter === 'Most Efficient' || activeFilter === 'Highest COP') {
      const copA = parseFloat(a.cop || 0);
      const copB = parseFloat(b.cop || 0);
      return copB - copA;
    }
    if (activeFilter === 'Popular') {
      const ratA = parseFloat(a.rating || 4.8);
      const ratB = parseFloat(b.rating || 4.8);
      return ratB - ratA;
    }
    if (activeFilter === 'Newest') {
      return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    }
    if (activeFilter === 'Capacity') {
      const capA = parseFloat(a.capacity || a.heatingCapacityKW || 0);
      const capB = parseFloat(b.capacity || b.heatingCapacityKW || 0);
      return capB - capA;
    }
    return 0;
  });

  const featuredSystem = PRODUCTS.find(p => p.model === 'VCSP-35' || p.category === 'swimming-pool') || PRODUCTS[0];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDarkMode ? '#0A0F14' : '#FAFAFA' }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* ── 1. Header Section ── */}
        <View style={[styles.headerBar, { paddingTop: Math.max(insets.top + 8, 28) }]}>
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

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <TouchableOpacity
              style={[styles.headerBellBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('Cart')}
              activeOpacity={0.85}
            >
              <MaterialCommunityIcons name="cart-outline" size={20} color={colors.text} />
              {cartCount > 0 && (
                <View style={[styles.cartBadgeDot, { backgroundColor: colors.primary }]}>
                  <Text style={styles.cartBadgeDotText}>{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>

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

        {/* Header Greeting */}
        <View style={styles.greetingPadding}>
          <Text style={[styles.greetingTag, { color: colors.text }]}>
            Find Your System
          </Text>
          <Text style={[styles.greetingSub, { color: colors.textSecondary }]}>
            Discover the perfect heating solution for your property.
          </Text>
        </View>

        {/* ── 2. Smart AI Search Bar ── */}
        <View style={styles.sectionMargin}>
          <View style={[styles.searchBarWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <MaterialCommunityIcons name="magnify" size={20} color={colors.textSecondary} />
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Search or ask VindAI..."
              placeholderTextColor={colors.textLight || '#94A3B8'}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')} style={{ marginRight: 6 }}>
                <MaterialCommunityIcons name="close-circle" size={18} color={colors.textSecondary} />
              </TouchableOpacity>
            )}
            <View style={[styles.sparkleCircle, { backgroundColor: isDarkMode ? 'rgba(0,208,132,0.2)' : 'rgba(14,122,83,0.12)' }]}>
              <MaterialCommunityIcons name="creation" size={16} color={isDarkMode ? '#00D084' : '#0E7A53'} />
            </View>
          </View>

          {/* Quick Query Suggestions */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.queryChipsScroll}>
            {[
              { label: 'Best system for villa', query: 'villa' },
              { label: 'Heat pump for hotel', query: 'hotel' },
              { label: 'Pool heating system', query: 'pool' },
              { label: 'Compare VCHP models', action: () => navigation.navigate('ModelComparisonMatrix') },
            ].map((qObj, idx) => (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.queryChip,
                  searchQuery.toLowerCase().includes((qObj.query || '').toLowerCase()) && searchQuery.length > 0
                    ? { backgroundColor: colors.primarySurface, borderColor: colors.primary }
                    : { backgroundColor: colors.card, borderColor: colors.border }
                ]}
                onPress={() => {
                  if (qObj.action) {
                    qObj.action();
                  } else {
                    setSearchQuery(qObj.query);
                  }
                }}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.queryChipText,
                    searchQuery.toLowerCase().includes((qObj.query || '').toLowerCase()) && searchQuery.length > 0
                      ? { color: colors.primary, fontWeight: '700' }
                      : { color: colors.textSecondary }
                  ]}
                >
                  {qObj.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* ── 3. Category Pills ── */}
        <View style={styles.sectionMargin}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillsScroll}>
            {CATEGORY_PILLS.map((pill) => {
              const isSelected = selectedCategory === pill.id;
              return (
                <TouchableOpacity
                  key={pill.id}
                  style={[
                    styles.pillBtn,
                    isSelected
                      ? { backgroundColor: isDarkMode ? '#00D084' : '#1C1E21' }
                      : { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 },
                  ]}
                  onPress={() => setSelectedCategory(pill.id)}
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


        {/* ── 5. Quick Filter Chips (Sort By) ── */}
        <View style={styles.sectionMargin}>
          <View style={styles.sortHeaderRow}>
            <Text style={[styles.sortTitleLabel, { color: colors.textSecondary }]}>Sort By:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sortChipsScroll}>
              {QUICK_FILTERS.map((filter, i) => {
                const isAct = activeFilter === filter;
                return (
                  <TouchableOpacity
                    key={i}
                    style={[
                      styles.sortChipBtn,
                      isAct
                        ? { backgroundColor: isDarkMode ? '#00D084' : '#0E7A53' }
                        : { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 },
                    ]}
                    onPress={() => setActiveFilter(filter)}
                  >
                    <Text
                      style={[
                        styles.sortChipText,
                        { color: isAct ? '#FFFFFF' : colors.text, fontWeight: isAct ? '700' : '500' },
                      ]}
                    >
                      {filter}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>



        {/* ── 6. Product Grid (2-Column Premium Grid) ── */}
        <View style={styles.sectionMargin}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <Text style={[styles.gridTitleText, { color: colors.text }]}>
              Heat Pumps ({sortedProducts.length})
            </Text>
            <Text style={{ fontSize: 12, fontWeight: '600', color: colors.primary }}>
              Sorted: {activeFilter}
            </Text>
          </View>

          <View style={styles.productGridRow}>
            {sortedProducts.map((product) => {
              const pId = product.id || product.model;
              const fav = isSaved(pId);
              const name = product.name || product.model;
              const capacity = product.capacity ? `${product.capacity} kW` : `${product.heatingCapacityKW || '17'} kW`;
              const cop = product.cop ? `COP ${product.cop}` : 'COP 5.0';
              const maxTemp = product.maxTemp ? `${product.maxTemp}` : '55°C';

              return (
                <TouchableOpacity
                  key={pId}
                  style={[
                    styles.productGridCard,
                    { backgroundColor: colors.card, borderColor: colors.border },
                  ]}
                  onPress={() => navigation.navigate('ProductDetail', { product })}
                  activeOpacity={0.88}
                >
                  {/* Top Image & Favorite */}
                  <View style={[styles.prodGridImgWrap, { backgroundColor: colors.primarySurface }]}>
                    <TouchableOpacity style={styles.favBtn} onPress={() => toggleSave(product)}>
                      <MaterialCommunityIcons
                        name={fav ? 'bookmark' : 'bookmark-outline'}
                        size={18}
                        color={colors.primary}
                      />
                    </TouchableOpacity>

                    {product.image ? (
                      <Image source={product.image} style={styles.prodGridImg} resizeMode="contain" />
                    ) : (
                      <MaterialCommunityIcons name="heat-pump-outline" size={40} color={colors.primary} />
                    )}
                  </View>

                  {/* Middle Info */}
                  <View style={styles.prodGridContent}>
                    <View style={styles.badgeRow}>
                      <View style={[styles.catBadge, { backgroundColor: 'rgba(0, 208, 132, 0.12)' }]}>
                        <Text style={styles.catBadgeText}>{product.category || 'Domestic'}</Text>
                      </View>
                      <View style={styles.ratingRow}>
                        <MaterialCommunityIcons name="star" size={12} color="#EAB308" />
                        <Text style={[styles.ratingText, { color: colors.text }]}>4.9</Text>
                      </View>
                    </View>

                    <Text style={[styles.prodName, { color: colors.text }]} numberOfLines={1}>
                      {name}
                    </Text>

                    {/* Minimal Metrics (Only 3 Metrics) */}
                    <Text style={[styles.minimalSpecs, { color: colors.textSecondary }]}>
                      {capacity} · {cop} · {maxTemp}
                    </Text>

                    <View style={styles.prodCardFooter}>
                      <Text style={[styles.inStockTag, { color: '#00A86B' }]}>● In Stock</Text>
                      <Text style={[styles.viewDetailsLink, { color: colors.primary }]}>View Details →</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* ── 7. Compare Systems Section Banner ── */}
        <View style={styles.sectionMargin}>
          <TouchableOpacity
            style={[
              styles.compareBannerCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
            onPress={() => {
              if (!activeCompareItems || activeCompareItems.length < 2) {
                setCompareProducts([PRODUCTS[0], PRODUCTS[1]]);
              }
              navigation.navigate('ModelComparisonMatrix');
            }}
            activeOpacity={0.88}
          >
            <Image source={COMPARE_BANNER_BG} style={styles.compareBannerBgImg} resizeMode="cover" />

            <View style={styles.compareBannerHeaderRow}>
              <View style={[styles.compareIconCircle, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="swap-horizontal-bold" size={24} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.compareBannerTitle, { color: colors.text }]}>Compare Systems</Text>
                <Text style={[styles.compareBannerSub, { color: colors.textSecondary }]}>
                  Compare heat pump models side-by-side on COP, capacity & specs
                </Text>
              </View>
            </View>

            <View style={styles.compareTagRow}>
              <View style={[styles.compareTagPill, { backgroundColor: colors.primarySurface }]}>
                <Text style={[styles.compareTagText, { color: colors.primary }]}>COP Benchmarks</Text>
              </View>
              <View style={[styles.compareTagPill, { backgroundColor: colors.primarySurface }]}>
                <Text style={[styles.compareTagText, { color: colors.primary }]}>Capacity Comparison</Text>
              </View>
              <View style={[styles.compareTagPill, { backgroundColor: colors.primarySurface }]}>
                <Text style={[styles.compareTagText, { color: colors.primary }]}>Full Spec Matrix</Text>
              </View>
            </View>

            <View style={[styles.compareBannerBtn, { backgroundColor: colors.primary }]}>
              <Text style={styles.compareBannerBtnText}>Compare Models Now →</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ── 8. Recommended For Your Property ── */}
        <View style={styles.sectionMargin}>
          <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 14 }]}>
            Recommended For Your Property
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.propertyScroll}>
            {/* Villa */}
            <TouchableOpacity
              style={[styles.propRecCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProductDetail', { product: PRODUCTS.find(p => p.model === 'VCHP-17') || PRODUCTS[0] })}
              activeOpacity={0.88}
            >
              <Image source={VCHP_17_REC_IMG} style={styles.propCardBgImg} resizeMode="contain" />

              <View style={styles.propHeaderRow}>
                <MaterialCommunityIcons name="home" size={20} color={colors.primary} />
                <Text style={[styles.propTypeLabel, { color: colors.text }]}>Villa</Text>
              </View>

              <View style={[styles.matchTagPill, { backgroundColor: 'rgba(0, 208, 132, 0.15)' }]}>
                <Text style={styles.matchTagText}>Best Match</Text>
              </View>

              <Text style={[styles.propModelTitle, { color: colors.text }]}>VCHP-17</Text>
              <Text style={[styles.propMatchScore, { color: '#00A86B' }]}>95% Match</Text>
            </TouchableOpacity>

            {/* Apartment */}
            <TouchableOpacity
              style={[styles.propRecCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProductDetail', { product: PRODUCTS.find(p => p.model === 'VCHP-100') || PRODUCTS[1] })}
              activeOpacity={0.88}
            >
              <Image source={VCHP_100_REC_IMG} style={styles.propCardBgImg} resizeMode="contain" />

              <View style={styles.propHeaderRow}>
                <MaterialCommunityIcons name="office-building" size={20} color={colors.primary} />
                <Text style={[styles.propTypeLabel, { color: colors.text }]}>Apartment</Text>
              </View>

              <View style={[styles.matchTagPill, { backgroundColor: 'rgba(0, 208, 132, 0.15)' }]}>
                <Text style={styles.matchTagText}>Recommended</Text>
              </View>

              <Text style={[styles.propModelTitle, { color: colors.text }]}>VCHP-100</Text>
              <Text style={[styles.propMatchScore, { color: '#00A86B' }]}>98% Match</Text>
            </TouchableOpacity>

            {/* Hotel */}
            <TouchableOpacity
              style={[styles.propRecCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate('ProductDetail', { product: PRODUCTS.find(p => p.model === 'VCHP-250') || PRODUCTS[2] })}
              activeOpacity={0.88}
            >
              <Image source={VCHP_250_REC_IMG} style={styles.propCardBgImg} resizeMode="contain" />

              <View style={styles.propHeaderRow}>
                <MaterialCommunityIcons name="domain" size={20} color={colors.primary} />
                <Text style={[styles.propTypeLabel, { color: colors.text }]}>Hotel</Text>
              </View>

              <View style={[styles.matchTagPill, { backgroundColor: 'rgba(0, 208, 132, 0.15)' }]}>
                <Text style={styles.matchTagText}>Recommended</Text>
              </View>

              <Text style={[styles.propModelTitle, { color: colors.text }]}>VCHP-250</Text>
              <Text style={[styles.propMatchScore, { color: '#00A86B' }]}>96% Match</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* ── 9. Smart Sizing Tool Banner ── */}
        <View style={styles.sectionMargin}>
          <View style={[styles.sizingBannerCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.sizingHeader, { color: colors.text }]}>Need help choosing?</Text>
            <Text style={[styles.sizingSub, { color: colors.textSecondary }]}>
              Use our AI sizing tool to calculate the perfect system size for your property.
            </Text>

            <TouchableOpacity
              style={[styles.launchSizingBtn, { backgroundColor: isDarkMode ? '#00D084' : '#0E7A53' }]}
              onPress={() => navigation.navigate('CalculatorScreen')}
              activeOpacity={0.88}
            >
              <Text style={[styles.launchSizingText, { color: isDarkMode ? '#0B1D16' : '#FFFFFF' }]}>
                Launch Sizing Tool
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── 10. Featured Projects Section ── */}
        <View style={styles.sectionMargin}>
          <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 14 }]}>
            Installed Projects
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.projectsScroll}>
            {INSTALLED_PROJECTS.map((proj) => (
              <View
                key={proj.id}
                style={[styles.projectCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              >
                <View style={styles.projImgContainer}>
                  <Image source={proj.image} style={styles.projImg} resizeMode="cover" />
                  <View style={[styles.projIconBadge, { backgroundColor: colors.card }]}>
                    <MaterialCommunityIcons name={proj.icon} size={18} color={colors.primary} />
                  </View>
                </View>

                <View style={styles.projCardBody}>
                  <Text style={[styles.projTitle, { color: colors.text }]} numberOfLines={1}>{proj.title}</Text>
                  <Text style={[styles.projSystem, { color: colors.textSecondary }]}>{proj.system}</Text>

                  <View style={[styles.savingsBadge, { backgroundColor: 'rgba(0, 208, 132, 0.15)' }]}>
                    <Text style={styles.savingsBadgeText}>{proj.savings}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>



      </ScrollView>

      {/* ── Product Detail Drawer Modal ── */}
      <Modal visible={!!selectedProduct} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.drawerCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <TouchableOpacity style={styles.drawerCloseBtn} onPress={() => setSelectedProduct(null)}>
              <MaterialCommunityIcons name="close" size={22} color={colors.text} />
            </TouchableOpacity>

            {selectedProduct && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={[styles.drawerTitle, { color: colors.text }]}>
                  {selectedProduct.name || selectedProduct.model}
                </Text>
                <Text style={[styles.drawerSub, { color: colors.textSecondary }]}>
                  {selectedProduct.description || 'High performance heat pump system.'}
                </Text>

                <View style={styles.drawerSpecsRow}>
                  <View style={[styles.drawerSpecBox, { backgroundColor: colors.primarySurface }]}>
                    <Text style={[styles.drawerSpecVal, { color: colors.primary }]}>{selectedProduct.capacity || '17.0'} kW</Text>
                    <Text style={[styles.drawerSpecLab, { color: colors.textSecondary }]}>Capacity</Text>
                  </View>
                  <View style={[styles.drawerSpecBox, { backgroundColor: colors.primarySurface }]}>
                    <Text style={[styles.drawerSpecVal, { color: colors.primary }]}>COP {selectedProduct.cop || '5.0'}</Text>
                    <Text style={[styles.drawerSpecLab, { color: colors.textSecondary }]}>COP Rating</Text>
                  </View>
                  <View style={[styles.drawerSpecBox, { backgroundColor: colors.primarySurface }]}>
                    <Text style={[styles.drawerSpecVal, { color: colors.primary }]}>{selectedProduct.refrigerant || 'R32'}</Text>
                    <Text style={[styles.drawerSpecLab, { color: colors.textSecondary }]}>Refrigerant</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={[styles.quoteBtn, { backgroundColor: colors.primary, marginBottom: 8 }]}
                  onPress={() => {
                    const prod = selectedProduct;
                    setSelectedProduct(null);
                    navigation.navigate('ProductDetail', { product: prod });
                  }}
                >
                  <Text style={styles.quoteBtnText}>View Full Detailed Product Page →</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.quoteBtn, { backgroundColor: colors.primarySurface, borderWidth: 1, borderColor: colors.primary }]}
                  onPress={() => {
                    setSelectedProduct(null);
                    navigation.navigate('ServicesTab', { screen: 'ServiceBookingScreen' });
                  }}
                >
                  <Text style={[styles.quoteBtnText, { color: colors.primary }]}>Request Official Quote →</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      {/* ── VindAI Product Advisor Modal ── */}
      <Modal visible={aiModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.modalHeader}>
              <View style={styles.modalTitleRow}>
                <MaterialCommunityIcons name="creation" size={22} color={isDarkMode ? '#00D084' : '#0E7A53'} />
                <Text style={[styles.modalTitle, { color: colors.text }]}>VindAI Product Advisor</Text>
              </View>
              <TouchableOpacity onPress={() => setAiModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={22} color={colors.text} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.modalSub, { color: colors.textSecondary }]}>
              Ask VindAI to find the best heat pump model based on property size, location & heating requirements.
            </Text>

            <View style={[styles.modalInputWrap, { backgroundColor: colors.background, borderColor: colors.border }]}>
              <TextInput
                style={[styles.modalInput, { color: colors.text }]}
                placeholder="Describe your property (e.g., 4 bedroom villa in Ooty)..."
                placeholderTextColor={colors.textLight}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              <TouchableOpacity
                style={[styles.modalSendBtn, { backgroundColor: colors.primary }]}
                onPress={() => {
                  const targetQuery = searchQuery.trim() || 'VCHP-17';
                  setSearchQuery(targetQuery);
                  setSelectedCategory('all');
                  setAiModalVisible(false);
                }}
              >
                <MaterialCommunityIcons name="send" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>


      <FloatingSizingBadge onPress={() => navigation.navigate('CalculatorScreen')} />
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

  /* ── Header ── */
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 10,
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
    borderColor: '#0E7A53',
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
    backgroundColor: '#0E7A53',
  },
  cartBadgeDot: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeDotText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
  },

  greetingPadding: {
    paddingHorizontal: 24,
    marginTop: 8,
    marginBottom: 20,
  },
  greetingTag: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  greetingSub: {
    fontSize: 15,
    fontWeight: '400',
  },

  sectionMargin: {
    paddingHorizontal: 24,
    marginBottom: 28,
  },

  /* Search */
  searchBarWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 32,
    borderWidth: 1,
    gap: 10,
    marginBottom: 12,
    shadowColor: 'rgba(0,0,0,0.04)',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 0,
  },
  sparkleCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  queryChipsScroll: {
    gap: 8,
  },
  queryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  queryChipText: {
    fontSize: 12,
    fontWeight: '500',
  },

  /* Pills */
  pillsScroll: {
    gap: 10,
  },
  pillBtn: {
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillBtnText: {
    fontSize: 13,
  },

  /* Hero Centerpiece */
  featuredHeroCard: {
    borderRadius: 32,
    borderWidth: 1,
    padding: 22,
    shadowColor: 'rgba(0, 0, 0, 0.06)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 4,
  },
  featuredHeroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  recTagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  recTagText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#00A86B',
    letterSpacing: 0.6,
  },
  savingsTag: {
    fontSize: 11,
    fontWeight: '700',
  },
  featuredHeroTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
  },
  featuredHeroSub: {
    fontSize: 12.5,
    lineHeight: 17,
    marginBottom: 14,
  },
  specsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  specBadge: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 16,
    alignItems: 'center',
  },
  specBadgeVal: {
    fontSize: 13,
    fontWeight: '800',
  },
  specBadgeLab: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 2,
  },
  featuredHeroImageArea: {
    height: 150,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 14,
  },
  featuredHeroImg: {
    width: '100%',
    height: '100%',
  },
  exploreHeroBtn: {
    alignSelf: 'flex-start',
  },
  exploreHeroText: {
    fontSize: 13,
    fontWeight: '800',
  },

  /* Sort Chips */
  sortHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sortTitleLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  sortChipsScroll: {
    gap: 8,
  },
  sortChipBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  sortChipText: {
    fontSize: 12,
  },

  /* Grid */
  gridTitleText: {
    fontSize: 17,
    fontWeight: '800',
  },
  productGridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  productGridCard: {
    width: '48%',
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    padding: 10,
    marginBottom: 4,
  },
  prodGridImgWrap: {
    height: 110,
    borderRadius: 22,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  favBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  prodGridImg: {
    width: '85%',
    height: '85%',
  },
  prodGridContent: {
    paddingHorizontal: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  catBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  catBadgeText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#00A86B',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
  },
  prodName: {
    fontSize: 13.5,
    fontWeight: '800',
    marginBottom: 4,
  },
  minimalSpecs: {
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 10,
  },
  prodCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 4,
  },
  inStockTag: {
    fontSize: 9.5,
    fontWeight: '700',
  },
  viewDetailsLink: {
    fontSize: 10.5,
    fontWeight: '800',
  },

  /* Compare Section */
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  compareBannerCard: {
    borderRadius: 28,
    borderWidth: 1,
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  compareBannerBgImg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.20,
  },
  compareBannerHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 14,
  },
  compareIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compareBannerTitle: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 3,
  },
  compareBannerSub: {
    fontSize: 12.5,
    lineHeight: 17,
  },
  compareTagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  compareTagPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  compareTagText: {
    fontSize: 11,
    fontWeight: '700',
  },
  compareBannerBtn: {
    paddingVertical: 12,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compareBannerBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  /* Property Rec */
  propertyScroll: {
    gap: 12,
  },
  propRecCard: {
    width: 175,
    borderRadius: 28,
    borderWidth: 1,
    padding: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  propCardBgImg: {
    position: 'absolute',
    right: -12,
    bottom: -8,
    width: 105,
    height: 105,
    opacity: 0.25,
  },
  propHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  propTypeLabel: {
    fontSize: 13,
    fontWeight: '800',
  },
  matchTagPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  matchTagText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#00A86B',
  },
  propModelTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 2,
  },
  propMatchScore: {
    fontSize: 11.5,
    fontWeight: '700',
  },

  /* Sizing Tool Banner */
  sizingBannerCard: {
    borderRadius: 32,
    borderWidth: 1,
    padding: 22,
  },
  sizingHeader: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  sizingSub: {
    fontSize: 12.5,
    lineHeight: 17,
    marginBottom: 16,
  },
  launchSizingBtn: {
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  launchSizingText: {
    fontSize: 13,
    fontWeight: '800',
  },

  /* Projects */
  projectsScroll: {
    gap: 14,
  },
  projectCard: {
    width: 220,
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
  },
  projImgContainer: {
    width: '100%',
    height: 120,
    position: 'relative',
  },
  projImg: {
    width: '100%',
    height: '100%',
  },
  projIconBadge: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  projCardBody: {
    padding: 14,
  },
  projTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 3,
  },
  projSystem: {
    fontSize: 11.5,
    marginBottom: 10,
  },
  savingsBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  savingsBadgeText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#00A86B',
  },

  /* AI Consult */
  aiConsultBanner: {
    borderRadius: 28,
    borderWidth: 1,
    padding: 20,
  },
  aiConsultTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  aiConsultSub: {
    fontSize: 13,
    marginBottom: 14,
  },
  startAiBtn: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 18,
    alignSelf: 'flex-start',
  },
  startAiText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFF',
  },

  /* Modals */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderWidth: 1,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  modalSub: {
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 18,
  },
  modalInputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 10,
  },
  modalInput: {
    flex: 1,
    fontSize: 14,
  },
  modalSendBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },

  drawerCard: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderWidth: 1,
    padding: 24,
    maxHeight: '75%',
  },
  drawerCloseBtn: {
    alignSelf: 'flex-end',
    marginBottom: 10,
  },
  drawerTitle: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 6,
  },
  drawerSub: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 18,
  },
  drawerSpecsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  drawerSpecBox: {
    flex: 1,
    padding: 12,
    borderRadius: 16,
    alignItems: 'center',
  },
  drawerSpecVal: {
    fontSize: 14,
    fontWeight: '800',
  },
  drawerSpecLab: {
    fontSize: 11,
    marginTop: 2,
  },
  quoteBtn: {
    paddingVertical: 14,
    borderRadius: 22,
    alignItems: 'center',
  },
  quoteBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFF',
  },
});



