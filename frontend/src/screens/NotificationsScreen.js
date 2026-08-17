import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    group: 'Today',
    category: 'Orders',
    typeTag: 'ORDER UPDATE',
    icon: 'truck-fast-outline',
    color: '#1565C0',
    darkColor: '#64B5F6',
    bg: '#E3F2FD',
    darkBg: 'rgba(33, 150, 243, 0.15)',
    title: 'Order Dispatched',
    message: 'VindSol Domestic 8kW has been dispatched. Expected delivery: 10 Aug 2026.',
    time: '5m ago',
    read: false,
    actionText: 'Track Order',
    actionRoute: 'MyOrders',
  },
  {
    id: 'n2',
    group: 'Today',
    category: 'Service',
    typeTag: 'MAINTENANCE ALERT',
    icon: 'wrench-clock-outline',
    color: '#E65100',
    darkColor: '#FFB74D',
    bg: '#FFF3E0',
    darkBg: 'rgba(255, 152, 0, 0.15)',
    title: 'Annual Service Due',
    message: 'Annual servicing for Heat Pump Elite 18kW is due in 30 days. Schedule now to keep warranty active.',
    time: '2h ago',
    read: false,
    actionText: 'Schedule Service',
    actionRoute: 'ServiceBookingScreen',
  },
  {
    id: 'n3',
    group: 'Today',
    category: 'Insights',
    typeTag: 'ENERGY INSIGHT',
    icon: 'lightning-bolt-outline',
    color: '#00A86B',
    darkColor: '#00D084',
    bg: '#E6F4F0',
    darkBg: 'rgba(0, 208, 132, 0.15)',
    title: 'Efficiency Optimisation',
    message: 'Your heat pump achieved 93% seasonal COP efficiency this month (Est. ₹2,850 saved).',
    time: '4h ago',
    read: true,
    actionText: 'View Analysis',
    actionRoute: 'MyCalculations',
  },
  {
    id: 'n4',
    group: 'Earlier',
    category: 'Orders',
    typeTag: 'ORDER DELIVERED',
    icon: 'check-circle-outline',
    color: '#00A86B',
    darkColor: '#00D084',
    bg: '#E6F4F0',
    darkBg: 'rgba(0, 208, 132, 0.15)',
    title: 'Order Delivered & Verified',
    message: 'VindSol Pro 15kW has been successfully installed and registered under warranty.',
    time: 'Yesterday',
    read: true,
    actionText: 'View Warranty',
    actionRoute: 'MyOrders',
  },
  {
    id: 'n5',
    group: 'Earlier',
    category: 'Offers',
    typeTag: 'PROMOTIONAL OFFER',
    icon: 'tag-heart-outline',
    color: '#6A1B9A',
    darkColor: '#BA68C8',
    bg: '#F3E5F5',
    darkBg: 'rgba(186, 104, 200, 0.15)',
    title: 'Special Commercial Offer',
    message: 'Get 5% off on Commercial Thermodynamic Solar Systems. Use code: COMM5AUG.',
    time: '3 days ago',
    read: true,
    actionText: 'Claim Offer',
    actionRoute: 'MyOrders',
  },
];

const GROUPS = ['Today', 'Earlier'];

export default function NotificationsScreen({ navigation }) {
  const { colors, isDarkMode } = useTheme();
  const [notes, setNotes] = useState(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState('All');

  const unreadCount = notes.filter(n => !n.read).length;

  const counts = {
    All: notes.length,
    Orders: notes.filter(n => n.category === 'Orders').length,
    Service: notes.filter(n => n.category === 'Service').length,
    Insights: notes.filter(n => n.category === 'Insights').length,
    Offers: notes.filter(n => n.category === 'Offers').length,
  };

  const filterTabs = [
    { label: `All (${counts.All})`, val: 'All' },
    { label: `Orders (${counts.Orders})`, val: 'Orders' },
    { label: `Service (${counts.Service})`, val: 'Service' },
    { label: `Insights (${counts.Insights})`, val: 'Insights' },
    { label: `Offers (${counts.Offers})`, val: 'Offers' },
  ];

  const markRead = (id) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleAction = (item) => {
    markRead(item.id);
    if (item.actionRoute) {
      if (item.actionRoute === 'ServiceBookingScreen') {
        navigation.navigate('ServiceBookingScreen');
      } else if (item.actionRoute === 'MyOrders') {
        navigation.navigate('MyOrders');
      } else if (item.actionRoute === 'MyCalculations') {
        navigation.navigate('MyCalculations');
      } else {
        navigation.navigate(item.actionRoute);
      }
    } else {
      Alert.alert(item.title, item.message);
    }
  };

  const filteredNotes = notes.filter(n => filter === 'All' || n.category === filter);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Enterprise Activity Center Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTextWrap}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Activity Center</Text>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>
            {unreadCount > 0 ? `${unreadCount} unread updates & maintenance reminders` : 'All updates read'}
          </Text>
        </View>
        {unreadCount > 0 && (
          <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]}>
            <Text style={styles.unreadText}>{unreadCount}</Text>
          </View>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Operations Summary Card */}
        <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <View style={styles.summaryTopRow}>
            <View>
              <Text style={[styles.summaryMetaLabel, { color: colors.textSecondary }]}>CUSTOMER OPERATIONS</Text>
              <Text style={[styles.summaryTitle, { color: colors.text }]}>System Activity & Insights</Text>
            </View>
            <View style={styles.statusPill}>
              <View style={styles.greenPulseDot} />
              <Text style={styles.statusPillText}>Monitoring Active</Text>
            </View>
          </View>

          <View style={styles.summaryStatsRow}>
            <View style={styles.summaryStatItem}>
              <Text style={[styles.summaryStatVal, { color: unreadCount > 0 ? colors.primary : colors.text }]}>
                {unreadCount}
              </Text>
              <Text style={[styles.summaryStatLab, { color: colors.textSecondary }]}>Unread</Text>
            </View>
            <View style={[styles.summaryStatDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.summaryStatItem}>
              <Text style={[styles.summaryStatVal, { color: '#E65100' }]}>1</Text>
              <Text style={[styles.summaryStatLab, { color: colors.textSecondary }]}>Service Due</Text>
            </View>
            <View style={[styles.summaryStatDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.summaryStatItem}>
              <Text style={[styles.summaryStatVal, { color: colors.primary }]}>1</Text>
              <Text style={[styles.summaryStatLab, { color: colors.textSecondary }]}>Active Order</Text>
            </View>
            <View style={[styles.summaryStatDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.summaryStatItem}>
              <Text style={[styles.summaryStatVal, { color: isDarkMode ? '#00D084' : '#085F45' }]}>₹2,850/mo</Text>
              <Text style={[styles.summaryStatLab, { color: colors.textSecondary }]}>Est. Savings</Text>
            </View>
          </View>
        </View>

        {/* Category Filter Chips */}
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

        {/* Notifications Grouped List */}
        <View style={styles.listContainer}>
          {GROUPS.map(group => {
            const groupItems = filteredNotes.filter(n => n.group === group);
            if (!groupItems.length) return null;

            return (
              <View key={group} style={styles.groupSection}>
                <Text style={[styles.groupLabel, { color: colors.textSecondary }]}>{group.toUpperCase()}</Text>

                {groupItems.map(item => {
                  const itemColor = isDarkMode ? item.darkColor : item.color;
                  const itemBg = isDarkMode ? item.darkBg : item.bg;

                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.noteCard,
                        {
                          backgroundColor: item.read
                            ? (isDarkMode ? '#121C17' : '#F9FBF9')
                            : colors.card,
                          borderColor: colors.borderLight,
                          borderLeftColor: itemColor,
                        },
                        !item.read && SHADOWS.small,
                      ]}
                      onPress={() => markRead(item.id)}
                      activeOpacity={0.88}
                    >
                      {/* Top Meta Row */}
                      <View style={styles.noteTopRow}>
                        <View style={[styles.typeTagPill, { backgroundColor: itemBg }]}>
                          <Text style={[styles.typeTagText, { color: itemColor }]}>{item.typeTag}</Text>
                        </View>

                        <View style={styles.noteTimeRow}>
                          <Text style={[styles.timeText, { color: colors.textSecondary }]}>{item.time}</Text>
                          {!item.read && <View style={styles.unreadDot} />}
                        </View>
                      </View>

                      {/* Content Row: Icon & Message */}
                      <View style={styles.noteMainRow}>
                        <View style={[styles.iconWrap, { backgroundColor: itemBg }]}>
                          <MaterialCommunityIcons name={item.icon} size={22} color={itemColor} />
                        </View>

                        <View style={styles.noteTextWrap}>
                          <Text style={[styles.noteTitle, { color: colors.text, fontWeight: item.read ? '600' : '800' }]}>
                            {item.title}
                          </Text>
                          <Text style={[styles.noteMessage, { color: colors.textSecondary }]}>
                            {item.message}
                          </Text>
                        </View>
                      </View>

                      {/* Quick Action Button */}
                      {item.actionText && (
                        <View style={[styles.actionRow, { borderTopColor: colors.borderLight }]}>
                          <TouchableOpacity
                            style={[styles.actionBtn, { backgroundColor: isDarkMode ? 'rgba(0,208,132,0.12)' : '#E6F4F0' }]}
                            onPress={() => handleAction(item)}
                            activeOpacity={0.8}
                          >
                            <Text style={[styles.actionBtnText, { color: isDarkMode ? '#00D084' : '#085F45' }]}>
                              {item.actionText}
                            </Text>
                            <Feather name="arrow-right" size={13} color={isDarkMode ? '#00D084' : '#085F45'} />
                          </TouchableOpacity>
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            );
          })}
        </View>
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
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },

  /* Summary Card */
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
  summaryTitle: {
    fontSize: 17,
    fontWeight: '800',
    marginTop: 2,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 208, 132, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    gap: 5,
  },
  greenPulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#00D084',
  },
  statusPillText: {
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
    paddingHorizontal: 6,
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

  /* Filters */
  filterScroll: {
    flexGrow: 0,
    marginBottom: 14,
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

  /* Notifications List */
  listContainer: {
    paddingHorizontal: 16,
    gap: 16,
  },
  groupSection: {
    gap: 12,
  },
  groupLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 2,
  },
  noteCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderLeftWidth: 4,
    padding: 14,
  },
  noteTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  typeTagPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  typeTagText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  noteTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  timeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00D084',
  },

  noteMainRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  noteTextWrap: {
    flex: 1,
  },
  noteTitle: {
    fontSize: 15,
    marginBottom: 3,
  },
  noteMessage: {
    fontSize: 12,
    lineHeight: 18,
  },

  actionRow: {
    paddingTop: 10,
    borderTopWidth: 1,
    alignItems: 'flex-end',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    gap: 4,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
