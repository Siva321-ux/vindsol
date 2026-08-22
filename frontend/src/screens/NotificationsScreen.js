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
import { useTheme } from '../context/ThemeContext';

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    group: 'Today',
    category: 'Orders',
    typeTag: 'ORDER UPDATE',
    icon: 'truck-fast-outline',
    color: '#1565C0',
    bg: '#E3F2FD',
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
    bg: '#FFF3E0',
    title: 'Annual Service Due',
    message: 'Your Heat Pump Elite 18kW is due for annual servicing in 30 days. Schedule now to keep warranty active.',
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
    bg: '#E6F4F0',
    title: 'Efficiency Optimization',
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
    bg: '#E6F4F0',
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
    bg: '#F3E5F5',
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

  const markAllRead = () => {
    setNotes(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleAction = (item) => {
    setNotes(prev => prev.map(n => n.id === item.id ? { ...n, read: true } : n));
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
      {/* Simple Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTextWrap}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Notifications</Text>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>
            {unreadCount > 0 ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All notifications read'}
          </Text>
        </View>

        {unreadCount > 0 && (
          <TouchableOpacity onPress={markAllRead} style={styles.markReadBtn} activeOpacity={0.8}>
            <Text style={[styles.markReadText, { color: isDarkMode ? '#00D084' : '#0E7A53' }]}>Mark all read</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
        {/* Category Filter Pills */}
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
                    backgroundColor: isActive ? (isDarkMode ? '#00D084' : '#0E7A53') : colors.card,
                    borderColor: isActive ? (isDarkMode ? '#00D084' : '#0E7A53') : colors.borderLight,
                  },
                ]}
                onPress={() => setFilter(tab.val)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.chipText,
                    {
                      color: isActive ? (isDarkMode ? '#0B1D16' : '#FFFFFF') : colors.textSecondary,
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
            if (groupItems.length === 0) return null;

            return (
              <View key={group} style={styles.groupSection}>
                <Text style={[styles.groupTitle, { color: colors.textSecondary }]}>{group.toUpperCase()}</Text>

                {groupItems.map(item => (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.card,
                      {
                        backgroundColor: colors.card,
                        borderColor: colors.borderLight,
                      },
                    ]}
                    onPress={() => handleAction(item)}
                    activeOpacity={0.88}
                  >
                    {/* Unread Indicator Dot */}
                    {!item.read && <View style={[styles.unreadDot, { backgroundColor: isDarkMode ? '#00D084' : '#0E7A53' }]} />}

                    <View style={styles.cardMainInfo}>
                        <View style={styles.cardTitleRow}>
                          <Text style={[styles.cardTitle, { color: colors.text }]}>{item.title}</Text>
                          <Text style={[styles.timeText, { color: colors.textSecondary }]}>{item.time}</Text>
                        </View>

                        <Text style={[styles.messageText, { color: colors.textSecondary }]}>{item.message}</Text>

                        {item.actionText && (
                          <TouchableOpacity
                            style={[styles.actionBtn, { borderColor: isDarkMode ? '#00D084' : '#0E7A53' }]}
                            onPress={() => handleAction(item)}
                            activeOpacity={0.8}
                          >
                            <Text style={[styles.actionBtnText, { color: isDarkMode ? '#00D084' : '#0E7A53' }]}>
                              {item.actionText} →
                            </Text>
                          </TouchableOpacity>
                        )}
                      </View>
                  </TouchableOpacity>
                ))}
              </View>
            );
          })}

          {filteredNotes.length === 0 && (
            <View style={[styles.emptyBox, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <MaterialCommunityIcons name="bell-off-outline" size={32} color={colors.textSecondary} />
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No notifications in {filter}</Text>
            </View>
          )}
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
    padding: 4,
    marginRight: 8,
  },
  headerTextWrap: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  headerSub: {
    fontSize: 12,
    marginTop: 2,
  },
  markReadBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  markReadText: {
    fontSize: 12,
    fontWeight: '700',
  },

  scrollBody: {
    paddingVertical: 14,
    paddingBottom: 40,
  },

  filterScroll: {
    marginBottom: 14,
  },
  filterContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12.5,
  },

  listContainer: {
    paddingHorizontal: 16,
  },
  groupSection: {
    marginBottom: 18,
  },
  groupTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 10,
  },

  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
    position: 'relative',
  },
  unreadDot: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    gap: 12,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardMainInfo: {
    flex: 1,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
    paddingRight: 10,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  timeText: {
    fontSize: 11,
    fontWeight: '500',
  },
  messageText: {
    fontSize: 12.5,
    lineHeight: 18,
    marginBottom: 10,
  },

  actionBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
  },
  actionBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
  },

  emptyBox: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 20,
  },
  emptyText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
