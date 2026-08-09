import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../../theme/theme';
import Badge from './Badge';
import { useSaved } from '../../context/SavedContext';
import { useTheme } from '../../context/ThemeContext';

/**
 * Production-Grade ProductCard Component (Dark Mode Supported)
 */
const ProductCard = ({ product, onPress, onFavorite, isFavorite: propFavorite, style }) => {
  const { isSaved, toggleSave } = useSaved();
  const { colors } = useTheme();

  const pId = product.id || product.model;
  const isFav = propFavorite !== undefined ? propFavorite : isSaved(pId);

  const handleFavPress = () => {
    if (onFavorite) {
      onFavorite();
    } else {
      toggleSave(product);
    }
  };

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
      <View style={[styles.imageContainer, { backgroundColor: colors.surface }]}>
        {product.badge && (
          <View style={styles.badgeContainer}>
            <Badge label={product.badge} variant={product.badgeType} />
          </View>
        )}
        <TouchableOpacity style={[styles.favoriteButton, { backgroundColor: colors.card }]} onPress={handleFavPress}>
          <MaterialCommunityIcons
            name={isFav ? 'bookmark' : 'bookmark-outline'}
            size={theme.SIZES.iconMd}
            color={isFav ? colors.primary : colors.textLight}
          />
        </TouchableOpacity>
        
        {/* Placeholder for Product Image */}
        <View style={[styles.imagePlaceholder, { backgroundColor: colors.primarySurface }]}>
          <Text style={[styles.imagePlaceholderText, { color: colors.primary }]}>VINDSOL</Text>
          <MaterialCommunityIcons name="air-conditioner" size={40} color={colors.primary} />
        </View>
      </View>

      <View style={styles.contentContainer}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>{product.name || product.model}</Text>
        <Text style={[styles.capacity, { color: colors.primary }]}>
          Capacity: {product.capacity ? `${product.capacity} ${product.capacityUnit || 'kW'}` : `${product.heatingCapacityKW} kW`}
        </Text>

        <View style={styles.specsRow}>
          <View style={styles.specItem}>
            <MaterialCommunityIcons name="flash-outline" size={theme.SIZES.iconSm} color={colors.textSecondary} />
            <Text style={[styles.specText, { color: colors.textSecondary }]}>COP: {product.cop}</Text>
          </View>
          <View style={styles.specItem}>
            <MaterialCommunityIcons name="leaf" size={theme.SIZES.iconSm} color={colors.textSecondary} />
            <Text style={[styles.specText, { color: colors.textSecondary }]}>{product.energyEfficiency || 92}% Eff.</Text>
          </View>
        </View>

        <View style={styles.tagsRow}>
          {product.refrigerant && (
            <View style={[styles.tag, { backgroundColor: colors.surface }]}>
              <Text style={[styles.tagText, { color: colors.textSecondary }]}>{product.refrigerant}</Text>
            </View>
          )}
          {product.ecoFriendly && (
            <Badge label="Eco" variant="ecoFriendly" />
          )}
        </View>

        <TouchableOpacity style={[styles.viewButton, { backgroundColor: colors.card, borderColor: colors.primary }]} onPress={onPress}>
          <Text style={[styles.viewButtonText, { color: colors.primary }]}>View Product</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: theme.SIZES.radiusMd,
    ...theme.SHADOWS.card,
    overflow: 'hidden',
    marginBottom: theme.SIZES.spacing16,
    borderWidth: 1,
  },
  imageContainer: {
    height: 160,
    position: 'relative',
  },
  imagePlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholderText: {
    ...theme.FONTS.bold,
    fontSize: theme.SIZES.xl,
    marginBottom: theme.SIZES.spacing8,
    letterSpacing: 2,
  },
  badgeContainer: {
    position: 'absolute',
    top: theme.SIZES.spacing12,
    left: theme.SIZES.spacing12,
    zIndex: 1,
  },
  favoriteButton: {
    position: 'absolute',
    top: theme.SIZES.spacing12,
    right: theme.SIZES.spacing12,
    zIndex: 1,
    borderRadius: theme.SIZES.radiusFull,
    padding: theme.SIZES.spacing6,
    ...theme.SHADOWS.small,
  },
  contentContainer: {
    padding: theme.SIZES.spacing16,
    gap: theme.SIZES.spacing4,
  },
  name: {
    ...theme.FONTS.bold,
    fontSize: theme.SIZES.md,
    marginBottom: theme.SIZES.spacing4,
  },
  capacity: {
    ...theme.FONTS.medium,
    fontSize: theme.SIZES.sm,
    marginBottom: theme.SIZES.spacing12,
  },
  specsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.SIZES.spacing12,
    gap: theme.SIZES.spacing8,
  },
  specItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.SIZES.spacing4,
  },
  specText: {
    ...theme.FONTS.regular,
    fontSize: theme.SIZES.sm,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.SIZES.spacing16,
    gap: theme.SIZES.spacing8,
    flexWrap: 'wrap',
  },
  tag: {
    paddingHorizontal: theme.SIZES.spacing8,
    paddingVertical: theme.SIZES.spacing4,
    borderRadius: theme.SIZES.radiusSm,
  },
  tagText: {
    ...theme.FONTS.medium,
    fontSize: theme.SIZES.xs,
  },
  viewButton: {
    borderWidth: 1,
    borderRadius: theme.SIZES.radius,
    paddingVertical: theme.SIZES.spacing10,
    alignItems: 'center',
  },
  viewButtonText: {
    ...theme.FONTS.semiBold,
    fontSize: theme.SIZES.sm,
  },
});

export default ProductCard;
