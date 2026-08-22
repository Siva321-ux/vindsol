import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { useOrders } from '../context/OrdersContext';

export const ORDERS = [];
export const INITIAL_ORDERS = [];

export const STATUS_CONFIG = {
  Delivered:  { color: '#00A86B', darkColor: '#00D084', bg: '#E6F4F0', darkBg: 'rgba(0, 208, 132, 0.15)', icon: 'check-circle-outline' },
  Processing: { color: '#E65100', darkColor: '#FFB74D', bg: '#FFF3E0', darkBg: 'rgba(255, 152, 0, 0.15)', icon: 'progress-clock' },
  Shipped:    { color: '#1565C0', darkColor: '#64B5F6', bg: '#E3F2FD', darkBg: 'rgba(33, 150, 243, 0.15)', icon: 'truck-fast-outline' },
  Cancelled:  { color: '#D32F2F', darkColor: '#EF5350', bg: '#FFEBEE', darkBg: 'rgba(239, 83, 80, 0.15)', icon: 'close-circle-outline' },
};

const STEPS = ['Ordered', 'Packed', 'Shipped', 'Delivered'];

const OrderCard = ({ item, onPress, isDarkMode, colors }) => {
  const sc = STATUS_CONFIG[item.status] || STATUS_CONFIG.Processing;
  const statusBg = isDarkMode ? sc.darkBg : sc.bg;
  const statusColor = isDarkMode ? sc.darkColor : sc.color;

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.borderLight,
        },
      ]}
      onPress={() => onPress(item)}
      activeOpacity={0.88}
    >
      {/* Card Header: Product Type & Order ID */}
      <View style={styles.cardTopRow}>
        <View style={[styles.typeBadge, { backgroundColor: colors.primarySurface }]}>
          <Text style={[styles.typeBadgeText, { color: colors.primary }]}>{item.type}</Text>
        </View>
        <Text style={[styles.orderIdText, { color: colors.textSecondary }]}>#{item.id}</Text>
      </View>

      {/* Main Row: Genuine Product Image, Title & Dominant Price */}
      <View style={styles.cardMainRow}>
        <View style={[styles.iconWrap, { backgroundColor: colors.primarySurface }]}>
          {item.image ? (
            <Image source={item.image} style={styles.orderImg} resizeMode="contain" />
          ) : (
            <MaterialCommunityIcons name={item.icon || "air-conditioner"} size={26} color={colors.primary} />
          )}
        </View>

        <View style={styles.productInfo}>
          <Text style={[styles.productName, { color: colors.text }]} numberOfLines={1}>
            {item.product}
          </Text>
          <Text style={[styles.capacityText, { color: colors.textSecondary }]}>
            {item.capacity} • {item.date}
          </Text>
        </View>

        <View style={styles.priceWrap}>
          <Text style={[styles.priceText, { color: isDarkMode ? '#00D084' : '#085F45' }]}>{item.price}</Text>
        </View>
      </View>

      {/* Status & Warranty Badges */}
      <View style={styles.badgesRow}>
        <View style={[styles.statusBadge, { backgroundColor: statusBg }]}>
          <MaterialCommunityIcons name={sc.icon} size={13} color={statusColor} />
          <Text style={[styles.statusBadgeText, { color: statusColor }]}>{item.status}</Text>
        </View>

        {item.status === 'Delivered' && (
          <View style={[styles.warrantyBadge, { backgroundColor: isDarkMode ? 'rgba(0, 208, 132, 0.12)' : '#E6F4F0' }]}>
            <MaterialCommunityIcons name="shield-check" size={13} color={isDarkMode ? '#00D084' : '#00A86B'} />
            <Text style={[styles.warrantyBadgeText, { color: isDarkMode ? '#00D084' : '#00A86B' }]}>
              {item.warranty}
            </Text>
          </View>
        )}

        {item.savings !== 'N/A' && (
          <View style={[styles.savingsBadge, { backgroundColor: isDarkMode ? 'rgba(255, 184, 0, 0.12)' : '#FFF8E1' }]}>
            <Text style={[styles.savingsBadgeText, { color: isDarkMode ? '#FFB800' : '#E65100' }]}>
              ⚡ Est. Savings: {item.savings}
            </Text>
          </View>
        )}
      </View>

      {/* Order Progress Timeline Tracker (for non-cancelled orders) */}
      {item.stepIndex >= 0 && (
        <View style={[styles.timelineWrap, { backgroundColor: isDarkMode ? '#0E1713' : '#F4F8F6' }]}>
          <View style={styles.timelineHeader}>
            <Text style={[styles.timelineTitle, { color: colors.text }]}>Order Status Timeline</Text>
            <Text style={[styles.timelineStepCount, { color: colors.textSecondary }]}>
              Step {Math.min(item.stepIndex + 1, 4)} of 4
            </Text>
          </View>

          <View style={styles.stepTrackRow}>
            {STEPS.map((step, idx) => {
              const isDone = idx < item.stepIndex;
              const isCurrent = idx === item.stepIndex;

              let dotStyle = styles.stepDotPending;
              let textStyle = { color: colors.textLight };

              if (isDone || isCurrent) {
                dotStyle = isCurrent ? styles.stepDotActive : styles.stepDotDone;
                textStyle = { color: colors.text, fontWeight: '700' };
              }

              return (
                <React.Fragment key={step}>
                  <View style={styles.stepItem}>
                    <View style={[styles.stepDot, dotStyle]}>
                      {isDone && <MaterialCommunityIcons name="check" size={10} color="#FFFFFF" />}
                      {isCurrent && <View style={styles.stepDotInner} />}
                    </View>
                    <Text style={[styles.stepText, textStyle]}>{step}</Text>
                  </View>
                  {idx < STEPS.length - 1 && (
                    <View
                      style={[
                        styles.stepLine,
                        idx < item.stepIndex ? styles.stepLineDone : null,
                      ]}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </View>
        </View>
      )}

      {/* Card Action Footer */}
      <View style={[styles.cardFooter, { borderTopColor: colors.borderLight }]}>
        <Text style={[styles.modelTag, { color: colors.textSecondary }]}>Model: {item.model}</Text>
        <View style={styles.ctaLinkRow}>
          <Text style={[styles.ctaLinkText, { color: colors.primary }]}>View Details</Text>
          <Feather name="arrow-right" size={14} color={colors.primary} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function MyOrdersScreen({ navigation }) {
  const { colors, isDarkMode } = useTheme();
  const { orders } = useOrders();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const totalInvestment = orders.reduce((sum, o) => sum + (o.numericPrice || 0), 0);
  const deliveredCount = orders.filter(o => o.status === 'Delivered').length;
  const activeCount = orders.filter(o => o.status === 'Processing' || o.status === 'Shipped' || o.category === 'Active').length;
  const cancelledCount = orders.filter(o => o.status === 'Cancelled' || o.category === 'Cancelled').length;

  const counts = {
    All: orders.length,
    Active: activeCount,
    Completed: deliveredCount,
    Cancelled: cancelledCount,
  };

  const filterTabs = [
    { label: `All (${counts.All})`, val: 'All' },
    { label: `Active (${counts.Active})`, val: 'Active' },
    { label: `Completed (${counts.Completed})`, val: 'Completed' },
    { label: `Cancelled (${counts.Cancelled})`, val: 'Cancelled' },
  ];

  const data = orders.filter(o => {
    const isCompleted = o.status === 'Delivered' || o.category === 'Completed';
    const isCancelled = o.status === 'Cancelled' || o.category === 'Cancelled';
    const isActive = !isCompleted && !isCancelled;

    let categoryOk = true;
    if (filter === 'Active') categoryOk = isActive;
    if (filter === 'Completed') categoryOk = isCompleted;
    if (filter === 'Cancelled') categoryOk = isCancelled;

    const searchOk = !search || (o.product || '').toLowerCase().includes(search.toLowerCase()) || (o.id || '').toLowerCase().includes(search.toLowerCase());
    return categoryOk && searchOk;
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Enterprise Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTextWrap}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>My Orders</Text>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>Manage your purchases, warranties & installations</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Investment & Order Summary Card */}
        <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <View style={styles.summaryTopRow}>
            <View>
              <Text style={[styles.summaryMetaLabel, { color: colors.textSecondary }]}>TOTAL INVESTMENT</Text>
              <Text style={[styles.summaryTotalText, { color: isDarkMode ? '#00D084' : '#085F45' }]}>
                {totalInvestment > 0 ? `₹${totalInvestment.toLocaleString('en-IN')}` : '₹0'}
              </Text>
            </View>
            <View style={styles.summaryBadge}>
              <MaterialCommunityIcons name="shield-check" size={14} color="#00D084" />
              <Text style={styles.summaryBadgeText}>{orders.length} System{orders.length === 1 ? '' : 's'}</Text>
            </View>
          </View>

          <View style={styles.summaryStatsRow}>
            <View style={styles.summaryStatItem}>
              <Text style={[styles.summaryStatVal, { color: colors.text }]}>{deliveredCount}</Text>
              <Text style={[styles.summaryStatLab, { color: colors.textSecondary }]}>Delivered</Text>
            </View>
            <View style={[styles.summaryStatDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.summaryStatItem}>
              <Text style={[styles.summaryStatVal, { color: colors.text }]}>{activeCount}</Text>
              <Text style={[styles.summaryStatLab, { color: colors.textSecondary }]}>Active</Text>
            </View>
            <View style={[styles.summaryStatDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.summaryStatItem}>
              <Text style={[styles.summaryStatVal, { color: colors.primary }]}>
                {orders.length > 0 ? `₹${(orders.length * 28000).toLocaleString('en-IN')}/yr` : '₹0/yr'}
              </Text>
              <Text style={[styles.summaryStatLab, { color: colors.textSecondary }]}>Est. Savings</Text>
            </View>
          </View>
        </View>

        {/* Refined Search Bar */}
        <View style={[styles.searchWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <MaterialCommunityIcons name="magnify" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search orders..."
            placeholderTextColor={colors.textLight}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <MaterialCommunityIcons name="close-circle" size={18} color={colors.textLight} />
            </TouchableOpacity>
          )}
        </View>

        {/* Filter Chips with Counts */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          {filterTabs.map(tab => {
            const isActive = filter === tab.val;
            return (
              <TouchableOpacity
                key={tab.val}
                style={[
                  styles.chip,
                  {
                    backgroundColor: isActive ? colors.primary : colors.card,
                    borderColor: isActive ? colors.primary : colors.borderLight,
                  },
                ]}
                onPress={() => setFilter(tab.val)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.chipText,
                    {
                      color: isActive ? '#FFFFFF' : colors.textSecondary,
                      fontWeight: isActive ? '700' : '600',
                    },
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Orders List */}
        {data.length > 0 ? (
          <View style={styles.listContainer}>
            {data.map(item => (
              <OrderCard
                key={item.id}
                item={item}
                isDarkMode={isDarkMode}
                colors={colors}
                onPress={o => navigation.navigate('OrderDetail', { orderId: o.id })}
              />
            ))}
          </View>
        ) : (
          <View style={[styles.emptyCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <View style={[styles.emptyIconWrap, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="package-variant-closed" size={48} color={colors.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No Orders Placed Yet</Text>
            <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
              Explore our energy-efficient heat pumps and thermodynamic solar heating systems to place an order.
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
      </ScrollView>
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
  },
  backBtn: {
    padding: 6,
    marginRight: 10,
  },
  headerTextWrap: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerSub: {
    fontSize: 11,
    marginTop: 1,
  },

  /* Investment Summary Widget */
  summaryCard: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    ...SHADOWS.small,
  },
  summaryTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  summaryMetaLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  summaryTotalText: {
    fontSize: 24,
    fontWeight: '900',
    marginTop: 2,
  },
  summaryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 208, 132, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    gap: 4,
  },
  summaryBadgeText: {
    color: '#00A86B',
    fontSize: 11,
    fontWeight: '700',
  },
  summaryStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  summaryStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryStatVal: {
    fontSize: 14,
    fontWeight: '800',
  },
  summaryStatLab: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  summaryStatDivider: {
    width: 1,
    height: 18,
  },

  /* Search */
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 12,
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    height: '100%',
  },

  /* Filter Scroll */
  filterScroll: {
    flexGrow: 0,
    marginBottom: 16,
  },
  filterContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
  },

  /* List & Cards */
  listContainer: {
    paddingHorizontal: 16,
    gap: 14,
  },
  card: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    ...SHADOWS.small,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  typeBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  orderIdText: {
    fontSize: 11,
    fontWeight: '600',
  },

  cardMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  orderImg: {
    width: '85%',
    height: '85%',
  },
  productInfo: {
    flex: 1,
    marginRight: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: '800',
  },
  capacityText: {
    fontSize: 11,
    marginTop: 2,
  },
  priceWrap: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: 18,
    fontWeight: '800',
  },

  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  warrantyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  warrantyBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  savingsBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  savingsBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },

  /* Timeline Tracker */
  timelineWrap: {
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  timelineTitle: {
    fontSize: 11,
    fontWeight: '700',
  },
  timelineStepCount: {
    fontSize: 10,
    fontWeight: '600',
  },
  stepTrackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  stepItem: {
    alignItems: 'center',
  },
  stepDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 3,
  },
  stepDotDone: {
    backgroundColor: '#00A86B',
  },
  stepDotActive: {
    backgroundColor: '#00A86B',
    borderWidth: 2.5,
    borderColor: 'rgba(0, 168, 107, 0.3)',
  },
  stepDotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  stepDotPending: {
    backgroundColor: '#CCCCCC',
  },
  stepLine: {
    flex: 1,
    height: 2.5,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 4,
    marginBottom: 14,
  },
  stepLineDone: {
    backgroundColor: '#00A86B',
  },
  stepText: {
    fontSize: 9,
    fontWeight: '600',
  },

  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
  },
  modelTag: {
    fontSize: 11,
  },
  ctaLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ctaLinkText: {
    fontSize: 12,
    fontWeight: '700',
  },

  /* Empty State */
  emptyCard: {
    alignItems: 'center',
    paddingVertical: 36,
    paddingHorizontal: 24,
    marginHorizontal: 16,
    borderRadius: 22,
    borderWidth: 1,
    ...SHADOWS.small,
  },
  emptyIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  emptySub: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 18,
  },
  browseBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
  },
  browseBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
