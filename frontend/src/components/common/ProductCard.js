import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import theme from '../../theme/theme';
import Badge from './Badge';
import { useSaved } from '../../context/SavedContext';
import { useTheme } from '../../context/ThemeContext';
import { useCompare } from '../../context/CompareContext';

// Force Metro Fast Refresh: Bookmark icon replacement verified
/**
 * Clean, Centered ProductCard Component for 2-Column Grid
 */
const ProductCard = ({ product, onPress, onFavorite, isFavorite: propFavorite, style }) => {
  const { isSaved, toggleSave } = useSaved();
  const { isComparing, toggleCompare } = useCompare();
  const { colors, isDarkMode } = useTheme();

  const pId = product.id || product.model;
  const isFav = propFavorite !== undefined ? propFavorite : isSaved(pId);
  const inCompare = isComparing(pId);

  const handleFavPress = () => {
    if (onFavorite) {
      onFavorite();
    } else {
      toggleSave(product);
    }
  };

  const handleCompare = () => {
    toggleCompare(product);
  };

  const cap = product.capacity
    ? `${product.capacity} ${product.capacityUnit || 'kW'}`
    : `${product.heatingCapacityKW || '15'} kW`;

  const estSavings = product.annualSavings || (product.capacity ? `₹${Math.round(parseFloat(product.capacity || 15) * 2200).toLocaleString('en-IN')}/yr` : '₹7,700/yr');

  return (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.borderLight },
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Product Image Area */}
      <View style={[styles.imageContainer, { backgroundColor: isDarkMode ? '#121C17' : '#F7FAF8' }]}>
        {/* Top Row: Badge & Action Icons (Bookmark + Compare) */}
        <View style={styles.imageTopRow}>
          <View style={styles.badgeWrap}>
            {product.badge ? (
              <Badge label={product.badge} variant={product.badgeType || 'bestseller'} />
            ) : (
              <View style={styles.smallEffBadge}>
                <MaterialCommunityIcons name="lightning-bolt" size={10} color="#00D084" />
                <Text style={styles.smallEffBadgeText}>HIGH COP</Text>
              </View>
            )}
          </View>

          <View style={styles.topActionsGroup}>
            <TouchableOpacity
              style={[
                styles.actionIconBtn,
                { backgroundColor: inCompare ? '#00D084' : colors.card },
              ]}
              onPress={handleCompare}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons
                name="swap-horizontal"
                size={16}
                color={inCompare ? '#051E14' : colors.textSecondary}
              />
            </TouchableOpacity>

            {/* Bookmark Symbol (Replaced Heart) */}
            <TouchableOpacity
              style={[styles.actionIconBtn, { backgroundColor: colors.card }]}
              onPress={handleFavPress}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons
                name={isFav ? 'bookmark' : 'bookmark-outline'}
                size={15}
                color={isFav ? colors.primary : colors.textLight}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Product Image */}
        {product.image ? (
          <Image source={product.image} style={styles.productImg} resizeMode="contain" />
        ) : (
          <View style={[styles.imagePlaceholder, { backgroundColor: colors.primarySurface }]}>
            <MaterialCommunityIcons name="air-conditioner" size={38} color={colors.primary} />
          </View>
        )}
      </View>

      {/* Content Section */}
      <View style={styles.contentContainer}>
        {/* Rating & Stock Status */}
        <View style={styles.metaRow}>
          <View style={styles.ratingGroup}>
            <MaterialCommunityIcons name="star" size={12} color="#FFB800" />
            <Text style={[styles.ratingText, { color: colors.textSecondary }]}>4.9 (120+)</Text>
          </View>

          <View style={styles.stockGroup}>
            <View style={styles.stockDot} />
            <Text style={styles.stockText}>In Stock</Text>
          </View>
        </View>

        {/* Product Title */}
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
          {product.name || product.model}
        </Text>

        {/* Specs Highlights Pill Bar */}
        <View style={[styles.specsBar, { backgroundColor: isDarkMode ? '#121C17' : '#F4F7F5' }]}>
          <Text style={[styles.specPillText, { color: colors.primary }]}>{cap}</Text>
          <Text style={styles.specDot}>•</Text>
          <Text style={[styles.specPillText, { color: colors.text }]}>{product.cop || '5.0'} COP</Text>
          <Text style={styles.specDot}>•</Text>
          <Text style={[styles.specPillText, { color: isDarkMode ? '#00D084' : '#00A86B' }]}>
            {product.energyEfficiency || 92}% Eff
          </Text>
        </View>

        {/* Est. Savings Tag */}
        <View style={[styles.savingsPill, { backgroundColor: isDarkMode ? 'rgba(0,208,132,0.12)' : '#E6F4F0' }]}>
          <Text style={[styles.savingsText, { color: isDarkMode ? '#00D084' : '#085F45' }]}>
            ⚡ Est. Savings: {estSavings}
          </Text>
        </View>

        {/* Single Clean Centered Action Button */}
        <TouchableOpacity
          style={[styles.viewButton, { backgroundColor: colors.primary }]}
          onPress={onPress}
          activeOpacity={0.88}
        >
          <Text style={styles.viewButtonText} numberOfLines={1}>View System</Text>
          <Feather name="arrow-right" size={13} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 14,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  imageContainer: {
    height: 135,
    position: 'relative',
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageTopRow: {
    position: 'absolute',
    top: 8,
    left: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 2,
  },
  badgeWrap: {
    flex: 1,
    marginRight: 6,
  },
  smallEffBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#062C21',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
    alignSelf: 'flex-start',
    gap: 3,
  },
  smallEffBadgeText: {
    color: '#00D084',
    fontSize: 9,
    fontWeight: '800',
  },
  topActionsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionIconBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  productImg: {
    width: '88%',
    height: '88%',
    alignSelf: 'center',
  },
  imagePlaceholder: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  contentContainer: {
    padding: 10,
    gap: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: '600',
  },
  stockGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  stockDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#00A86B',
  },
  stockText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#00A86B',
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 17,
    minHeight: 34,
  },

  /* Specs Bar */
  specsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 6,
    gap: 4,
  },
  specPillText: {
    fontSize: 10,
    fontWeight: '800',
  },
  specDot: {
    fontSize: 10,
    color: '#999',
  },

  savingsPill: {
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderRadius: 8,
    alignItems: 'center',
  },
  savingsText: {
    fontSize: 10,
    fontWeight: '800',
  },

  /* Centered Action Button */
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    height: 36,
    width: '100%',
    marginTop: 4,
    paddingHorizontal: 8,
    gap: 6,
  },
  viewButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
    textAlign: 'center',
  },
});

export default ProductCard;
