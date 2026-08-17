import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { useSaved } from '../context/SavedContext';
import ProductCard from '../components/common/ProductCard';
import { useTheme } from '../context/ThemeContext';

const ProductsScreen = ({ route }) => {
  const navigation = useNavigation();
  const { isSaved, toggleSave } = useSaved();
  const { colors, isDarkMode } = useTheme();
  const initialCategory = route?.params?.category || 'all';
  const initialSearch = route?.params?.searchQuery || '';
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [isSearchOpen, setIsSearchOpen] = useState(!!initialSearch);
  const [sortBy, setSortBy] = useState('Most Efficient');

  useFocusEffect(
    React.useCallback(() => {
      if (route?.params?.category) {
        setSelectedCategory(route.params.category);
      }
      if (route?.params?.searchQuery) {
        setSearchQuery(route.params.searchQuery);
        setIsSearchOpen(true);
      }
    }, [route?.params?.category, route?.params?.searchQuery])
  );

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCat = selectedCategory === 'all' 
      || p.category === selectedCategory
      || (selectedCategory === 'spa-pool' && (p.category === 'spa-pool' || (p.category === 'swimming-pool' && parseFloat(p.capacity || 0) <= 15)));
    if (!matchesCat) return false;
    if (!searchQuery.trim()) return true;

    const q = searchQuery.toLowerCase().trim();
    const nameMatch = (p.name || p.model || '').toLowerCase().includes(q);
    const descMatch = (p.description || p.badge || '').toLowerCase().includes(q);
    const capMatch  = String(p.capacity || p.heatingCapacityKW || '').toLowerCase().includes(q);
    const copMatch  = String(p.cop || '').toLowerCase().includes(q);
    const refrig    = (p.refrigerant || '').toLowerCase().includes(q);
    return nameMatch || descMatch || capMatch || copMatch || refrig;
  });

  const featuredProduct = PRODUCTS.find(p => p.id === 'TD-SOLAR-300L' || p.model === 'VCSP-35') || PRODUCTS[0];

  const categories = [
    { id: 'all', label: `All (${PRODUCTS.length})` },
    ...CATEGORIES.map(c => ({
      ...c,
      label: `${c.label} (${PRODUCTS.filter(p => p.category === c.id).length})`,
    })),
  ];

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryChip,
        {
          backgroundColor: selectedCategory === item.id ? colors.primary : colors.card,
          borderColor: selectedCategory === item.id ? colors.primary : colors.borderLight,
        },
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Text
        style={[
          styles.categoryText,
          {
            color: selectedCategory === item.id ? '#FFFFFF' : colors.textSecondary,
            fontWeight: selectedCategory === item.id ? '700' : '600',
          },
        ]}
      >
        {item.label}
      </Text>
    </TouchableOpacity>
  );

  const renderProduct = ({ item }) => (
    <ProductCard
      product={item}
      onPress={() => navigation.navigate('ProductDetail', { product: item })}
      isFavorite={isSaved(item.id || item.model)}
      onFavorite={() => toggleSave(item)}
      style={{ flex: 1, maxWidth: '48%' }}
    />
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Screen Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
        <View>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>HVAC & ENERGY SHOWCASE</Text>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Explore Systems</Text>
        </View>
        <TouchableOpacity
          style={[styles.iconButton, { backgroundColor: isSearchOpen ? colors.primarySurface : colors.card, borderColor: colors.borderLight }]}
          onPress={() => setIsSearchOpen(!isSearchOpen)}
        >
          <MaterialCommunityIcons name="magnify" size={22} color={isSearchOpen ? colors.primary : colors.text} />
        </TouchableOpacity>
      </View>

      {/* Expandable Search Input Bar */}
      {isSearchOpen && (
        <View style={[styles.searchWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <MaterialCommunityIcons name="magnify" size={20} color={colors.primary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search model, capacity, COP, refrigerant..."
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

      {/* Category Chips List */}
      <View style={styles.categoriesContainer}>
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Main FlatList containing Hero Banner & Product Showcase */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={item => item.id || item.model}
        numColumns={2}
        contentContainerStyle={styles.productList}
        columnWrapperStyle={styles.productRow}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          !searchQuery && selectedCategory === 'all' ? (
            <View style={styles.featuredWrapper}>
              <TouchableOpacity
                style={styles.featuredCard}
                onPress={() => navigation.navigate('ProductDetail', { product: featuredProduct })}
                activeOpacity={0.9}
              >
                <View style={styles.featuredTopRow}>
                  <View style={styles.recomPill}>
                    <MaterialCommunityIcons name="star-decagram" size={12} color="#00D084" />
                    <Text style={styles.recomPillText}>RECOMMENDED FOR YOU</Text>
                  </View>
                  <Text style={styles.featuredTagRight}>BEST FOR COMMERCIAL</Text>
                </View>

                <View style={styles.featuredBodyRow}>
                  <View style={styles.featuredTextWrap}>
                    <Text style={styles.featuredTitle}>{featuredProduct.name || 'Thermodynamic Solar Series'}</Text>
                    <Text style={styles.featuredSub}>
                      All-weather 24/7 solar thermal ambient heat absorption with high COP efficiency.
                    </Text>

                    <View style={styles.featuredMetricsRow}>
                      <View style={styles.featuredMetricPill}>
                        <Text style={styles.featuredMetricVal}>{featuredProduct.capacity || '14.0'} kW</Text>
                        <Text style={styles.featuredMetricLab}>Capacity</Text>
                      </View>
                      <View style={styles.featuredMetricPill}>
                        <Text style={styles.featuredMetricVal}>{featuredProduct.cop || '5.0'} COP</Text>
                        <Text style={styles.featuredMetricLab}>Performance</Text>
                      </View>
                      <View style={styles.featuredMetricPill}>
                        <Text style={styles.featuredMetricVal}>92%</Text>
                        <Text style={styles.featuredMetricLab}>Efficiency</Text>
                      </View>
                    </View>

                    <View style={styles.featuredSavingsRow}>
                      <Text style={styles.featuredSavingsText}>⚡ Est. Savings: ₹42,000 / year</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.featuredFooter}>
                  <Text style={styles.featuredFooterLink}>Explore Recommended System →</Text>
                </View>
              </TouchableOpacity>

              {/* Sort & Filter Indicator Bar */}
              <View style={styles.filterBar}>
                <Text style={[styles.productCount, { color: colors.textSecondary }]}>
                  Showing {filteredProducts.length} Premium Systems
                </Text>
                <TouchableOpacity
                  style={styles.sortButton}
                  onPress={() => {
                    const next = sortBy === 'Most Efficient' ? 'Highest Capacity' : 'Most Efficient';
                    setSortBy(next);
                  }}
                >
                  <Text style={[styles.sortText, { color: colors.text }]}>Sort: {sortBy}</Text>
                  <MaterialCommunityIcons name="swap-vertical" size={16} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.filterBar}>
              <Text style={[styles.productCount, { color: colors.textSecondary }]}>
                {filteredProducts.length} Products {searchQuery ? `for "${searchQuery}"` : ''}
              </Text>
              <TouchableOpacity style={styles.sortButton}>
                <Text style={[styles.sortText, { color: colors.text }]}>Sort: {sortBy}</Text>
                <MaterialCommunityIcons name="swap-vertical" size={16} color={colors.primary} />
              </TouchableOpacity>
            </View>
          )
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="package-variant-closed" size={60} color={colors.textLight} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No Products Found</Text>
            <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
              {searchQuery ? `No results for "${searchQuery}"` : 'No products available in this category.'}
            </Text>
            {searchQuery ? (
              <TouchableOpacity style={[styles.resetBtn, { backgroundColor: colors.primary }]} onPress={() => setSearchQuery('')}>
                <Text style={styles.resetBtnText}>Clear Search Filter</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        }
      />

      {/* Floating Action Button (FAB) for Sizing Tool */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('CalculatorScreen')}
        activeOpacity={0.88}
      >
        <MaterialCommunityIcons name="calculator-variant" size={20} color="#FFFFFF" />
        <Text style={styles.fabText}>Sizing Tool</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerSub: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    height: '100%',
  },

  categoriesContainer: {
    marginVertical: 12,
  },
  categoriesList: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
    marginRight: 6,
  },
  categoryText: {
    fontSize: 12,
  },

  /* Featured Card Wrapper */
  featuredWrapper: {
    marginBottom: 16,
  },
  featuredCard: {
    backgroundColor: '#062C21',
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: '#0E523E',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  featuredTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  recomPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 208, 132, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(0, 208, 132, 0.3)',
    gap: 4,
  },
  recomPillText: {
    color: '#00D084',
    fontSize: 10,
    fontWeight: '800',
  },
  featuredTagRight: {
    color: '#97CFC0',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  featuredBodyRow: {
    marginBottom: 14,
  },
  featuredTextWrap: {
    flex: 1,
  },
  featuredTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
  },
  featuredSub: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 14,
  },

  featuredMetricsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  featuredMetricPill: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  featuredMetricVal: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  featuredMetricLab: {
    color: '#97CFC0',
    fontSize: 9,
    fontWeight: '600',
    marginTop: 1,
  },

  featuredSavingsRow: {
    backgroundColor: 'rgba(0, 208, 132, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  featuredSavingsText: {
    color: '#00D084',
    fontSize: 11,
    fontWeight: '800',
  },

  featuredFooter: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.15)',
  },
  featuredFooterLink: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  filterBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
    marginBottom: 12,
  },
  productCount: {
    fontSize: 12,
    fontWeight: '600',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortText: {
    fontSize: 12,
    fontWeight: '700',
  },

  productList: {
    paddingHorizontal: 16,
    paddingBottom: 110,
  },
  productRow: {
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 16,
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
    gap: 10,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginTop: 8,
  },
  emptySub: {
    fontSize: 13,
    textAlign: 'center',
  },
  resetBtn: {
    marginTop: 12,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  resetBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },

  fab: {
    position: 'absolute',
    bottom: 80,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 28,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 999,
  },
  fabText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});

export default ProductsScreen;
