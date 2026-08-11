import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

import { COLORS, FONTS, SIZES, SHADOWS } from '../theme/theme';
import { CATEGORIES } from '../constants/appConstants';
import { VCHP_SERIES_MODELS as VCHP_MODELS } from '../utils/calculator';
import { getVCHPProducts, getProducts } from '../services/api';
import { useSaved } from '../context/SavedContext';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');

// ─── Promo Banners Data ───────────────────────────────────────────────────────
const PROMO_BANNERS = [
  {
    id: 'b-1',
    tag: 'SAVE UP TO 75%',
    title: 'VindSol Commercial Heat Pumps',
    subtitle: 'Ultra-High Efficiency & High Temperature Water Output up to 60°C.',
    bgGradient: ['#0B7A3E', '#065A2D'],
    btnText: 'Explore VCHP Series',
    icon: 'office-building',
  },
  {
    id: 'b-2',
    tag: 'GREEN ENERGY',
    title: 'Domestic Hot Water Inverter',
    subtitle: 'Quiet operation, eco-friendly R32 refrigerant for modern homes.',
    bgGradient: ['#1B5E20', '#2E7D32'],
    btnText: 'Shop Domestic',
    icon: 'home-automation',
  },
  {
    id: 'b-3',
    tag: 'SOLAR ASSISTED',
    title: 'Thermodynamic Solar Systems',
    subtitle: 'Continuous 24/7 hot water supply even in freezing conditions.',
    bgGradient: ['#00695C', '#004D40'],
    btnText: 'View Solar Range',
    icon: 'solar-power',
  },
];

// ─── Compact Horizontal Product Card Component ─────────────────────────────
const HorizontalProductCard = ({ item, onPress, isVchp }) => {
  const { isSaved, toggleSave } = useSaved();
  const { colors } = useTheme();
  const pId      = item.id || item.model;
  const saved    = isSaved(pId);
  const name     = isVchp ? item.model : item.name;
  const capacity = isVchp ? `${item.heatingCapacityKW} kW` : `${item.capacity} ${item.capacityUnit}`;
  const cop      = isVchp ? item.cop : item.cop;
  const price    = isVchp ? item.priceRange : item.price;
  const badge    = item.badge;

  return (
    <TouchableOpacity style={[styles.prodCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]} onPress={onPress} activeOpacity={0.88}>
      {/* Product Image Area */}
      <View style={styles.prodImageWrap}>
        {badge ? (
          <View style={styles.prodBadge}>
            <Text style={styles.prodBadgeText}>{badge}</Text>
          </View>
        ) : null}

        <TouchableOpacity style={styles.prodFavBtn} onPress={() => toggleSave(item)}>
          <MaterialCommunityIcons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={18}
            color={COLORS.primary}
          />
        </TouchableOpacity>

        <View style={styles.prodImagePlaceholder}>
          <Text style={styles.prodLogoText}>VINDSOL</Text>
          <MaterialCommunityIcons name="air-conditioner" size={38} color={COLORS.primary} />
        </View>
      </View>

      {/* Content */}
      <View style={styles.prodContent}>
        <Text style={[styles.prodTitle, { color: colors.text }]} numberOfLines={1}>{name}</Text>
        <Text style={[styles.prodSub, { color: colors.textSecondary }]}>{capacity} · COP {cop}</Text>
        <Text style={styles.prodPrice}>{price}</Text>

        <View style={styles.prodBtn}>
          <Text style={styles.prodBtnText}>View Details</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// ─── HomeScreen Component ────────────────────────────────────────────────────
export default function HomeScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const [selectedCat, setSelectedCat] = useState('all');
  const [search, setSearch]           = useState('');
  const [vchpList, setVchpList]       = useState(VCHP_MODELS);
  const [allProds, setAllProds]       = useState(VCHP_MODELS);

  useEffect(() => {
    let cancelled = false;
    Promise.all([getVCHPProducts(), getProducts()]).then(([vchpData, genData]) => {
      if (!cancelled) {
        if (vchpData && vchpData.length > 0) setVchpList(vchpData);
        if (genData && genData.length > 0) setAllProds(genData);
      }
    }).catch(err => console.warn('HomeScreen fetch err:', err));
    return () => { cancelled = true; };
  }, []);

  // Automatically reset selected category to 'all' whenever returning to HomeScreen
  useFocusEffect(
    React.useCallback(() => {
      setSelectedCat('all');
    }, [])
  );

  // Data sets
  const domesticProducts = allProds.filter(p => p.category === 'domestic');
  const commercialModels = vchpList;
  const poolSolarProducts = allProds.filter(p => p.category === 'swimming-pool' || p.category === 'solar');

  // Combined searchable items for live search on HomeScreen
  const allSearchableItems = [
    ...allProds.map(p => ({ ...p, isVchp: false })),
    ...vchpList.map(m => ({ ...m, id: m.id || m.model, name: m.model, isVchp: true })),
  ];

  const searchResults = search.trim()
    ? allSearchableItems.filter(item => {
        const q = search.toLowerCase().trim();
        const nameMatch = (item.name || item.model || '').toLowerCase().includes(q);
        const descMatch = (item.description || item.badge || '').toLowerCase().includes(q);
        const catMatch  = (item.category || '').toLowerCase().includes(q);
        const refrig    = (item.refrigerant || '').toLowerCase().includes(q);
        const capMatch  = String(item.capacity || item.heatingCapacityKW || '').toLowerCase().includes(q);
        const copMatch  = String(item.cop || '').toLowerCase().includes(q);
        return nameMatch || descMatch || catMatch || refrig || capMatch || copMatch;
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

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ── 1. Top Header Bar (Flipkart Style) ── */}
        <View style={[styles.headerBar, { backgroundColor: colors.headerBg }]}>
          <View style={styles.brandRow}>
            <View style={styles.logoBadge}>
              <MaterialCommunityIcons name="leaf" size={20} color="#fff" />
            </View>
            <View>
              <Text style={[styles.brandTitle, { color: colors.text }]}>VindSol<Text style={styles.brandDot}>.</Text></Text>
              <Text style={[styles.brandSubtitle, { color: colors.textSecondary }]}>Heat Pump Solutions</Text>
            </View>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity style={[styles.headerIconBtn, { backgroundColor: colors.surface }]} onPress={() => navigation.navigate('CalculatorTab', { screen: 'DownloadsScreen' })}>
              <MaterialCommunityIcons name="folder-download-outline" size={22} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.headerIconBtn, { backgroundColor: colors.surface }]} onPress={() => navigation.navigate('SavedTab')}>
              <MaterialCommunityIcons name="bookmark-outline" size={22} color={colors.text} />
              <View style={styles.activeDotBadge} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.headerIconBtn, { backgroundColor: colors.surface }]} onPress={() => navigation.navigate('ProfileTab')}>
              <MaterialCommunityIcons name="bell-outline" size={22} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── 2. Search Bar ── */}
        <View style={[styles.searchWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <TouchableOpacity onPress={handleSearchSubmit}>
            <MaterialCommunityIcons name="magnify" size={22} color={colors.primary} />
          </TouchableOpacity>
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search heat pumps, capacity, COP..."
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
          ) : (
            <TouchableOpacity onPress={() => navigation.navigate('CalculatorTab')}>
              <MaterialCommunityIcons name="calculator-variant" size={20} color={colors.primary} />
            </TouchableOpacity>
          )}
        </View>

        {/* ── Live Search Results Overlay Section (If search query active) ── */}
        {search.trim().length > 0 ? (
          <View style={styles.sectionRow}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Search Results ({searchResults.length})
                </Text>
                <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
                  Matching "{search}"
                </Text>
              </View>
              <TouchableOpacity onPress={() => setSearch('')}>
                <Text style={[styles.seeAllText, { color: colors.primary }]}>Clear</Text>
              </TouchableOpacity>
            </View>

            {searchResults.length > 0 ? (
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
            ) : (
              <View style={{ padding: 20, alignItems: 'center' }}>
                <MaterialCommunityIcons name="magnify-remove-outline" size={40} color={colors.textLight} />
                <Text style={{ color: colors.textSecondary, marginTop: 8, fontSize: 14 }}>
                  No products matching "{search}"
                </Text>
              </View>
            )}
          </View>
        ) : null}

        {/* ── 3. Top Category Icons Strip (Full Dark Mode Support) ── */}
        <View style={[styles.categorySection, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight }]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catScroll}>
            <TouchableOpacity
              style={[styles.catIconWrap, selectedCat === 'all' && styles.catIconWrapActive]}
              onPress={() => setSelectedCat('all')}
            >
              <View style={[styles.catCircle, { backgroundColor: colors.primarySurface, borderColor: colors.borderLight }, selectedCat === 'all' && styles.catCircleActive]}>
                <MaterialCommunityIcons name="grid" size={22} color={selectedCat === 'all' ? '#fff' : colors.primary} />
              </View>
              <Text style={[styles.catLabel, { color: colors.textSecondary }, selectedCat === 'all' && styles.catLabelActive]}>All</Text>
            </TouchableOpacity>

            {CATEGORIES.map(cat => {
              const isSelected = selectedCat === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[styles.catIconWrap, isSelected && styles.catIconWrapActive]}
                  onPress={() => {
                    // Reset Home screen selection to 'all' in background while navigating
                    setSelectedCat('all');
                    navigation.navigate('ProductsTab', {
                      screen: 'ProductsScreen',
                      params: { category: cat.id },
                    });
                  }}
                >
                  <View style={[styles.catCircle, { backgroundColor: colors.primarySurface, borderColor: colors.borderLight }, isSelected && styles.catCircleActive]}>
                    <MaterialCommunityIcons name={cat.icon} size={22} color={isSelected ? '#fff' : colors.primary} />
                  </View>
                  <Text style={[styles.catLabel, { color: colors.textSecondary }, isSelected && styles.catLabelActive]} numberOfLines={1}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* ── 4. Responsive Padded Promo Banner Slider ── */}
        <View style={styles.bannerSection}>
          <FlatList
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            data={PROMO_BANNERS}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.bannerContainer}
            snapToInterval={width * 0.82 + 12}
            decelerationRate="fast"
            renderItem={({ item }) => (
              <View style={[styles.bannerCard, { backgroundColor: item.bgGradient[0] }]}>
                <View style={styles.bannerContent}>
                  <View style={styles.bannerTagWrap}>
                    <Text style={styles.bannerTagText}>{item.tag}</Text>
                  </View>
                  <Text style={styles.bannerTitle}>{item.title}</Text>
                  <Text style={styles.bannerSub}>{item.subtitle}</Text>
                  <TouchableOpacity
                    style={styles.bannerCta}
                    onPress={() => navigation.navigate('ProductsTab')}
                  >
                    <Text style={styles.bannerCtaText}>{item.btnText}</Text>
                    <MaterialCommunityIcons name="arrow-right" size={16} color={COLORS.primary} />
                  </TouchableOpacity>
                </View>

                <View style={styles.bannerGraphic}>
                  <MaterialCommunityIcons name={item.icon} size={64} color="rgba(255,255,255,0.25)" />
                </View>
              </View>
            )}
          />
        </View>

        {/* ── 5. Product Row 1: Commercial Heat Pumps (VCHP Series) ── */}
        <View style={styles.sectionRow}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Commercial VCHP Series</Text>
              <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>High capacity water heating systems</Text>
            </View>
            <TouchableOpacity style={styles.seeAllBtn} onPress={() => navigation.navigate('ProductsTab')}>
              <Text style={[styles.seeAllText, { color: colors.primary }]}>See All</Text>
              <MaterialCommunityIcons name="chevron-right" size={18} color={colors.primary} />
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

        {/* ── 6. Product Row 2: Popular Domestic Heat Pumps ── */}
        <View style={styles.sectionRow}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Popular Domestic Series</Text>
              <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>Energy-smart heating for homes</Text>
            </View>
            <TouchableOpacity style={styles.seeAllBtn} onPress={() => navigation.navigate('ProductsTab')}>
              <Text style={[styles.seeAllText, { color: colors.primary }]}>See All</Text>
              <MaterialCommunityIcons name="chevron-right" size={18} color={colors.primary} />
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

        {/* ── 7. Product Row 3: Solar & Pool Heat Pumps ── */}
        <View style={styles.sectionRow}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Pool & Solar Heat Pumps</Text>
              <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>Eco solutions for pools and solar integration</Text>
            </View>
            <TouchableOpacity style={styles.seeAllBtn} onPress={() => navigation.navigate('ProductsTab')}>
              <Text style={[styles.seeAllText, { color: colors.primary }]}>See All</Text>
              <MaterialCommunityIcons name="chevron-right" size={18} color={colors.primary} />
            </TouchableOpacity>
          </View>

          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={poolSolarProducts}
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
    backgroundColor: '#F7F9F7',
  },
  scrollContent: {
    paddingBottom: 100,
  },

  /* ── Header ── */
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
    backgroundColor: '#fff',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBadge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
    letterSpacing: 0.5,
  },
  brandDot: {
    color: COLORS.primary,
  },
  brandSubtitle: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F0F4F1',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  activeDotBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },

  /* ── Search Bar ── */
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2EBE4',
    gap: 10,
    ...SHADOWS.small,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },

  /* ── Category Strip ── */
  categorySection: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF3EF',
    marginBottom: 12,
  },
  catScroll: {
    paddingHorizontal: 16,
    gap: 16,
  },
  catIconWrap: {
    alignItems: 'center',
    width: 68,
  },
  catIconWrapActive: {},
  catCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  catCircleActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  catLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  catLabelActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },

  /* ── Banner Carousel ── */
  /* ── Banner Carousel ── */
  bannerSection: {
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  bannerContainer: {
    gap: 12,
  },
  bannerCard: {
    width: width > 480 ? 358 : width - 32,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: '#0B7A3E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  bannerContent: {
    flex: 1,
    paddingRight: 10,
  },
  bannerTagWrap: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    marginBottom: 8,
  },
  bannerTagText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.8,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 6,
    lineHeight: 23,
  },
  bannerSub: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 14,
    lineHeight: 16,
  },
  bannerCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  bannerCtaText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  bannerGraphic: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* ── Section Rows ── */
  sectionRow: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  rowList: {
    paddingHorizontal: 16,
    gap: 14,
  },

  /* ── Compact Product Card ── */
  prodCard: {
    width: 210,
    backgroundColor: '#fff',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  prodImageWrap: {
    height: 125,
    backgroundColor: '#F0F7F2',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  prodBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    zIndex: 2,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  prodBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#fff',
  },
  prodFavBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  prodImagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  prodLogoText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#A8D5B5',
    letterSpacing: 2,
    marginBottom: 4,
  },
  prodContent: {
    padding: 12,
  },
  prodTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 3,
  },
  prodSub: {
    fontSize: 11,
    fontWeight: '500',
    color: COLORS.textSecondary,
    marginBottom: 6,
  },
  prodPrice: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 10,
  },
  prodBtn: {
    backgroundColor: '#E8F5E9',
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: 'center',
  },
  prodBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
