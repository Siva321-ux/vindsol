import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, FlatList,
  TouchableOpacity, TextInput, ScrollView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import * as api from '../services/api';

const FILTERS = ['All', 'Active', 'Completed', 'Cancelled'];

export const ORDERS = [
  { id: 'VND-2026-001', product: 'VindSol Pro 15kW',        date: '28 Jul 2026', status: 'Delivered',  price: '₹1,24,500', capacity: '15 kW', category: 'Completed', model: 'VS-PRO-15' },
  { id: 'VND-2026-002', product: 'VindSol Commercial 30kW', date: '02 Aug 2026', status: 'Processing', price: '₹2,85,000', capacity: '30 kW', category: 'Active',    model: 'VS-COM-30' },
  { id: 'VND-2026-003', product: 'VindSol Domestic 8kW',    date: '05 Aug 2026', status: 'Shipped',    price: '₹68,000',   capacity: '8 kW',  category: 'Active',    model: 'VS-DOM-8' },
  { id: 'VND-2026-004', product: 'VindSol Pool Heater 20kW',date: '10 Jun 2026', status: 'Delivered',  price: '₹1,95,000', capacity: '20 kW', category: 'Completed', model: 'VS-POOL-20' },
  { id: 'VND-2026-005', product: 'VindSol Eco 5kW',         date: '15 May 2026', status: 'Cancelled',  price: '₹45,000',   capacity: '5 kW',  category: 'Cancelled', model: 'VS-ECO-5' },
];

export const STATUS_CONFIG = {
  Delivered:  { color: '#1B5E20', bg: '#E8F5E9', icon: 'check-circle-outline' },
  Processing: { color: '#E65100', bg: '#FFF3E0', icon: 'progress-clock' },
  Shipped:    { color: '#0D47A1', bg: '#E3F2FD', icon: 'truck-fast-outline' },
  Cancelled:  { color: '#B71C1C', bg: '#FFEBEE', icon: 'close-circle-outline' },
};

const OrderCard = ({ item, onPress }) => {
  const sc = STATUS_CONFIG[item.status];
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(item)} activeOpacity={0.85}>
      <View style={styles.cardRow}>
        {/* Icon */}
        <View style={styles.iconWrap}>
          <MaterialCommunityIcons name="air-conditioner" size={26} color={COLORS.primary} />
        </View>

        {/* Info */}
        <View style={styles.cardInfo}>
          <Text style={styles.productName} numberOfLines={1}>{item.product}</Text>
          <Text style={styles.orderId}>#{item.id} · {item.date}</Text>
          <View style={[styles.badge, { backgroundColor: sc.bg }]}>
            <MaterialCommunityIcons name={sc.icon} size={12} color={sc.color} />
            <Text style={[styles.badgeText, { color: sc.color }]}>{item.status}</Text>
          </View>
        </View>

        {/* Price + chevron */}
        <View style={styles.cardRight}>
          <Text style={styles.price}>{item.price}</Text>
          <MaterialCommunityIcons name="chevron-right" size={20} color={COLORS.textLight} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function MyOrdersScreen({ navigation }) {
  const [ordersList, setOrdersList] = useState(ORDERS);
  const [filter, setFilter]         = useState('All');
  const [search, setSearch]         = useState('');

  useFocusEffect(
    React.useCallback(() => {
      let isMounted = true;
      const fetchOrders = async () => {
        try {
          const res = await api.getOrders();
          if (isMounted && res && res.orders && res.orders.length > 0) {
            const mapped = res.orders.map(o => ({
              id: o.orderId || o.id,
              product: o.product,
              model: o.model,
              date: o.date || new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
              status: o.status || 'Confirmed & Processing',
              price: o.price,
              capacity: o.capacity,
              category: o.status === 'Delivered' ? 'Completed' : (o.status === 'Cancelled' ? 'Cancelled' : 'Active'),
              address: o.address,
              phone: o.phone,
            }));

            // Combine fetched MongoDB orders with existing sample orders
            setOrdersList([...mapped, ...ORDERS]);
          }
        } catch (err) {
          console.warn('[MyOrdersScreen] Fetch backend orders warning:', err.message);
        }
      };

      fetchOrders();
      return () => { isMounted = false; };
    }, [])
  );

  const data = ordersList.filter(o => {
    const fOk = filter === 'All' || o.category === filter;
    const sOk = !search || o.product.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search);
    return fOk && sOk;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Orders</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <MaterialCommunityIcons name="magnify" size={20} color={COLORS.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search order or product…"
          placeholderTextColor={COLORS.textLight}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <MaterialCommunityIcons name="close-circle" size={18} color={COLORS.textLight} />
          </TouchableOpacity>
        )}
      </View>

      {/* Filter chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}
        style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
        {FILTERS.map(f => (
          <TouchableOpacity key={f}
            style={[styles.chip, filter === f && styles.chipActive]}
            onPress={() => setFilter(f)}>
            <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* List */}
      <FlatList
        data={data}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <OrderCard item={item} onPress={o => navigation.navigate('OrderDetail', { order: o })} />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <MaterialCommunityIcons name="package-variant" size={60} color={COLORS.textLight} />
            <Text style={styles.emptyTitle}>No orders found</Text>
            <Text style={styles.emptyText}>Try adjusting your filters</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#F7F8FA' },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  back:        { padding: 4 },
  headerTitle: { fontSize: SIZES.lg, ...FONTS.bold, color: COLORS.text },

  searchWrap:  { flexDirection: 'row', alignItems: 'center', margin: 16, paddingHorizontal: 14, paddingVertical: 10, backgroundColor: '#fff', borderRadius: 14, ...SHADOWS.small, gap: 8 },
  searchInput: { flex: 1, fontSize: SIZES.base, color: COLORS.text },

  filterScroll:  { flexGrow: 0 },
  filterContent: { paddingHorizontal: 16, paddingBottom: 12, gap: 8 },
  chip:          { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: COLORS.borderLight },
  chipActive:    { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText:      { fontSize: SIZES.sm, ...FONTS.medium, color: COLORS.textSecondary },
  chipTextActive:{ color: '#fff' },

  list:        { paddingHorizontal: 16, paddingBottom: 24 },
  card:        { backgroundColor: '#fff', borderRadius: 18, marginBottom: 12, padding: 16, ...SHADOWS.card },
  cardRow:     { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconWrap:    { width: 52, height: 52, borderRadius: 14, backgroundColor: COLORS.primarySurface, alignItems: 'center', justifyContent: 'center' },
  cardInfo:    { flex: 1, gap: 3 },
  productName: { fontSize: SIZES.base, ...FONTS.semiBold, color: COLORS.text },
  orderId:     { fontSize: SIZES.xs, color: COLORS.textSecondary },
  badge:       { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20, gap: 4, marginTop: 2 },
  badgeText:   { fontSize: 10, ...FONTS.semiBold },
  cardRight:   { alignItems: 'flex-end', gap: 4 },
  price:       { fontSize: SIZES.base, ...FONTS.bold, color: COLORS.text },

  empty:       { alignItems: 'center', paddingVertical: 60, gap: 8 },
  emptyTitle:  { fontSize: SIZES.md, ...FONTS.semiBold, color: COLORS.textSecondary },
  emptyText:   { fontSize: SIZES.sm, color: COLORS.textLight },
});
