import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
  StatusBar,
  Modal,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { VINDSOL_BRAND_LOGO } from '../data/mockData';

const FACTORY_FINISHED_UNITS = require('../../assets/WhatsApp Image 2026-08-20 at 9.09.45 AM (1).jpeg');
const FACTORY_HIGH_ANGLE = require('../../assets/WhatsApp Image 2026-08-20 at 9.09.45 AM.jpeg');
const FACTORY_ASSEMBLY_LINE = require('../../assets/WhatsApp Image 2026-08-20 at 9.09.46 AM.jpeg');

const STATS = [
  { value: '300+', label: 'Satisfied Customers', icon: 'account-group-outline' },
  { value: '11–50', label: 'Team Members', icon: 'account-tie-outline' },
  { value: 'Since 2017', label: 'Innovating for Sustainability', icon: 'calendar-star' },
  { value: 'Bengaluru', label: 'Headquartered in Karnataka', icon: 'map-marker-outline' },
];

const CORE_VALUES = [
  {
    title: 'Reliable Engineering',
    desc: 'Quality materials and rigorous testing for long-term reliability.',
    icon: 'shield-check-outline',
  },
  {
    title: 'Customer Centric',
    desc: 'Understanding your needs to deliver the right solutions.',
    icon: 'account-heart-outline',
  },
  {
    title: 'Future Technology',
    desc: 'Investing in next-generation heat pump and solar thermal innovations.',
    icon: 'cogs',
  },
  {
    title: 'Environmental Care',
    desc: 'Committed to reducing carbon footprint and energy consumption.',
    icon: 'leaf-outline',
  },
];

const LEADERSHIP = [
  {
    name: 'Deepak Kumar',
    role: 'Founder & CEO',
    desc: 'Entrepreneur with expertise in mechanical engineering and energy solutions.',
    icon: 'account-circle',
  },
  {
    name: 'Ranganath N.K.',
    role: 'Director / Advisory Board',
    desc: 'Mechanical engineer with extensive leadership experience including Grundfos India.',
    icon: 'account-badge',
  },
  {
    name: 'Chandra Singh Bhandari',
    role: 'CFO & Compliance Officer',
    desc: 'Finance and management professional with extensive industry experience.',
    icon: 'account-tie',
  },
];

const VALUE_PROPS = [
  {
    title: 'High Efficiency',
    desc: 'Up to 4x more energy efficient than traditional heating systems.',
    icon: 'flash-outline',
  },
  {
    title: 'Smart Control',
    desc: 'Advanced inverter technology for dynamic load matching.',
    icon: 'tune-vertical',
  },
  {
    title: 'Expert Support',
    desc: 'End-to-end support from consultation to installation and after-sales service.',
    icon: 'headset',
  },
];

const GALLERY_ITEMS = [
  {
    id: 'finished_units',
    source: FACTORY_FINISHED_UNITS,
    title: 'Equipment Production & Testing Line',
    tag: 'Bengaluru Facility • Finished Heat Pumps',
    description: 'Authentic photo of VINDSOL equipment production facility in Bengaluru showing commercial heat pumps undergoing COP performance testing.',
  },
  {
    id: 'assembly_line',
    source: FACTORY_ASSEMBLY_LINE,
    title: 'Despatch & Conveyor Roller Line',
    tag: '10,000+ Sq. Ft. Manufacturing Plant',
    description: 'Main automated conveyor roller track, component sub-assembly, leak detection, and packing despatch area.',
  },
  {
    id: 'high_angle',
    source: FACTORY_HIGH_ANGLE,
    title: 'Final Assembly Workstations (FAL 1-8)',
    tag: 'Workstation Operations Floor',
    description: 'High angle elevated view showing final assembly workstations where precision titanium heat exchangers and scroll compressors are integrated.',
  },
];

export default function AboutVindSolScreen({ navigation }) {
  const { colors, isDarkMode } = useTheme();
  const [selectedImage, setSelectedImage] = useState(null);

  const safeTopPadding = Platform.OS === 'ios' ? 44 : (StatusBar.currentHeight || 24) + 8;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDarkMode ? colors.background : '#F7F9F7' }]}>
      {/* ── 2. Top Navigation (Minimal Floating Header) ── */}
      <View style={[styles.floatingHeader, { paddingTop: safeTopPadding, borderBottomColor: colors.borderLight }]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={[styles.iconCircleBtn, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Feather name="arrow-left" size={18} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Central VINDSOL Logo */}
        <View style={styles.headerCenter}>
          <Image
            source={VINDSOL_BRAND_LOGO}
            style={{ width: 140, height: 32, tintColor: isDarkMode ? '#FFFFFF' : '#075238' }}
            resizeMode="contain"
          />
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={[styles.iconCircleBtn, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
            onPress={() => navigation.navigate('Notifications')}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="bell-outline" size={18} color={colors.text} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {/* ── 3. Hero Section — "Engineering Sustainable Heating Solutions" ── */}
        <View style={styles.heroSection}>
          <View style={styles.heroTextWrap}>
            <Text style={styles.eyebrowLabel}>ABOUT VINDSOL</Text>
            <Text style={[styles.heroHeadline, { color: isDarkMode ? colors.text : '#111817' }]}>
              Engineering{'\n'}Sustainable{'\n'}Heating Solutions
            </Text>
            <Text style={[styles.heroSubText, { color: colors.textSecondary }]}>
              VINDSOL is an Indian energy-technology brand focused on engineered heating solutions for residential, commercial, industrial, and pool applications.
            </Text>

            {/* ── 4. Manufacturing Credibility Badge ── */}
            <View style={[styles.credibilityBadge, { backgroundColor: isDarkMode ? 'rgba(8, 123, 82, 0.2)' : '#E6F4F0' }]}>
              <MaterialCommunityIcons name="shield-check" size={16} color="#087B52" />
              <Text style={styles.credibilityText}>Designed, Developed & Manufactured in India</Text>
            </View>
          </View>

          {/* 🏭 Hero Image 1: Authentic Finished VINDSOL Units Line in Factory */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setSelectedImage(GALLERY_ITEMS[0])}
            style={[styles.heroImageContainer, { borderColor: colors.borderLight }]}
          >
            <Image
              source={FACTORY_FINISHED_UNITS}
              style={styles.heroFactoryImg}
              resizeMode="cover"
            />
            <View style={styles.imageOverlayTag}>
              <View style={styles.liveDot} />
              <Text style={styles.imageOverlayTagText}>VINDSOL Equipment Production Facility — Bengaluru</Text>
              <Feather name="maximize-2" size={14} color="#FFFFFF" style={{ marginLeft: 'auto' }} />
            </View>
          </TouchableOpacity>
        </View>

        {/* ── 5. "By the Numbers" Section ── */}
        <View style={styles.sectionContainer}>
          <Text style={styles.eyebrowLabel}>BY THE NUMBERS</Text>
          <View style={[styles.numbersCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <View style={styles.numbersGrid}>
              {STATS.map((st) => (
                <View key={st.label} style={styles.statBox}>
                  <View style={[styles.statIconWrap, { backgroundColor: isDarkMode ? 'rgba(8, 123, 82, 0.15)' : '#E6F4F0' }]}>
                    <MaterialCommunityIcons name={st.icon} size={20} color="#087B52" />
                  </View>
                  <Text style={[styles.statVal, { color: isDarkMode ? '#00D084' : '#075238' }]}>{st.value}</Text>
                  <Text style={[styles.statLab, { color: colors.textSecondary }]}>{st.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* ── 6. Manufacturing Excellence Section ── */}
        <View style={styles.sectionContainer}>
          <Text style={styles.eyebrowLabel}>MANUFACTURING EXCELLENCE</Text>
          <Text style={[styles.sectionHeading, { color: isDarkMode ? colors.text : '#111817' }]}>
            Built in India, For the World
          </Text>
          <Text style={[styles.sectionDesc, { color: colors.textSecondary }]}>
            State-of-the-art facility in Bengaluru with in-house design, R&D and manufacturing capabilities ensuring reliability, quality and performance in every system.
          </Text>

          {/* 🏭 Image 2: Main Conveyor & Despatch Line Assembly Floor Photo */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setSelectedImage(GALLERY_ITEMS[1])}
            style={[styles.wideImageContainer, { borderColor: colors.borderLight }]}
          >
            <Image
              source={FACTORY_ASSEMBLY_LINE}
              style={styles.wideFactoryImg}
              resizeMode="cover"
            />
            <View style={styles.wideImageOverlay}>
              <MaterialCommunityIcons name="conveyor-belt" size={18} color="#FFFFFF" />
              <Text style={styles.wideImageOverlayText}>Despatch & Assembly Line (PBA) • 10,000 Sq.Ft Plant</Text>
              <Feather name="maximize-2" size={14} color="#FFFFFF" style={{ marginLeft: 'auto' }} />
            </View>
          </TouchableOpacity>

          <View style={[styles.mfgCard, { backgroundColor: colors.card, borderColor: colors.borderLight, marginTop: 14 }]}>
            <View style={styles.mfgRow}>
              <View style={[styles.mfgIconWrap, { backgroundColor: '#E6F4F0' }]}>
                <MaterialCommunityIcons name="cog-sync-outline" size={24} color="#087B52" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.mfgTitle, { color: colors.text }]}>Automated Line Assembly</Text>
                <Text style={[styles.mfgSub, { color: colors.textSecondary }]}>Precision engineering, leak testing, and end-of-line COP calibration.</Text>
              </View>
            </View>
            <View style={[styles.mfgRow, { borderTopWidth: 1, borderTopColor: colors.borderLight, paddingTop: 12 }]}>
              <View style={[styles.mfgIconWrap, { backgroundColor: '#E6F4F0' }]}>
                <MaterialCommunityIcons name="molecule" size={24} color="#087B52" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.mfgTitle, { color: colors.text }]}>Titanium & Scroll Compressor R&D</Text>
                <Text style={[styles.mfgSub, { color: colors.textSecondary }]}>Built for harsh Indian water conditions & heavy duty ambient heat recovery.</Text>
              </View>
            </View>
          </View>
        </View>

        {/* ── 7. Core Company Values Strip ── */}
        <View style={styles.sectionContainer}>
          <View style={[styles.valuesStripCard, { backgroundColor: isDarkMode ? 'rgba(8, 123, 82, 0.12)' : '#E6F4F0', borderColor: isDarkMode ? 'rgba(8, 123, 82, 0.3)' : '#BCE3D6' }]}>
            <View style={styles.valuesGrid}>
              {CORE_VALUES.map((val) => (
                <View key={val.title} style={styles.valItem}>
                  <View style={[styles.valIconBg, { backgroundColor: colors.card }]}>
                    <MaterialCommunityIcons name={val.icon} size={20} color="#087B52" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.valTitle, { color: isDarkMode ? colors.text : '#075238' }]}>{val.title}</Text>
                    <Text style={[styles.valSub, { color: colors.textSecondary }]}>{val.desc}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* ── 8. Production Facility Gallery Showcase ── */}
        <View style={styles.sectionContainer}>
          <Text style={styles.eyebrowLabel}>FACTORY & PRODUCTION FACILITY</Text>
          <Text style={[styles.sectionHeading, { color: isDarkMode ? colors.text : '#111817' }]}>
            Inside VINDSOL Plant
          </Text>
          <Text style={[styles.sectionDesc, { color: colors.textSecondary }]}>
            Take a visual tour of our manufacturing facility, assembly lines, and testing stations in Bengaluru. Tap any photo to expand.
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.galleryScroll}>
            {GALLERY_ITEMS.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.galleryCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
                activeOpacity={0.88}
                onPress={() => setSelectedImage(item)}
              >
                <Image source={item.source} style={styles.galleryImg} resizeMode="cover" />
                <View style={styles.galleryCardContent}>
                  <Text style={[styles.galleryCardTitle, { color: colors.text }]} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.galleryCardTag} numberOfLines={1}>
                    {item.tag}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* ── 9. Company Journey Section ── */}
        <View style={styles.sectionContainer}>
          <Text style={styles.eyebrowLabel}>OUR JOURNEY</Text>
          <Text style={[styles.sectionHeading, { color: isDarkMode ? colors.text : '#111817' }]}>
            Innovating Since 2017
          </Text>
          <Text style={[styles.sectionDesc, { color: colors.textSecondary }]}>
            VINDSOL began its mission in 2017 to make energy-efficient heating accessible, reliable and affordable. Today, its solutions power homes, businesses and industries across India.
          </Text>

          {/* 🏭 Image 3: High Angle Station Line Image */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setSelectedImage(GALLERY_ITEMS[2])}
            style={[styles.wideImageContainer, { borderColor: colors.borderLight, marginBottom: 16 }]}
          >
            <Image
              source={FACTORY_HIGH_ANGLE}
              style={styles.wideFactoryImg}
              resizeMode="cover"
            />
            <View style={styles.wideImageOverlay}>
              <MaterialCommunityIcons name="factory" size={18} color="#FFFFFF" />
              <Text style={styles.wideImageOverlayText}>Final Assembly Lines (FAL-4 & FAL-5) Workstations</Text>
              <Feather name="maximize-2" size={14} color="#FFFFFF" style={{ marginLeft: 'auto' }} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.blackCtaBtn}
            onPress={() => navigation.navigate('ProductsTab')}
            activeOpacity={0.88}
          >
            <Text style={styles.blackCtaBtnText}>Explore Our Solutions →</Text>
          </TouchableOpacity>
        </View>

        {/* ── 10. Why Choose VINDSOL? Section ── */}
        <View style={styles.sectionContainer}>
          <Text style={styles.eyebrowLabel}>WHY CHOOSE VINDSOL?</Text>
          <View style={[styles.whyCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            {VALUE_PROPS.map((vp, i) => (
              <View key={vp.title} style={[styles.whyRow, i > 0 && { borderTopWidth: 1, borderTopColor: colors.borderLight, paddingTop: 12 }]}>
                <View style={[styles.whyIconWrap, { backgroundColor: isDarkMode ? 'rgba(8, 123, 82, 0.15)' : '#E6F4F0' }]}>
                  <MaterialCommunityIcons name={vp.icon} size={22} color="#087B52" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.whyTitle, { color: colors.text }]}>{vp.title}</Text>
                  <Text style={[styles.whySub, { color: colors.textSecondary }]}>{vp.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ── 11. Leadership Section ── */}
        <View style={styles.sectionContainer}>
          <Text style={styles.eyebrowLabel}>LEADERSHIP</Text>
          <View style={{ gap: 12 }}>
            {LEADERSHIP.map((leader) => (
              <View key={leader.name} style={[styles.leaderCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
                <View style={[styles.leaderAvatar, { backgroundColor: isDarkMode ? 'rgba(8, 123, 82, 0.15)' : '#E6F4F0' }]}>
                  <MaterialCommunityIcons name={leader.icon} size={28} color="#087B52" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.leaderName, { color: colors.text }]}>{leader.name}</Text>
                  <Text style={[styles.leaderRole, { color: '#087B52' }]}>{leader.role}</Text>
                  <Text style={[styles.leaderDesc, { color: colors.textSecondary }]}>{leader.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* ── 12. Full Screen Image Preview Modal ── */}
      <Modal
        visible={!!selectedImage}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedImage(null)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalCloseBtn}
            onPress={() => setSelectedImage(null)}
            activeOpacity={0.8}
          >
            <Feather name="x" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          {selectedImage && (
            <View style={styles.modalBody}>
              <Image
                source={selectedImage.source}
                style={styles.modalFullImg}
                resizeMode="contain"
              />
              <View style={styles.modalInfoBox}>
                <Text style={styles.modalTitleText}>{selectedImage.title}</Text>
                <Text style={styles.modalTagText}>{selectedImage.tag}</Text>
                <Text style={styles.modalDescText}>{selectedImage.description}</Text>
              </View>
            </View>
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  floatingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#087B52',
  },

  scrollBody: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },

  /* Hero Section */
  heroSection: {
    marginBottom: 32,
  },
  heroTextWrap: {
    marginBottom: 20,
  },
  eyebrowLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#087B52',
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  heroHeadline: {
    fontSize: 34,
    fontWeight: '900',
    lineHeight: 38,
    letterSpacing: -0.5,
    marginBottom: 14,
  },
  heroSubText: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
  },
  credibilityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  credibilityText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#087B52',
  },

  /* Hero Image Container */
  heroImageContainer: {
    borderRadius: 28,
    borderWidth: 1,
    overflow: 'hidden',
    height: 220,
    position: 'relative',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 15,
    elevation: 3,
  },
  heroFactoryImg: {
    width: '100%',
    height: '100%',
  },
  imageOverlayTag: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    backgroundColor: 'rgba(17, 24, 23, 0.85)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#00D084',
  },
  imageOverlayTagText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    flex: 1,
  },

  /* Wide Facility Photo Container */
  wideImageContainer: {
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    height: 190,
    position: 'relative',
  },
  wideFactoryImg: {
    width: '100%',
    height: '100%',
  },
  wideImageOverlay: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    backgroundColor: 'rgba(17, 24, 23, 0.85)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  wideImageOverlayText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  /* Section Containers */
  sectionContainer: {
    marginBottom: 36,
  },
  sectionHeading: {
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -0.3,
    marginBottom: 8,
  },
  sectionDesc: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 16,
  },

  /* Numbers Card */
  numbersCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
  },
  numbersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statBox: {
    width: '48%',
    padding: 12,
    alignItems: 'flex-start',
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statVal: {
    fontSize: 20,
    fontWeight: '900',
  },
  statLab: {
    fontSize: 11,
    marginTop: 2,
    lineHeight: 15,
  },

  /* Manufacturing Excellence */
  mfgCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  mfgRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  mfgIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mfgTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  mfgSub: {
    fontSize: 11,
    marginTop: 2,
    lineHeight: 16,
  },

  /* Values Strip Card */
  valuesStripCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
  },
  valuesGrid: {
    gap: 14,
  },
  valItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  valIconBg: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  valSub: {
    fontSize: 11,
    marginTop: 2,
    lineHeight: 15,
  },

  /* Black CTA Button */
  blackCtaBtn: {
    backgroundColor: '#111817',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 16,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  blackCtaBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  /* Why Choose VINDSOL */
  whyCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  whyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  whyIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  whyTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  whySub: {
    fontSize: 11,
    marginTop: 2,
    lineHeight: 16,
  },

  /* Leadership Cards */
  leaderCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    gap: 14,
  },
  leaderAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leaderName: {
    fontSize: 15,
    fontWeight: '800',
  },
  leaderRole: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 1,
    marginBottom: 4,
  },
  leaderDesc: {
    fontSize: 11,
    lineHeight: 16,
  },

  /* Gallery Showcase */
  galleryScroll: {
    gap: 14,
    paddingRight: 10,
  },
  galleryCard: {
    width: 220,
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',
  },
  galleryImg: {
    width: '100%',
    height: 130,
  },
  galleryCardContent: {
    padding: 12,
  },
  galleryCardTitle: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 2,
  },
  galleryCardTag: {
    fontSize: 11,
    color: '#087B52',
    fontWeight: '700',
  },

  /* Modal Styles */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 40,
  },
  modalCloseBtn: {
    position: 'absolute',
    top: 48,
    right: 20,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  modalBody: {
    width: '100%',
    maxHeight: '85%',
    alignItems: 'center',
  },
  modalFullImg: {
    width: '100%',
    height: 380,
    borderRadius: 16,
  },
  modalInfoBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    width: '100%',
  },
  modalTitleText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 4,
  },
  modalTagText: {
    color: '#00D084',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },
  modalDescText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    lineHeight: 19,
  },
});
