import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Share,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import Header from '../components/common/Header';

const BlogDetailScreen = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const { colors, isDarkMode } = useTheme();
  const { article } = route.params || {};

  if (!article) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Header title="Article" />
        <View style={styles.errorCenter}>
          <Text style={{ color: colors.text }}>Article not found.</Text>
        </View>
      </View>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${article.title}\nRead more on VindSol Knowledge Hub:\nhttps://vindsol.com/blog/${article.id}`,
        title: article.title,
      });
    } catch (err) {
      Alert.alert('Share', `Sharing article: ${article.title}`);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title={article.categoryLabel || 'Article'}
        rightComponent={
          <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
            <MaterialCommunityIcons name="share-variant-outline" size={22} color={colors.primary} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Article Category & Read Time Badge ─────────────────────────────── */}
        <View style={styles.badgeRow}>
          <View style={[styles.categoryBadge, { backgroundColor: colors.primarySurface }]}>
            <Text style={[styles.categoryBadgeText, { color: colors.primary }]}>{article.categoryLabel}</Text>
          </View>
          <Text style={[styles.readTimeText, { color: colors.textSecondary }]}>⏱ {article.readTime}</Text>
        </View>

        {/* ── Article Title ─────────────────────────────────────────────────── */}
        <Text style={[styles.title, { color: colors.text }]}>{article.title}</Text>

        {/* ── Author Metadata Card ────────────────────────────────────────────── */}
        <View style={[styles.authorCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <View style={[styles.authorAvatar, { backgroundColor: colors.primarySurface }]}>
            <MaterialCommunityIcons name="account-tie" size={24} color={colors.primary} />
          </View>
          <View style={styles.authorInfo}>
            <Text style={[styles.authorName, { color: colors.text }]}>{article.author}</Text>
            <Text style={[styles.authorRole, { color: colors.textSecondary }]}>
              {article.authorRole || 'Thermal Specialist'} • {article.publishDate}
            </Text>
          </View>
        </View>

        {/* ── Hero Image ────────────────────────────────────────────────────── */}
        <View style={styles.heroImgWrap}>
          <Image source={article.image} style={styles.heroImg} resizeMode="cover" />
        </View>

        {/* ── Article Content Body ──────────────────────────────────────────── */}
        <View style={[styles.contentWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
          <Text style={[styles.bodyText, { color: colors.text }]}>{article.content}</Text>

          {/* ── Key Takeaways Box ─────────────────────────────────────────────── */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <View style={[styles.takeawaysBox, { backgroundColor: colors.primarySurface }]}>
              <View style={styles.takeawaysHeader}>
                <MaterialCommunityIcons name="lightbulb-on-outline" size={20} color={colors.primary} />
                <Text style={[styles.takeawaysTitle, { color: colors.primary }]}>Key Takeaways</Text>
              </View>
              {article.keyTakeaways.map((item, idx) => (
                <View key={idx} style={styles.takeawayBullet}>
                  <Text style={[styles.bulletDot, { color: colors.primary }]}>•</Text>
                  <Text style={[styles.bulletText, { color: colors.text }]}>{item}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* ── Consultation CTA ──────────────────────────────────────────────── */}
        <View style={[styles.ctaBox, { backgroundColor: isDarkMode ? '#0F172A' : '#0B5D3B' }]}>
          <Text style={styles.ctaTitle}>Have Questions for Our Thermal Engineers?</Text>
          <Text style={styles.ctaSub}>
            Speak directly with VindSol energy consultants for custom sizing and recommendations.
          </Text>
          <TouchableOpacity
            style={styles.ctaBtn}
            onPress={() => navigation.navigate('ServicesScreen')}
          >
            <Text style={styles.ctaBtnText}>Contact Thermal Support →</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  errorCenter: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  shareBtn: { padding: 4 },
  scrollContent: { padding: 16 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  categoryBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 14 },
  categoryBadgeText: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase' },
  readTimeText: { fontSize: 12 },
  title: { fontSize: 20, fontWeight: '800', lineHeight: 28, marginBottom: 14 },
  authorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
    marginBottom: 16,
  },
  authorAvatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  authorInfo: { flex: 1 },
  authorName: { fontSize: 14, fontWeight: '700' },
  authorRole: { fontSize: 11, marginTop: 2 },
  heroImgWrap: { height: 200, borderRadius: 16, overflow: 'hidden', marginBottom: 16 },
  heroImg: { width: '100%', height: '100%' },
  contentWrap: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 20 },
  bodyText: { fontSize: 14, lineHeight: 22, fontWeight: '400' },
  takeawaysBox: { borderRadius: 14, padding: 14, marginTop: 16, gap: 8 },
  takeawaysHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  takeawaysTitle: { fontSize: 14, fontWeight: '700' },
  takeawayBullet: { flexDirection: 'row', gap: 8 },
  bulletDot: { fontSize: 14, fontWeight: '700' },
  bulletText: { fontSize: 13, flex: 1, lineHeight: 18 },
  ctaBox: { borderRadius: 16, padding: 18, alignItems: 'center' },
  ctaTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF', textAlign: 'center', marginBottom: 6 },
  ctaSub: { fontSize: 12, color: 'rgba(255,255,255,0.75)', textAlign: 'center', marginBottom: 14 },
  ctaBtn: { backgroundColor: '#00A86B', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  ctaBtnText: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
});

export default BlogDetailScreen;
