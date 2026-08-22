import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useTickets } from '../context/TicketsContext';

export default function MyServiceRequestsScreen({ navigation }) {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const { tickets } = useTickets();

  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const FILTERS = ['All', 'In Progress', 'Scheduled', 'AMC', 'Resolved'];

  const filteredTickets = tickets.filter(t => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      t.id.toLowerCase().includes(q) ||
      t.title.toLowerCase().includes(q) ||
      t.serviceType.toLowerCase().includes(q) ||
      (t.systemModel || '').toLowerCase().includes(q);

    if (!matchesSearch) return false;

    if (activeFilter === 'All') return true;
    if (activeFilter === 'In Progress') return t.status.includes('Progress') || t.status.includes('Assigned');
    if (activeFilter === 'Scheduled') return t.status.includes('Scheduled') || t.status.includes('Visit');
    if (activeFilter === 'AMC') return t.id.includes('AMC') || t.status.includes('AMC') || t.status.includes('Days');
    if (activeFilter === 'Resolved') return t.status.includes('Resolved') || t.status.includes('Completed');

    return true;
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* ── 1. Top Bar ── */}
      <View style={[styles.headerBar, { backgroundColor: colors.card, borderBottomColor: colors.borderLight, paddingTop: Math.max(insets.top + 4, 16) }]}>
        <TouchableOpacity
          style={[styles.backBtn, { backgroundColor: colors.background, borderColor: colors.border }]}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Feather name="arrow-left" size={20} color={colors.text} />
        </TouchableOpacity>

        <View style={styles.headerTitleWrap}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>My Service Requests</Text>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>{tickets.length} Total Tickets Logged</Text>
        </View>

        {/* Header New Request Adder Button with Arrow */}
        <TouchableOpacity
          style={[styles.newReqBtn, { backgroundColor: isDarkMode ? '#00D084' : '#0E7A53' }]}
          onPress={() => navigation.navigate('ServiceBookingScreen')}
          activeOpacity={0.88}
        >
          <Text style={[styles.newReqBtnText, { color: isDarkMode ? '#0A0F14' : '#FFFFFF' }]}>+ New Request →</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* ── 2. Search & Filter Bar ── */}
        <View style={styles.searchRow}>
          <View style={[styles.searchWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name="search" size={18} color={colors.textSecondary} />
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Search by Ticket #, Service, or Model..."
              placeholderTextColor={colors.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <MaterialCommunityIcons name="close-circle" size={18} color={colors.textSecondary} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Filter Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {FILTERS.map(f => {
            const isActive = activeFilter === f;
            return (
              <TouchableOpacity
                key={f}
                style={[
                  styles.filterPill,
                  isActive
                    ? { backgroundColor: isDarkMode ? '#00D084' : '#0E7A53', borderColor: isDarkMode ? '#00D084' : '#0E7A53' }
                    : { backgroundColor: colors.card, borderColor: colors.border },
                ]}
                onPress={() => setActiveFilter(f)}
                activeOpacity={0.8}
              >
                <Text style={[styles.filterPillText, { color: isActive ? (isDarkMode ? '#0A0F14' : '#FFFFFF') : colors.text }]}>
                  {f}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ── 3. Dedicated Ticket Cards List ── */}
        <View style={styles.listSection}>
          {filteredTickets.length === 0 ? (
            <View style={[styles.emptyCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <MaterialCommunityIcons name="ticket-outline" size={44} color={colors.textSecondary} />
              <Text style={[styles.emptyTitle, { color: colors.text }]}>No Service Requests Found</Text>
              <Text style={[styles.emptySub, { color: colors.textSecondary }]}>Try adjusting your search query or filter tab.</Text>
            </View>
          ) : (
            filteredTickets.map((item, idx) => {
              const isFirst = idx === 0;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.ticketCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                  onPress={() => navigation.navigate('TicketDetail', { ticketId: item.id })}
                  activeOpacity={0.88}
                >
                  {/* Top Badge Row */}
                  <View style={styles.cardHeaderRow}>
                    <View style={styles.cardHeaderLeft}>
                      <View style={[styles.typeIconBox, { backgroundColor: colors.primarySurface }]}>
                        <MaterialCommunityIcons name="wrench-clock-outline" size={20} color={colors.primary} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <View style={styles.titleWithLatestRow}>
                          <Text style={[styles.cardTitle, { color: colors.text }]}>{item.title}</Text>
                          {isFirst && (
                            <View style={styles.latestPill}>
                              <Text style={styles.latestPillText}>LATEST</Text>
                            </View>
                          )}
                        </View>
                        <Text style={[styles.cardServiceType, { color: colors.textSecondary }]}>{item.serviceType}</Text>
                      </View>
                    </View>

                    <View style={[styles.ticketIdBadge, { backgroundColor: isDarkMode ? 'rgba(0, 208, 132, 0.18)' : 'rgba(0, 168, 107, 0.12)' }]}>
                      <Text style={[styles.ticketIdText, { color: isDarkMode ? '#00D084' : '#0E7A53' }]}>#{item.id}</Text>
                    </View>
                  </View>

                  <View style={styles.divider} />

                  {/* Body Info */}
                  <View style={styles.infoRow}>
                    <View style={styles.infoCol}>
                      <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>System Model</Text>
                      <Text style={[styles.infoVal, { color: colors.text }]}>{item.systemModel}</Text>
                    </View>
                    <View style={styles.infoCol}>
                      <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Scheduled Visit</Text>
                      <Text style={[styles.infoValHighlight, { color: colors.primary }]}>{item.scheduledVisit}</Text>
                    </View>
                  </View>

                  <View style={styles.cardFooterRow}>
                    <Text style={[styles.addressSnippet, { color: colors.textSecondary }]} numberOfLines={1}>
                      📍 {item.address}
                    </Text>

                    <View style={styles.trackBtn}>
                      <Text style={[styles.trackBtnText, { color: isDarkMode ? '#00D084' : '#0E7A53' }]}>
                        {item.actionText || 'Track Progress →'}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        {/* ── 4. Dedicated Bottom New Request Adder Banner ── */}
        <TouchableOpacity
          style={[styles.bottomAdderBanner, { backgroundColor: isDarkMode ? '#13211B' : '#EDF7F2', borderColor: isDarkMode ? 'rgba(0,208,132,0.3)' : 'rgba(0,168,107,0.25)' }]}
          onPress={() => navigation.navigate('ServiceBookingScreen')}
          activeOpacity={0.9}
        >
          <View style={[styles.adderIconWrap, { backgroundColor: colors.primary }]}>
            <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
          </View>
          <View style={styles.adderTextWrap}>
            <Text style={[styles.adderTitle, { color: colors.text }]}>Need another inspection or service?</Text>
            <Text style={[styles.adderSub, { color: colors.textSecondary }]}>Book a new service request in under 60 seconds.</Text>
          </View>
          <View style={[styles.adderCtaBtn, { backgroundColor: isDarkMode ? '#00D084' : '#0E7A53' }]}>
            <Text style={[styles.adderCtaText, { color: isDarkMode ? '#0A0F14' : '#FFFFFF' }]}>Book Now →</Text>
          </View>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleWrap: {
    flex: 1,
    marginHorizontal: 10,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  headerSub: {
    fontSize: 11.5,
    marginTop: 1,
  },
  newReqBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  newReqBtnText: {
    fontSize: 12,
    fontWeight: '800',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  searchRow: {
    marginBottom: 12,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    height: 44,
    borderRadius: 16,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
  },
  filterScroll: {
    gap: 8,
    paddingBottom: 16,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: '700',
  },

  listSection: {
    gap: 14,
  },
  emptyCard: {
    padding: 32,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 12,
  },
  emptySub: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },

  ticketCard: {
    borderRadius: 24,
    padding: 16,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  typeIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWithLatestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  latestPill: {
    backgroundColor: '#00A86B',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  latestPillText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  cardServiceType: {
    fontSize: 12,
    marginTop: 2,
  },
  ticketIdBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  ticketIdText: {
    fontSize: 11.5,
    fontWeight: '800',
  },

  divider: {
    height: 1,
    backgroundColor: 'rgba(150,150,150,0.12)',
    marginVertical: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  infoCol: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 2,
  },
  infoVal: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  infoValHighlight: {
    fontSize: 12.5,
    fontWeight: '800',
  },

  cardFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  addressSnippet: {
    fontSize: 11.5,
    flex: 1,
  },
  trackBtn: {},
  trackBtnText: {
    fontSize: 12.5,
    fontWeight: '800',
  },

  bottomAdderBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 22,
    borderWidth: 1,
    marginTop: 24,
  },
  adderIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  adderTextWrap: {
    flex: 1,
  },
  adderTitle: {
    fontSize: 13.5,
    fontWeight: '800',
  },
  adderSub: {
    fontSize: 11,
    marginTop: 2,
  },
  adderCtaBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 14,
  },
  adderCtaText: {
    fontSize: 11.5,
    fontWeight: '800',
  },
});
