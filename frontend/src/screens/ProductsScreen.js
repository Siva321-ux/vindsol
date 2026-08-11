import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, FlatList,
  TouchableOpacity, TextInput, ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { CATEGORIES } from '../constants/appConstants';
import { VCHP_SERIES_MODELS as VCHP_MODELS } from '../utils/calculator';
import { getVCHPProducts } from '../services/api';
import { useSaved } from '../context/SavedContext';
import ProductCard from '../components/common/ProductCard';
import { useTheme } from '../context/ThemeContext';

const ProductsScreen = ({ route }) => {
  const navigation = useNavigation();
  const { isSaved, toggleSave } = useSaved();
  const { colors } = useTheme();

  const initialCategory = route?.params?.category || 'all';
  const initialSearch   = route?.params?.searchQuery || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery,      setSearchQuery]       = useState(initialSearch);
  const [isSearchOpen,     setIsSearchOpen]      = useState(!!initialSearch);

  // ── Backend data state ───────────────────────────────────────────────────
  const [products, setProducts] = useState(VCHP_MODELS);
  const [loading,  setLoading]  = useState(false);

  // Fetch products from backend on mount
  useEffect(() => {
    let cancelled = false;
    const fetchProducts = async () => {
      try {
        const data = await getVCHPProducts();
        if (!cancelled && data && data.length > 0) {
          setProducts(data);
        }
      } catch (err) {
        console.warn('ProductsScreen fetch err:', err);
      }
    };
    fetchProducts();
    return () => { cancelled = true; };
  }, []);

  // Re-apply route params on focus (e.g. from HomeScreen search redirect)
  useFocusEffect(
    useCallback(() => {
      if (route?.params?.category)    setSelectedCategory(route.params.category);
      if (route?.params?.searchQuery) {
        setSearchQuery(route.params.searchQuery);
        setIsSearchOpen(true);
      }
    }, [route?.params?.category, route?.params?.searchQuery])
  );

  // ── Filtering ────────────────────────────────────────────────────────────
  const filteredProducts = products.filter((p) => {
    const matchesCat =
      selectedCategory === 'all' ||
      p.category === selectedCategory;
    if (!matchesCat) return false;
    if (!searchQuery.trim()) return true;

    const q        = searchQuery.toLowerCase().trim();
    const nameMatch = (p.name  || p.model || '').toLowerCase().includes(q);
    const descMatch = (p.badge || '').toLowerCase().includes(q);
    const capMatch  = String(p.heatingCapacityKW || p.capacity || '').includes(q);
    const copMatch  = String(p.cop || '').includes(q);
    const refrig    = (p.refrigerant || '').toLowerCase().includes(q);
    return nameMatch || descMatch || capMatch || copMatch || refrig;
  });

  const categories = [{ id: 'all', label: 'All', icon: 'apps' }, ...CATEGORIES];

  // ── Renderers ────────────────────────────────────────────────────────────

  const renderCategory = ({ item }) => {
    const active = selectedCategory === item.id;
    return (
      <TouchableOpacity
        style={[
          styles.categoryChip,
          {
            backgroundColor: active ? colors.primarySurface : colors.surface,
            borderColor: active ? colors.primary : colors.borderLight,
          },
        ]}
        onPress={() => setSelectedCategory(item.id)}
      >
        <Text
          style={[
            styles.categoryText,
            { color: active ? colors.primary : colors.textSecondary },
          ]}
        >
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderProduct = ({ item }) => (
    <ProductCard
      product={item}
      onPress={() => navigation.navigate('ProductDetail', { product: item })}
      isFavorite={isSaved(item.id || item.model)}
      onFavorite={() => toggleSave(item)}
      style={{ flex: 1, maxWidth: '48%' }}
    />
  );

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Products</Text>
        <TouchableOpacity
          style={[
            styles.iconButton,
            { backgroundColor: isSearchOpen ? colors.primarySurface : colors.surface },
          ]}
          onPress={() => setIsSearchOpen(!isSearchOpen)}
        >
          <MaterialCommunityIcons
            name="magnify"
            size={24}
            color={isSearchOpen ? colors.primary : colors.text}
          />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      {isSearchOpen && (
        <View style={[styles.searchWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <MaterialCommunityIcons name="magnify" size={20} color={colors.primary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search model, capacity, COP…"
            placeholderTextColor={colors.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <MaterialCommunityIcons name="close-circle" size={18} color={colors.textLight} />
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Category Chips */}
      <View style={styles.categoriesContainer}>
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Count bar */}
      <View style={styles.filterBar}>
        <Text style={[styles.productCount, { color: colors.textSecondary }]}>
          {loading ? 'Loading…' : `${filteredProducts.length} Products${searchQuery ? ' (Filtered)' : ''}`}
        </Text>
        <TouchableOpacity style={styles.sortButton}>
          <Text style={[styles.sortText, { color: colors.textSecondary }]}>Sort</Text>
          <MaterialCommunityIcons name="swap-vertical" size={18} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Product Grid */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id || item.model}
        numColumns={2}
        contentContainerStyle={styles.productList}
        columnWrapperStyle={styles.productRow}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons name="package-variant-closed" size={60} color={colors.textLight} />
              <Text style={[styles.emptyTitle, { color: colors.text }]}>No Products Found</Text>
              <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
                {searchQuery
                  ? `No results for "${searchQuery}"`
                  : 'No products available in this category.'}
              </Text>
              {searchQuery ? (
                <TouchableOpacity style={styles.resetBtn} onPress={() => setSearchQuery('')}>
                  <Text style={styles.resetBtnText}>Clear Search</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          }
        />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing20,
    paddingBottom: SIZES.spacing16,
  },
  headerTitle: {
    fontSize: SIZES.xxl,
    ...FONTS.bold,
    color: COLORS.text,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SIZES.spacing16,
    marginBottom: SIZES.spacing12,
    paddingHorizontal: SIZES.spacing14,
    paddingVertical: SIZES.spacing8,
    borderRadius: SIZES.radiusLg,
    borderWidth: 1,
    gap: SIZES.spacing10,
    minHeight: 46,
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.base,
    paddingVertical: 0,
  },
  categoriesContainer: {
    marginBottom: SIZES.spacing12,
  },
  categoriesList: {
    paddingHorizontal: SIZES.spacing16,
    gap: SIZES.spacing8,
  },
  categoryChip: {
    paddingHorizontal: SIZES.spacing16,
    paddingVertical: SIZES.spacing8,
    borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: 'transparent',
    marginRight: SIZES.spacing8,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primarySurface,
    borderColor: COLORS.primary,
  },
  categoryText: {
    fontSize: SIZES.sm,
    ...FONTS.medium,
    color: COLORS.textSecondary,
  },
  categoryTextActive: {
    color: COLORS.primary,
  },
  filterBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.spacing20,
    marginBottom: SIZES.spacing12,
  },
  productCount: {
    fontSize: SIZES.sm,
    ...FONTS.medium,
    color: COLORS.textSecondary,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.spacing4,
  },
  sortText: {
    fontSize: SIZES.sm,
    ...FONTS.medium,
    color: COLORS.textSecondary,
  },
  productList: {
    paddingHorizontal: SIZES.spacing16,
    paddingBottom: 100,
  },
  productRow: {
    justifyContent: 'space-between',
    gap: SIZES.spacing12,
    marginBottom: SIZES.spacing16,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 24,
  },
  loadingText: {
    fontSize: SIZES.sm,
    ...FONTS.medium,
    marginTop: 8,
  },
  errorText: {
    fontSize: SIZES.base,
    ...FONTS.semiBold,
    textAlign: 'center',
    marginTop: 8,
  },
  retryBtn: {
    marginTop: 8,
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: SIZES.radiusFull,
  },
  retryBtnText: {
    color: COLORS.white,
    ...FONTS.semiBold,
    fontSize: SIZES.sm,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
    gap: 10,
  },
  emptyTitle: {
    fontSize: SIZES.lg,
    ...FONTS.bold,
    marginTop: 8,
  },
  emptySub: {
    fontSize: SIZES.sm,
    textAlign: 'center',
  },
  resetBtn: {
    marginTop: 12,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: SIZES.radiusFull,
  },
  resetBtnText: {
    color: COLORS.white,
    ...FONTS.semiBold,
    fontSize: SIZES.sm,
  },
});

export default ProductsScreen;
