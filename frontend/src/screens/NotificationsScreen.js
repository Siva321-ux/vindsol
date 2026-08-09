import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  ScrollView, TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';

const NOTIFICATIONS = [
  {
    id: 'n1', group: 'Today', type: 'order', icon: 'truck-fast', color: '#1565C0', bg: '#E3F2FD',
    title: 'Order Shipped',
    message: 'VindSol Domestic 8kW has been dispatched. Expected delivery: 10 Aug 2026.',
    time: '9:45 AM', read: false,
  },
  {
    id: 'n2', group: 'Today', type: 'alert', icon: 'lightning-bolt', color: '#E65100', bg: '#FFF3E0',
    title: 'Calculation Insight',
    message: 'Your Pool Heater calculation can be optimised — switch to R32 refrigerant for 8% higher efficiency.',
    time: '7:12 AM', read: false,
  },
  {
    id: 'n3', group: 'Earlier', type: 'order', icon: 'check-circle', color: '#1B5E20', bg: '#E8F5E9',
    title: 'Order Delivered',
    message: 'VindSol Pro 15kW has been successfully delivered. Rate your experience.',
    time: '28 Jul', read: true,
  },
  {
    id: 'n4', group: 'Earlier', type: 'system', icon: 'bell-badge', color: '#6A1B9A', bg: '#F3E5F5',
    title: 'Maintenance Reminder',
    message: 'Annual servicing for VS-PRO-15 is due in 30 days. Schedule now to avoid warranty lapse.',
    time: '25 Jul', read: true,
  },
  {
    id: 'n5', group: 'Earlier', type: 'offer', icon: 'tag-heart', color: '#B71C1C', bg: '#FFEBEE',
    title: 'Special Offer',
    message: 'Get 5% off on Commercial heat pumps this month. Use code: COMM5AUG.',
    time: '20 Jul', read: true,
  },
];

const GROUPS = ['Today', 'Earlier'];

export default function NotificationsScreen({ navigation }) {
  const [notes, setNotes] = useState(NOTIFICATIONS);

  const markRead = id => setNotes(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const unread   = notes.filter(n => !n.read).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        {unread > 0
          ? <View style={styles.unreadBadge}><Text style={styles.unreadText}>{unread}</Text></View>
          : <View style={{ width: 24 }} />
        }
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {GROUPS.map(group => {
          const items = notes.filter(n => n.group === group);
          if (!items.length) return null;
          return (
            <View key={group}>
              <Text style={styles.groupLabel}>{group}</Text>
              {items.map(n => (
                <TouchableOpacity
                  key={n.id}
                  style={[styles.card, !n.read && styles.cardUnread]}
                  onPress={() => markRead(n.id)}
                  activeOpacity={0.85}
                >
                  <View style={[styles.iconWrap, { backgroundColor: n.bg }]}>
                    <MaterialCommunityIcons name={n.icon} size={22} color={n.color} />
                  </View>
                  <View style={styles.content}>
                    <View style={styles.titleRow}>
                      <Text style={styles.title}>{n.title}</Text>
                      <Text style={styles.time}>{n.time}</Text>
                    </View>
                    <Text style={styles.message} numberOfLines={2}>{n.message}</Text>
                  </View>
                  {!n.read && <View style={styles.dot} />}
                </TouchableOpacity>
              ))}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#F7F8FA' },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  back:        { padding: 4 },
  headerTitle: { fontSize: SIZES.lg, ...FONTS.bold, color: COLORS.text },
  unreadBadge: { minWidth: 24, height: 24, borderRadius: 12, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  unreadText:  { fontSize: SIZES.xs, ...FONTS.bold, color: '#fff' },

  body:        { padding: 16, paddingBottom: 32 },
  groupLabel:  { fontSize: SIZES.sm, ...FONTS.semiBold, color: COLORS.textSecondary, marginBottom: 8, marginTop: 4 },

  card:        { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 10, ...SHADOWS.small, gap: 12, alignItems: 'flex-start' },
  cardUnread:  { borderLeftWidth: 3, borderLeftColor: COLORS.primary },
  iconWrap:    { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  content:     { flex: 1 },
  titleRow:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  title:       { fontSize: SIZES.base, ...FONTS.semiBold, color: COLORS.text, flex: 1, marginRight: 8 },
  time:        { fontSize: 11, color: COLORS.textLight },
  message:     { fontSize: SIZES.sm, color: COLORS.textSecondary, lineHeight: 18 },
  dot:         { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary, marginTop: 4, flexShrink: 0 },
});
