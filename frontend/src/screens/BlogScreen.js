import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import Header from '../components/common/Header';
import Badge from '../components/common/Badge';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/mockData';

const BlogScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { colors, isDarkMode } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredArticle = BLOG_POSTS.find((b) => b.featured) || BLOG_POSTS[0];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Knowledge & Insights" subtitle="Heat Pumps, Solar & Energy Efficiency" showBack={false} />

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 90 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Search Input ──────────────────────────────────────────────────── */}
        <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <MaterialCommunityIcons name="magnify" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search thermal articles, guides & trends..."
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

        {/* ── Category Chips Filter ─────────────────────────────────────────── */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {BLOG_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.card,
                    borderColor: isSelected ? colors.primary : colors.borderLight,
                  },
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <MaterialCommunityIcons
                  name={cat.icon}
                  size={16}
                  color={isSelected ? '#FFFFFF' : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.categoryChipText,
                    { color: isSelected ? '#FFFFFF' : colors.text },
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ── Featured Article Banner (Only on 'all' filter and empty search) ──── */}
        {selectedCategory === 'all' && !searchQuery && featuredArticle && (
          <TouchableOpacity
            style={[styles.featuredCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
            onPress={() => navigation.navigate('BlogDetailScreen', { article: featuredArticle })}
            activeOpacity={0.9}
          >
            <View style={styles.featuredImgWrap}>
              <Image source={featuredArticle.image} style={styles.featuredImg} resizeMode="cover" />
              <View style={styles.featuredBadgeWrap}>
                <Badge label="FEATURED ARTICLE" variant="primary" />
              </View>
            </View>

            <View style={styles.featuredContent}>
              <View style={styles.metaRow}>
                <Text style={[styles.metaCategory, { color: colors.primary }]}>
                  {featuredArticle.categoryLabel}
                </Text>
                <Text style={[styles.metaDot, { color: colors.textSecondary }]}>•</Text>
                <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                  {featuredArticle.readTime}
                </Text>
              </View>

              <Text style={[styles.featuredTitle, { color: colors.text }]}>{featuredArticle.title}</Text>
              <Text style={[styles.featuredSummary, { color: colors.textSecondary }]} numberOfLines={2}>
                {featuredArticle.summary}
              </Text>

              <View style={styles.authorRow}>
                <View style={[styles.authorAvatar, { backgroundColor: colors.primarySurface }]}>
                  <Text style={[styles.authorInitial, { color: colors.primary }]}>
                    {featuredArticle.author.charAt(0)}
                  </Text>
                </View>
                <View>
                  <Text style={[styles.authorName, { color: colors.text }]}>{featuredArticle.author}</Text>
                  <Text style={[styles.publishDate, { color: colors.textSecondary }]}>
                    {featuredArticle.publishDate}
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}

        {/* ── Articles List ─────────────────────────────────────────────────── */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {selectedCategory === 'all' ? 'Recent Technical Articles' : 'Articles'} ({filteredPosts.length})
          </Text>
        </View>

        {filteredPosts.map((post) => (
          <TouchableOpacity
            key={post.id}
            style={[styles.articleCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
            onPress={() => navigation.navigate('BlogDetailScreen', { article: post })}
            activeOpacity={0.88}
          >
            <Image source={post.image} style={styles.articleThumb} resizeMode="cover" />

            <View style={styles.articleContent}>
              <View style={styles.metaRow}>
                <Text style={[styles.metaCategory, { color: colors.primary }]}>{post.categoryLabel}</Text>
                <Text style={[styles.metaDot, { color: colors.textSecondary }]}>•</Text>
                <Text style={[styles.metaText, { color: colors.textSecondary }]}>{post.readTime}</Text>
              </View>

              <Text style={[styles.articleTitle, { color: colors.text }]} numberOfLines={2}>
                {post.title}
              </Text>

              <Text style={[styles.articleAuthor, { color: colors.textSecondary }]}>
                By {post.author} • {post.publishDate}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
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
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
    gap: 6,
  },
  categoryChipText: { fontSize: 12, fontWeight: '600' },
  featuredCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 20,
  },
  featuredImgWrap: { height: 160, position: 'relative' },
  featuredImg: { width: '100%', height: '100%' },
  featuredBadgeWrap: { position: 'absolute', top: 12, left: 12 },
  featuredContent: { padding: 16 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  metaCategory: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase' },
  metaDot: { fontSize: 11 },
  metaText: { fontSize: 11 },
  featuredTitle: { fontSize: 16, fontWeight: '700', lineHeight: 22, marginBottom: 6 },
  featuredSummary: { fontSize: 12, lineHeight: 17, marginBottom: 14 },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  authorAvatar: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  authorInitial: { fontSize: 14, fontWeight: '700' },
  authorName: { fontSize: 12, fontWeight: '600' },
  publishDate: { fontSize: 11 },
  sectionHeader: { marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  articleCard: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1,
    padding: 10,
    marginBottom: 12,
    gap: 12,
  },
  articleThumb: { width: 90, height: 90, borderRadius: 10 },
  articleContent: { flex: 1, justifyContent: 'center' },
  articleTitle: { fontSize: 14, fontWeight: '700', lineHeight: 19, marginBottom: 4 },
  articleAuthor: { fontSize: 11, marginTop: 4 },
});

export default BlogScreen;
