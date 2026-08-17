import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useSaved } from '../context/SavedContext';

import { useTheme } from '../context/ThemeContext';

const SavedScreen = ({ navigation }) => {
  const { savedList, removeSaved } = useSaved();
  const { colors } = useTheme();

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={[styles.emptyIconContainer, { backgroundColor: colors.surface }]}>
        <MaterialCommunityIcons name="bookmark-outline" size={64} color={colors.textLight} />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>No Saved Items Yet</Text>
      <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>Products you bookmark will appear here.</Text>
      <TouchableOpacity
        style={styles.browseButton}
        onPress={() => navigation.navigate('ProductsTab')}
        activeOpacity={0.85}
      >
        <Text style={styles.browseButtonText}>Browse Products</Text>
      </TouchableOpacity>
    </View>
  );

  const renderSavedItem = ({ item }) => {
    const pId = item.id || item.model;
    const name = item.name || item.model;
    const cap = item.capacity ? `${item.capacity} ${item.capacityUnit || 'kW'}` : `${item.heatingCapacityKW} kW`;
    const price = item.price || item.priceRange;

    return (
      <TouchableOpacity
        style={[styles.savedCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}
        onPress={() => navigation.navigate('ProductDetail', { product: item })}
        activeOpacity={0.88}
      >
        <View style={[styles.imageContainer, { backgroundColor: colors.primarySurface }]}>
          {item.image ? (
            <Image source={item.image} style={styles.savedProductImg} resizeMode="contain" />
          ) : (
            <>
              <Text style={[styles.placeholderText, { color: colors.primary }]}>VINDSOL</Text>
              <MaterialCommunityIcons name="air-conditioner" size={28} color={colors.primary} />
            </>
          )}
        </View>
        <View style={styles.itemInfo}>
          <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={1}>{name}</Text>
          <Text style={[styles.itemDesc, { color: colors.textSecondary }]}>{cap} | COP {item.cop}</Text>
          <Text style={styles.itemPrice}>{price}</Text>
        </View>
        <TouchableOpacity style={styles.removeButton} onPress={() => removeSaved(pId)}>
          <MaterialCommunityIcons name="bookmark" size={24} color={colors.primary} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Saved Items</Text>
        <Text style={[styles.countText, { color: colors.textSecondary }]}>{savedList.length} Items</Text>
      </View>
      
      {savedList.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={savedList}
          renderItem={renderSavedItem}
          keyExtractor={item => item.id || item.model}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing20,
    paddingBottom: SIZES.spacing16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  headerTitle: {
    fontSize: SIZES.xxl,
    ...FONTS.bold,
    color: COLORS.text,
  },
  countText: {
    fontSize: SIZES.sm,
    ...FONTS.medium,
    color: COLORS.primary,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SIZES.spacing24,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SIZES.spacing24,
  },
  emptyTitle: {
    fontSize: SIZES.xl,
    ...FONTS.bold,
    color: COLORS.text,
    marginBottom: SIZES.spacing8,
  },
  emptySubtitle: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SIZES.spacing32,
  },
  browseButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.spacing32,
    paddingVertical: SIZES.spacing16,
    borderRadius: SIZES.radiusFull,
  },
  browseButtonText: {
    color: COLORS.white,
    fontSize: SIZES.base,
    ...FONTS.semiBold,
  },
  listContainer: {
    padding: SIZES.spacing16,
    paddingBottom: 100,
  },
  savedCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    marginBottom: SIZES.spacing12,
    padding: SIZES.spacing12,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.card,
    alignItems: 'center',
  },
  imageContainer: {
    width: 76,
    height: 76,
    borderRadius: SIZES.radiusSm,
    backgroundColor: '#F0F7F2',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: 4,
  },
  savedProductImg: {
    width: '100%',
    height: '100%',
  },
  placeholderText: {
    fontSize: 9,
    ...FONTS.bold,
    color: '#A8D5B5',
    letterSpacing: 1.5,
  },
  itemInfo: {
    flex: 1,
    marginLeft: SIZES.spacing16,
  },
  itemName: {
    fontSize: SIZES.base,
    ...FONTS.semiBold,
    color: COLORS.text,
    marginBottom: SIZES.spacing4,
  },
  itemDesc: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SIZES.spacing4,
  },
  itemPrice: {
    fontSize: SIZES.base,
    ...FONTS.bold,
    color: COLORS.primary,
  },
  removeButton: {
    padding: SIZES.spacing8,
  },
});

export default SavedScreen;
