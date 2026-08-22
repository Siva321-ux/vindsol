import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

export default function CartScreen({ navigation }) {
  const { colors, isDarkMode } = useTheme();
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartSubtotal,
    gstTotal,
    cartTotal,
  } = useCart();

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'VINDSOL10') {
      setDiscountPercent(10);
      Alert.alert('🎉 Promo Applied!', 'You saved 10% on your equipment order.');
    } else if (promoCode.trim().length > 0) {
      Alert.alert('Invalid Coupon', 'Use coupon code "VINDSOL10" for 10% off.');
    }
  };

  const discountAmount = Math.round(cartSubtotal * (discountPercent / 100));
  const finalPayable = Math.max(0, cartTotal - discountAmount);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    const primaryItem = cartItems[0];
    const combinedName = cartItems.length > 1
      ? `${primaryItem.product} + ${cartItems.length - 1} more item${cartItems.length > 2 ? 's' : ''}`
      : primaryItem.product;

    navigation.navigate('Payment', {
      product: {
        ...primaryItem,
        name: combinedName,
        price: `₹${finalPayable.toLocaleString('en-IN')}`,
        numericPrice: Math.round(finalPayable / 1.18),
      },
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Equipment Cart</Text>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>
            {cartCount} item{cartCount === 1 ? '' : 's'} ready for checkout
          </Text>
        </View>
        {cartItems.length > 0 && (
          <TouchableOpacity onPress={() => clearCart()} style={styles.clearBtn} activeOpacity={0.7}>
            <MaterialCommunityIcons name="trash-can-outline" size={20} color="#D32F2F" />
          </TouchableOpacity>
        )}
      </View>

      {cartItems.length > 0 ? (
        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          {/* Cart Item List */}
          <View style={styles.listSection}>
            {cartItems.map(item => (
              <View
                key={item.id}
                style={[styles.itemCard, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}
              >
                <View style={[styles.itemImgWrap, { backgroundColor: colors.primarySurface }]}>
                  {item.image ? (
                    <Image source={item.image} style={styles.itemImg} resizeMode="contain" />
                  ) : (
                    <MaterialCommunityIcons name="air-conditioner" size={30} color={colors.primary} />
                  )}
                </View>

                <View style={styles.itemInfo}>
                  <View style={styles.itemTitleRow}>
                    <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={1}>
                      {item.product}
                    </Text>
                    <TouchableOpacity onPress={() => removeFromCart(item.id)} style={{ padding: 2 }}>
                      <MaterialCommunityIcons name="close" size={18} color={colors.textLight} />
                    </TouchableOpacity>
                  </View>

                  <Text style={[styles.itemMeta, { color: colors.textSecondary }]}>
                    {item.model || item.capacity || 'VindSol Series'}
                  </Text>

                  <View style={styles.itemBottomRow}>
                    <Text style={[styles.itemPrice, { color: isDarkMode ? '#00D084' : '#085F45' }]}>
                      {item.price}
                    </Text>

                    {/* Quantity Controls */}
                    <View style={[styles.qtyWrap, { backgroundColor: colors.surface, borderColor: colors.borderLight, borderWidth: 1 }]}>
                      <TouchableOpacity
                        onPress={() => updateQuantity(item.id, -1)}
                        style={styles.qtyBtn}
                        activeOpacity={0.7}
                      >
                        <MaterialCommunityIcons name="minus" size={16} color={colors.text} />
                      </TouchableOpacity>
                      <Text style={[styles.qtyText, { color: colors.text }]}>{item.quantity}</Text>
                      <TouchableOpacity
                        onPress={() => updateQuantity(item.id, 1)}
                        style={styles.qtyBtn}
                        activeOpacity={0.7}
                      >
                        <MaterialCommunityIcons name="plus" size={16} color={colors.primary} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>

          {/* Coupon Code Section */}
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Apply Promo / Coupon</Text>
            <View style={styles.promoRow}>
              <TextInput
                style={[styles.promoInput, { color: colors.text, borderColor: colors.borderLight, backgroundColor: colors.surface }]}
                placeholder="Enter coupon (e.g. VINDSOL10)"
                placeholderTextColor={colors.textLight}
                value={promoCode}
                onChangeText={setPromoCode}
                autoCapitalize="characters"
              />
              <TouchableOpacity
                style={[styles.applyBtn, { backgroundColor: colors.primary }]}
                onPress={handleApplyPromo}
                activeOpacity={0.88}
              >
                <Text style={styles.applyBtnText}>Apply</Text>
              </TouchableOpacity>
            </View>
            {discountPercent > 0 && (
              <View style={styles.discountBadge}>
                <MaterialCommunityIcons name="tag-check" size={14} color="#00A86B" />
                <Text style={styles.discountBadgeText}>10% Extra Discount Applied!</Text>
              </View>
            )}
          </View>

          {/* Summary Breakdown */}
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Payment Breakdown</Text>

            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Subtotal ({cartCount} items)</Text>
              <Text style={[styles.summaryVal, { color: colors.text }]}>₹{cartSubtotal.toLocaleString('en-IN')}</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>GST (18%)</Text>
              <Text style={[styles.summaryVal, { color: colors.text }]}>₹{gstTotal.toLocaleString('en-IN')}</Text>
            </View>

            {discountAmount > 0 && (
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: '#00A86B' }]}>Coupon Discount (10%)</Text>
                <Text style={[styles.summaryVal, { color: '#00A86B' }]}>- ₹{discountAmount.toLocaleString('en-IN')}</Text>
              </View>
            )}

            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>On-Site Installation & Freight</Text>
              <Text style={[styles.summaryVal, { color: colors.primary }]}>FREE</Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

            <View style={styles.summaryRow}>
              <Text style={[styles.totalLabel, { color: colors.text }]}>Total Amount</Text>
              <Text style={[styles.totalVal, { color: isDarkMode ? '#00D084' : '#085F45' }]}>
                ₹{finalPayable.toLocaleString('en-IN')}
              </Text>
            </View>
          </View>
        </ScrollView>
      ) : (
        /* Empty Cart State */
        <View style={styles.emptyWrap}>
          <View style={[styles.emptyIconCircle, { backgroundColor: colors.primarySurface }]}>
            <MaterialCommunityIcons name="cart-off" size={48} color={colors.primary} />
          </View>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>Your Cart is Empty</Text>
          <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
            Browse our energy-efficient commercial and domestic heat pump systems to add items to your cart.
          </Text>
          <TouchableOpacity
            style={[styles.browseBtn, { backgroundColor: colors.primary }]}
            onPress={() => navigation.navigate('ProductsTab', { screen: 'ProductsScreen' })}
            activeOpacity={0.88}
          >
            <Text style={styles.browseBtnText}>Explore Products →</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Checkout Footer */}
      {cartItems.length > 0 && (
        <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.borderLight }]}>
          <TouchableOpacity
            style={[styles.checkoutBtn, { backgroundColor: colors.primary }]}
            onPress={handleCheckout}
            activeOpacity={0.88}
          >
            <MaterialCommunityIcons name="credit-card-outline" size={20} color="#FFFFFF" />
            <Text style={styles.checkoutBtnText}>Proceed to Checkout (₹{finalPayable.toLocaleString('en-IN')}) →</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    gap: 12,
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerSub: {
    fontSize: 12,
    marginTop: 1,
  },
  clearBtn: {
    padding: 6,
  },
  body: {
    padding: 16,
    paddingBottom: 100,
  },
  listSection: {
    gap: 12,
    marginBottom: 16,
  },
  itemCard: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
  },
  itemImgWrap: {
    width: 60,
    height: 60,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  itemImg: {
    width: '85%',
    height: '85%',
  },
  itemInfo: {
    flex: 1,
  },
  itemTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    fontSize: 15,
    fontWeight: '800',
    flex: 1,
    marginRight: 6,
  },
  itemMeta: {
    fontSize: 12,
    marginTop: 2,
    marginBottom: 8,
  },
  itemBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '800',
  },
  qtyWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    height: 32,
    paddingHorizontal: 4,
  },
  qtyBtn: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    fontSize: 13,
    fontWeight: '800',
    paddingHorizontal: 8,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 12,
  },
  promoRow: {
    flexDirection: 'row',
    gap: 10,
  },
  promoInput: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    height: 44,
    fontSize: 13,
  },
  applyBtn: {
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  discountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    backgroundColor: '#E6F4F0',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  discountBadgeText: {
    color: '#00A86B',
    fontSize: 12,
    fontWeight: '700',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 13,
  },
  summaryVal: {
    fontSize: 13,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
  },
  totalVal: {
    fontSize: 18,
    fontWeight: '900',
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    marginTop: 40,
  },
  emptyIconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  browseBtn: {
    paddingHorizontal: 24,
    paddingVertical: 13,
    borderRadius: 14,
  },
  browseBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    borderTopWidth: 1,
  },
  checkoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 14,
    gap: 8,
  },
  checkoutBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
