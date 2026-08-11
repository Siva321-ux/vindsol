import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useSaved } from '../context/SavedContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const SavedScreen = ({ navigation }) => {
  const { savedList, removeSaved } = useSaved();
  const { cartItems, updateQuantity, removeFromCart, totalItemsCount } = useCart();
  const { colors } = useTheme();

  const [activeTab, setActiveTab] = useState('cart'); // 'cart' | 'bookmarks'

  // Calculate cart total numbers
  const cartSubtotal = cartItems.reduce((sum, item) => {
    const p = item.product;
    const priceStr = p.price || p.priceRange || '335000';
    const numeric = parseInt(String(priceStr).replace(/[^0-9]/g, ''), 10) || 335000;
    return sum + (numeric * item.quantity);
  }, 0);

  const gst = Math.round(cartSubtotal * 0.18);
  const cartTotalPayable = cartSubtotal + gst;

  // ── Render Cart Empty State ──
  const renderCartEmpty = () => (
    <View style={styles.emptyContainer}>
      <View style={[styles.emptyIconContainer, { backgroundColor: colors.surface }]}>
        <MaterialCommunityIcons name="cart-outline" size={64} color={colors.textLight} />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>Your Cart is Empty</Text>
      <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
        Add heat pumps with your custom quantities to configure your order.
      </Text>
      <TouchableOpacity
        style={[styles.browseButton, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('ProductsTab')}
        activeOpacity={0.85}
      >
        <Text style={styles.browseButtonText}>Explore Products Catalog</Text>
      </TouchableOpacity>
    </View>
  );

  // ── Render Bookmarks Empty State ──
  const renderBookmarksEmpty = () => (
    <View style={styles.emptyContainer}>
      <View style={[styles.emptyIconContainer, { backgroundColor: colors.surface }]}>
        <MaterialCommunityIcons name="bookmark-outline" size={64} color={colors.textLight} />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>No Saved Bookmarks</Text>
      <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
        Products you bookmark will appear here for quick access.
      </Text>
      <TouchableOpacity
        style={[styles.browseButton, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('ProductsTab')}
        activeOpacity={0.85}
      >
        <Text style={styles.browseButtonText}>Browse Products</Text>
      </TouchableOpacity>
    </View>
  );

  // ── Render Cart Item ──
  const renderCartItem = ({ item }) => {
    const p = item.product;
    const pId = p.id || p.model;
    const name = p.name || p.model;
    const cap = p.capacity ? `${p.capacity} ${p.capacityUnit || 'kW'}` : `${p.heatingCapacityKW || 20} kW`;
    const priceStr = p.price || p.priceRange || '₹3,35,000';
    const numeric = parseInt(String(priceStr).replace(/[^0-9]/g, ''), 10) || 335000;
    const itemSubtotal = numeric * item.quantity;

    return (
      <View style={[styles.cartCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
        <View style={styles.cartCardTop}>
          <View style={[styles.imageContainer, { backgroundColor: colors.primarySurface }]}>
            <Text style={[styles.placeholderText, { color: colors.primary }]}>VINDSOL</Text>
            <MaterialCommunityIcons name="air-conditioner" size={28} color={colors.primary} />
          </View>

          <View style={styles.itemInfo}>
            <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={1}>{name}</Text>
            <Text style={[styles.itemDesc, { color: colors.textSecondary }]}>{cap} · COP {p.cop || '4.4'}</Text>
            <Text style={[styles.itemUnitPrice, { color: colors.textSecondary }]}>
              Unit: {priceStr}
            </Text>
          </View>

          <TouchableOpacity style={styles.deleteBtn} onPress={() => removeFromCart(pId)}>
            <MaterialCommunityIcons name="trash-can-outline" size={22} color={colors.error || '#F87171'} />
          </TouchableOpacity>
        </View>

        <View style={[styles.cardDivider, { backgroundColor: colors.borderLight }]} />

        {/* User-Defined Quantity Controls & Item Subtotal */}
        <View style={styles.cartCardBottom}>
          <View style={[styles.stepperContainer, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
            <TouchableOpacity
              style={[styles.stepBtn, { backgroundColor: colors.card }]}
              onPress={() => updateQuantity(pId, item.quantity - 1)}
            >
              <MaterialCommunityIcons name="minus" size={18} color={colors.text} />
            </TouchableOpacity>

            <Text style={[styles.qtyText, { color: colors.text }]}>{item.quantity}</Text>

            <TouchableOpacity
              style={[styles.stepBtn, { backgroundColor: colors.card }]}
              onPress={() => updateQuantity(pId, item.quantity + 1)}
            >
              <MaterialCommunityIcons name="plus" size={18} color={colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.itemSubtotalWrap}>
            <Text style={[styles.subtotalLabel, { color: colors.textSecondary }]}>Subtotal</Text>
            <Text style={[styles.itemSubtotalVal, { color: colors.primary }]}>₹{itemSubtotal.toLocaleString()}</Text>
          </View>
        </View>
      </View>
    );
  };

  // ── Render Saved Bookmark Item ──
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
          <Text style={[styles.placeholderText, { color: colors.primary }]}>VINDSOL</Text>
          <MaterialCommunityIcons name="air-conditioner" size={28} color={colors.primary} />
        </View>
        <View style={styles.itemInfo}>
          <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={1}>{name}</Text>
          <Text style={[styles.itemDesc, { color: colors.textSecondary }]}>{cap} | COP {item.cop}</Text>
          <Text style={[styles.itemPrice, { color: colors.primary }]}>{price}</Text>
        </View>
        <TouchableOpacity style={styles.removeButton} onPress={() => removeSaved(pId)}>
          <MaterialCommunityIcons name="bookmark" size={24} color={colors.primary} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  const handleProceedToCheckout = () => {
    const firstItem = cartItems[0]?.product || { name: 'VindSol Heat Pump System', price: `₹${cartSubtotal.toLocaleString()}` };
    navigation.navigate('Payment', {
      product: {
        ...firstItem,
        price: `₹${cartSubtotal.toLocaleString()}`,
      },
      cartItems: cartItems,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      
      {/* Header Bar */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Shopping & Saved</Text>
      </View>

      {/* Segmented Switcher Bar */}
      <View style={[styles.segmentWrap, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
        <TouchableOpacity
          style={[
            styles.segmentBtn,
            activeTab === 'cart' && { backgroundColor: colors.card, borderColor: colors.primary, borderWidth: 1 },
          ]}
          onPress={() => setActiveTab('cart')}
        >
          <MaterialCommunityIcons
            name="cart-outline"
            size={18}
            color={activeTab === 'cart' ? colors.primary : colors.textSecondary}
          />
          <Text
            style={[
              styles.segmentText,
              { color: activeTab === 'cart' ? colors.primary : colors.textSecondary },
            ]}
          >
            My Cart ({totalItemsCount})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.segmentBtn,
            activeTab === 'bookmarks' && { backgroundColor: colors.card, borderColor: colors.primary, borderWidth: 1 },
          ]}
          onPress={() => setActiveTab('bookmarks')}
        >
          <MaterialCommunityIcons
            name="bookmark-outline"
            size={18}
            color={activeTab === 'bookmarks' ? colors.primary : colors.textSecondary}
          />
          <Text
            style={[
              styles.segmentText,
              { color: activeTab === 'bookmarks' ? colors.primary : colors.textSecondary },
            ]}
          >
            Bookmarks ({savedList.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Main Tab Views */}
      {activeTab === 'cart' ? (
        cartItems.length === 0 ? (
          renderCartEmpty()
        ) : (
          <View style={{ flex: 1 }}>
            <FlatList
              data={cartItems}
              renderItem={renderCartItem}
              keyExtractor={(item) => item.product.id || item.product.model}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                <View style={[styles.cartSummaryCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
                  <Text style={[styles.summaryTitle, { color: colors.text }]}>Order Price Summary</Text>

                  <View style={styles.summaryRow}>
                    <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Subtotal ({totalItemsCount} units)</Text>
                    <Text style={[styles.summaryVal, { color: colors.text }]}>₹{cartSubtotal.toLocaleString()}</Text>
                  </View>

                  <View style={styles.summaryRow}>
                    <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>GST (18%)</Text>
                    <Text style={[styles.summaryVal, { color: colors.text }]}>₹{gst.toLocaleString()}</Text>
                  </View>

                  <View style={styles.summaryRow}>
                    <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Delivery & Site Inspection</Text>
                    <Text style={[styles.freeTag, { color: colors.primary }]}>FREE</Text>
                  </View>

                  <View style={[styles.cardDivider, { backgroundColor: colors.borderLight }]} />

                  <View style={styles.summaryRow}>
                    <Text style={[styles.totalPayableLabel, { color: colors.text }]}>Total Amount Payable</Text>
                    <Text style={[styles.totalPayableVal, { color: colors.primary }]}>₹{cartTotalPayable.toLocaleString()}</Text>
                  </View>

                  <TouchableOpacity
                    style={[styles.checkoutBtn, { backgroundColor: colors.primary }]}
                    onPress={handleProceedToCheckout}
                    activeOpacity={0.88}
                  >
                    <Text style={styles.checkoutBtnText}>Proceed to Payment (₹{cartTotalPayable.toLocaleString()})</Text>
                    <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              }
            />
          </View>
        )
      ) : savedList.length === 0 ? (
        renderBookmarksEmpty()
      ) : (
        <FlatList
          data={savedList}
          renderItem={renderSavedItem}
          keyExtractor={(item) => item.id || item.model}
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
  },
  header: {
    paddingHorizontal: SIZES.spacing20,
    paddingTop: SIZES.spacing20,
    paddingBottom: SIZES.spacing16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: SIZES.xxl,
    ...FONTS.bold,
  },
  segmentWrap: {
    flexDirection: 'row',
    marginHorizontal: SIZES.spacing16,
    marginVertical: SIZES.spacing12,
    padding: 4,
    borderRadius: SIZES.radiusFull,
    borderWidth: 1,
    gap: 6,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: SIZES.radiusFull,
    gap: 8,
  },
  segmentText: {
    fontSize: SIZES.sm,
    ...FONTS.semiBold,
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
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SIZES.spacing24,
  },
  emptyTitle: {
    fontSize: SIZES.xl,
    ...FONTS.bold,
    marginBottom: SIZES.spacing8,
  },
  emptySubtitle: {
    fontSize: SIZES.base,
    textAlign: 'center',
    marginBottom: SIZES.spacing32,
  },
  browseButton: {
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
    paddingBottom: 110,
  },
  cartCard: {
    borderRadius: SIZES.radiusLg,
    padding: SIZES.spacing16,
    marginBottom: SIZES.spacing14,
    ...SHADOWS.card,
  },
  cartCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageContainer: {
    width: 64,
    height: 64,
    borderRadius: SIZES.radiusSm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 8,
    ...FONTS.bold,
    letterSpacing: 1,
  },
  itemInfo: {
    flex: 1,
    marginLeft: SIZES.spacing14,
  },
  itemName: {
    fontSize: SIZES.base,
    ...FONTS.bold,
    marginBottom: 2,
  },
  itemDesc: {
    fontSize: SIZES.xs,
    marginBottom: 2,
  },
  itemUnitPrice: {
    fontSize: SIZES.xs,
  },
  deleteBtn: {
    padding: 8,
  },
  cardDivider: {
    height: 1,
    marginVertical: 12,
  },
  cartCardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: SIZES.radiusFull,
    borderWidth: 1,
    padding: 3,
  },
  stepBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    width: 36,
    textAlign: 'center',
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
  itemSubtotalWrap: {
    alignItems: 'flex-end',
  },
  subtotalLabel: {
    fontSize: SIZES.xs,
  },
  itemSubtotalVal: {
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
  savedCard: {
    flexDirection: 'row',
    borderRadius: SIZES.radiusMd,
    marginBottom: SIZES.spacing12,
    padding: SIZES.spacing12,
    ...SHADOWS.card,
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
  removeButton: {
    padding: SIZES.spacing8,
  },
  cartSummaryCard: {
    borderRadius: SIZES.radiusLg,
    padding: 20,
    marginTop: 10,
    gap: 12,
    ...SHADOWS.card,
  },
  summaryTitle: {
    fontSize: SIZES.base,
    ...FONTS.bold,
    marginBottom: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: SIZES.sm,
  },
  summaryVal: {
    fontSize: SIZES.sm,
    ...FONTS.semiBold,
  },
  freeTag: {
    fontSize: SIZES.sm,
    ...FONTS.bold,
  },
  totalPayableLabel: {
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
  totalPayableVal: {
    fontSize: SIZES.xl,
    ...FONTS.bold,
  },
  checkoutBtn: {
    flexDirection: 'row',
    height: 52,
    borderRadius: SIZES.radiusFull,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    gap: 8,
  },
  checkoutBtnText: {
    color: '#FFFFFF',
    fontSize: SIZES.base,
    ...FONTS.bold,
  },
});

export default SavedScreen;
