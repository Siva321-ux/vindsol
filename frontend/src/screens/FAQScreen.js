import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import Header from '../components/common/Header';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/mockData';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { colors, isDarkMode } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [feedback, setFeedback] = useState({});

  const toggleAccordion = (id) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(expandedId === id ? null : id);
  };

  const handleFeedback = (id, isHelpful) => {
    setFeedback((prev) => ({ ...prev, [id]: isHelpful ? 'helpful' : 'not_helpful' }));
    Alert.alert('Feedback Received', 'Thank you for helping us improve our FAQ answers!');
  };

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Frequently Asked Questions" subtitle="Self-Service Help & Technical Guidance" />

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Search Input ──────────────────────────────────────────────────── */}
        <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <MaterialCommunityIcons name="magnify" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search FAQs (e.g. COP, Installation, AMC...)"
            placeholderTextColor={colors.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <MaterialCommunityIcons name="close-circle" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* ── Category Filter Pills ─────────────────────────────────────────── */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {FAQ_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryPill,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.card,
                    borderColor: isSelected ? colors.primary : colors.borderLight,
                  },
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <Text
                  style={[
                    styles.categoryPillText,
                    { color: isSelected ? '#FFFFFF' : colors.text },
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ── FAQ Accordion Items List ───────────────────────────────────────── */}
        <View style={styles.faqList}>
          {filteredFaqs.length === 0 ? (
            <View style={[styles.emptyBox, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <MaterialCommunityIcons name="text-box-remove-outline" size={40} color={colors.textSecondary} />
              <Text style={[styles.emptyTitle, { color: colors.text }]}>No matching questions found</Text>
              <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
                Try adjusting your search terms or contact our support team directly.
              </Text>
              <TouchableOpacity
                style={[styles.supportBtn, { backgroundColor: colors.primarySurface }]}
                onPress={() => navigation.navigate('ServicesScreen')}
              >
                <Text style={[styles.supportBtnText, { color: colors.primary }]}>Contact Support Team</Text>
              </TouchableOpacity>
            </View>
          ) : (
            filteredFaqs.map((item) => {
              const isExpanded = expandedId === item.id;
              const userFb = feedback[item.id];

              return (
                <View
                  key={item.id}
                  style={[
                    styles.faqCard,
                    {
                      backgroundColor: colors.card,
                      borderColor: isExpanded ? colors.primary : colors.borderLight,
                    },
                  ]}
                >
                  <TouchableOpacity
                    style={styles.faqHeader}
                    onPress={() => toggleAccordion(item.id)}
                    activeOpacity={0.88}
                  >
                    <Text style={[styles.faqQuestion, { color: colors.text }]}>{item.question}</Text>
                    <MaterialCommunityIcons
                      name={isExpanded ? 'chevron-up' : 'chevron-down'}
                      size={24}
                      color={isExpanded ? colors.primary : colors.textSecondary}
                    />
                  </TouchableOpacity>

                  {isExpanded && (
                    <View style={styles.faqBody}>
                      <View style={styles.divider} />
                      <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>{item.answer}</Text>

                      {/* ── Was this helpful? ─────────────────────────────────── */}
                      <View style={styles.feedbackRow}>
                        <Text style={[styles.feedbackLabel, { color: colors.textSecondary }]}>
                          Was this answer helpful?
                        </Text>
                        <TouchableOpacity
                          style={[
                            styles.fbBtn,
                            userFb === 'helpful' && { backgroundColor: colors.primarySurface },
                          ]}
                          onPress={() => handleFeedback(item.id, true)}
                        >
                          <MaterialCommunityIcons
                            name="thumb-up-outline"
                            size={16}
                            color={userFb === 'helpful' ? colors.primary : colors.textSecondary}
                          />
                          <Text
                            style={[
                              styles.fbBtnText,
                              { color: userFb === 'helpful' ? colors.primary : colors.textSecondary },
                            ]}
                          >
                            Yes
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={[
                            styles.fbBtn,
                            userFb === 'not_helpful' && { backgroundColor: '#FEE2E2' },
                          ]}
                          onPress={() => handleFeedback(item.id, false)}
                        >
                          <MaterialCommunityIcons
                            name="thumb-down-outline"
                            size={16}
                            color={userFb === 'not_helpful' ? '#EF4444' : colors.textSecondary}
                          />
                          <Text
                            style={[
                              styles.fbBtnText,
                              { color: userFb === 'not_helpful' ? '#EF4444' : colors.textSecondary },
                            ]}
                          >
                            No
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 16 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
    marginBottom: 14,
  },
  searchInput: { flex: 1, fontSize: 13 },
  categoriesScroll: { marginBottom: 16 },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  categoryPillText: { fontSize: 12, fontWeight: '600' },
  faqList: { gap: 10 },
  faqCard: { borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    gap: 10,
  },
  faqQuestion: { fontSize: 14, fontWeight: '700', flex: 1, lineHeight: 20 },
  faqBody: { paddingHorizontal: 14, paddingBottom: 14 },
  divider: { height: 1, backgroundColor: '#E2E8F0', marginBottom: 10 },
  faqAnswer: { fontSize: 13, lineHeight: 20, marginBottom: 12 },
  feedbackRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  feedbackLabel: { fontSize: 11, fontWeight: '500' },
  fbBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 4,
  },
  fbBtnText: { fontSize: 11, fontWeight: '600' },
  emptyBox: { borderRadius: 16, borderWidth: 1, padding: 24, alignItems: 'center' },
  emptyTitle: { fontSize: 16, fontWeight: '700', marginTop: 10, marginBottom: 4 },
  emptySub: { fontSize: 12, textAlign: 'center', marginBottom: 16 },
  supportBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  supportBtnText: { fontSize: 13, fontWeight: '600' },
});

export default FAQScreen;
