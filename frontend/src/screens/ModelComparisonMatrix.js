import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Modal,
  TextInput,
  FlatList,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useCompare } from '../context/CompareContext';
import { PRODUCTS, VCHP_MODELS } from '../data/mockData';

export default function ModelComparisonMatrix({ navigation }) {
  const { colors, isDarkMode } = useTheme();
  const { compareList, activeCompareItems, removeCompare, toggleCompare, setCompareProducts, clearCompare } = useCompare();

  // Selected products to compare (at least 2, up to 3 or 4)
  const [selectedItems, setSelectedItems] = useState(activeCompareItems);

  // Sync with context if context changes
  React.useEffect(() => {
    if (activeCompareItems && activeCompareItems.length >= 2) {
      setSelectedItems(activeCompareItems);
    }
  }, [activeCompareItems]);

  // Picker Modal state for changing a column product
  const [pickerModalVisible, setPickerModalVisible] = useState(false);
  const [pickerTargetIndex, setPickerTargetIndex] = useState(null); // index to replace, or null to append
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Models' },
    { id: 'vchp', label: 'Commercial VCHP' },
    { id: 'vaio', label: 'Domestic VAIO' },
    { id: 'vdhp', label: 'Monoblock VDHP' },
    { id: 'vcsp', label: 'Pool HydroSwim' },
  ];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesSearch =
      (p.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.model || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.sku || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;
    if (selectedCategoryFilter === 'all') return true;
    if (selectedCategoryFilter === 'vchp') return (p.model || '').toLowerCase().includes('vchp');
    if (selectedCategoryFilter === 'vaio') return (p.model || '').toLowerCase().includes('vaio');
    if (selectedCategoryFilter === 'vdhp') return (p.model || '').toLowerCase().includes('vdhp');
    if (selectedCategoryFilter === 'vcsp') return (p.model || '').toLowerCase().includes('vcsp');
    return true;
  });

  const getProductCategoryKey = (product) => {
    if (!product) return 'all';
    const m = (product.model || product.name || '').toLowerCase();
    const c = (product.category || '').toLowerCase();
    if (m.includes('vchp') || c.includes('commercial')) return 'vchp';
    if (m.includes('vaio') || c.includes('all-in-one')) return 'vaio';
    if (m.includes('vdhp') || c.includes('monoblock')) return 'vdhp';
    if (m.includes('vcsp') || c.includes('pool')) return 'vcsp';
    return 'all';
  };

  const handleOpenPicker = (indexToReplace = null) => {
    setPickerTargetIndex(indexToReplace);
    setSearchQuery('');
    // Default to same category as first selected item if available
    if (selectedItems.length > 0 && selectedItems[0]) {
      const sameCatKey = getProductCategoryKey(selectedItems[0]);
      setSelectedCategoryFilter(sameCatKey);
    } else {
      setSelectedCategoryFilter('all');
    }
    setPickerModalVisible(true);
  };

  const handleSelectProductForPicker = (product) => {
    let nextItems = [...selectedItems];
    if (pickerTargetIndex !== null && pickerTargetIndex < nextItems.length) {
      nextItems[pickerTargetIndex] = product;
    } else {
      if (nextItems.length >= 3) {
        nextItems[2] = product;
      } else {
        nextItems.push(product);
      }
    }
    setSelectedItems(nextItems);
    setCompareProducts(nextItems);
    setPickerModalVisible(false);
  };

  const handleSwap = () => {
    if (selectedItems.length >= 2) {
      const nextItems = [...selectedItems];
      const temp = nextItems[0];
      nextItems[0] = nextItems[1];
      nextItems[1] = temp;
      setSelectedItems(nextItems);
      setCompareProducts(nextItems);
    }
  };

  const handleRemoveColumn = (indexToRemove) => {
    if (selectedItems.length <= 2) {
      Alert.alert('Comparison Required', 'At least 2 systems are required for comparison.');
      return;
    }
    const nextItems = selectedItems.filter((_, idx) => idx !== indexToRemove);
    setSelectedItems(nextItems);
    setCompareProducts(nextItems);
  };

  // Helper to extract numeric values for highlighting
  const getCopValue = (p) => parseFloat(p?.cop || '4.0');
  const getCapacityValue = (p) => parseFloat(p?.capacity || p?.heatingCapacityKW || '15');
  const getNoiseValue = (p) => parseFloat((p?.noiseLevel || '50').replace(/[^0-9.]/g, ''));

  const maxCop = Math.max(...selectedItems.map(getCopValue));
  const maxCap = Math.max(...selectedItems.map(getCapacityValue));
  const minNoise = Math.min(...selectedItems.map(getNoiseValue));

  // Specs definitions for table
  const specSections = [
    {
      title: 'PHYSICAL PROPERTIES & DESIGN',
      rows: [
        {
          label: 'Application Type',
          getValue: (p) => (p.category || 'Commercial').toUpperCase(),
        },
        {
          label: 'System Structure',
          getValue: (p) => (p.model || '').includes('VAIO') ? 'All-in-One Integrated' : ((p.model || '').includes('VDHP') ? 'Monoblock Unit' : 'Commercial Module'),
        },
        {
          label: 'Tank Volume',
          getValue: (p) => p.tankVolumeLtr ? `${p.tankVolumeLtr} Litres` : 'External Buffer Tank Required',
        },
        {
          label: 'Casing & Finish',
          getValue: (p) => p.outerCasing || 'Galvanized Steel Powder Coated',
        },
        {
          label: 'Dimensions',
          getValue: (p) => p.dimensions || '750 × 450 × 1250 mm',
        },
      ],
    },
    {
      title: 'PERFORMANCE & EFFICIENCY',
      rows: [
        {
          label: 'Heating Capacity',
          getValue: (p) => p.capacity ? `${p.capacity} ${p.capacityUnit || 'kW'}` : `${p.heatingCapacityKW || '15'} kW`,
          isHighlight: (p) => getCapacityValue(p) === maxCap,
          highlightLabel: 'Highest Output',
        },
        {
          label: 'Rated Input Power',
          getValue: (p) => p.inputPowerKW ? `${p.inputPowerKW} kW` : (p.ratedInputW ? `${p.ratedInputW} W` : 'Variable'),
        },
        {
          label: 'COP Rating (Efficiency)',
          getValue: (p) => `COP ${p.cop || '4.80'}`,
          isHighlight: (p) => getCopValue(p) === maxCop,
          highlightLabel: 'Best Efficiency',
        },
        {
          label: 'Max Water Temp',
          getValue: (p) => p.maxTemp || '65°C',
        },
        {
          label: 'Operating Noise',
          getValue: (p) => p.noiseLevel || '48 dB(A)',
          isHighlight: (p) => getNoiseValue(p) === minNoise && minNoise > 0,
          highlightLabel: 'Quietest Unit',
        },
      ],
    },
    {
      title: 'ARCHITECTURE & HARDWARE',
      rows: [
        {
          label: 'Compressor Type',
          getValue: (p) => p.compressorType || 'Fully Closed Rotary Compressor',
        },
        {
          label: 'Eco Refrigerant',
          getValue: (p) => p.refrigerant || 'R32 Eco-Friendly',
        },
        {
          label: 'Heat Exchanger',
          getValue: (p) => p.condenser || ((p.model || '').includes('VCSP') ? 'Anti-Corrosion Titanium Tube' : 'Micro-Channel Heat Exchanger'),
        },
        {
          label: 'Power Supply',
          getValue: (p) => p.voltage || '220–240V / 1N / 50Hz',
        },
        {
          label: 'Control Interface',
          getValue: (p) => p.controlMethod || 'Wi-Fi Smart App + BMS RS485',
        },
      ],
    },
    {
      title: 'COMMERCIAL & WARRANTY',
      rows: [
        {
          label: 'Est. Price',
          getValue: (p) => p.price || p.priceRange || 'Contact for Quote',
        },
        {
          label: 'Warranty Coverage',
          getValue: (p) => p.warranty || '2 Years System + 5 Years Compressor',
        },
        {
          label: 'Availability',
          getValue: () => 'In Stock (Direct Dispatch)',
        },
      ],
    },
  ];

  const isSameCategory = selectedItems.length >= 2 && selectedItems.every((item) => getProductCategoryKey(item) === getProductCategoryKey(selectedItems[0]));
  const catKey = isSameCategory ? getProductCategoryKey(selectedItems[0]) : null;
  const catNameMap = { vchp: 'Commercial VCHP', vaio: 'Domestic VAIO', vdhp: 'Monoblock VDHP', vcsp: 'Pool HydroSwim' };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Compare Systems</Text>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>
            {isSameCategory ? `Same Category (${catNameMap[catKey] || 'Matched'})` : `${selectedItems.length} Products Side-by-Side`}
          </Text>
        </View>

        <TouchableOpacity onPress={handleSwap} style={styles.swapHeaderBtn} activeOpacity={0.7}>
          <MaterialCommunityIcons name="swap-horizontal" size={20} color={colors.primary} />
          <Text style={[styles.swapBtnText, { color: colors.primary }]}>Swap</Text>
        </TouchableOpacity>
      </View>

      {/* Main Scroll Content */}
      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        
        {/* Dynamic Selector Header Bar */}
        <View style={[styles.pickerBar, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pickerScroll}>
            {selectedItems.map((item, idx) => (
              <View key={idx} style={[styles.pickerColumnCard, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
                <View style={styles.pickerCardHeader}>
                  <Text style={[styles.colIndexLabel, { color: colors.primary }]}>SYSTEM {idx + 1}</Text>
                  {selectedItems.length > 2 && (
                    <TouchableOpacity onPress={() => handleRemoveColumn(idx)} style={styles.removeColBtn}>
                      <MaterialCommunityIcons name="close-circle" size={18} color="#EF4444" />
                    </TouchableOpacity>
                  )}
                </View>

                <TouchableOpacity
                  style={[styles.changeModelBtn, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
                  onPress={() => handleOpenPicker(idx)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.changeModelText, { color: colors.text }]} numberOfLines={1}>
                    {item.model || item.name}
                  </Text>
                  <MaterialCommunityIcons name="chevron-down" size={16} color={colors.primary} />
                </TouchableOpacity>
              </View>
            ))}

            {selectedItems.length < 3 && (
              <TouchableOpacity
                style={[styles.addSystemCard, { borderColor: colors.primary }]}
                onPress={() => handleOpenPicker(null)}
                activeOpacity={0.8}
              >
                <MaterialCommunityIcons name="plus-circle-outline" size={22} color={colors.primary} />
                <Text style={[styles.addSystemText, { color: colors.primary }]}>+ Add System</Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </View>

        {/* Product Images & Hero Cards Row (Image 2 Format) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tableScrollContainer}>
          <View style={styles.tableWrapper}>

            {/* Header Row: Images, Titles & CTA Buttons */}
            <View style={[styles.tableRow, styles.heroHeaderRow, { borderBottomColor: colors.borderLight }]}>
              <View style={[styles.labelCol, styles.heroLabelCol, { backgroundColor: isDarkMode ? '#121C17' : '#F7FAF8' }]}>
                <Text style={[styles.labelTitleText, { color: colors.text }]}>Photo & Overview</Text>
                <Text style={[styles.labelSubText, { color: colors.textSecondary }]}>Compare Specs</Text>
              </View>

              {selectedItems.map((item, idx) => (
                <View key={idx} style={[styles.dataCol, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
                  {/* Photo */}
                  <View style={[styles.productImgBox, { backgroundColor: isDarkMode ? '#0F1A15' : '#F0F7F4' }]}>
                    {item.image ? (
                      <Image source={item.image} style={styles.productImg} resizeMode="contain" />
                    ) : (
                      <MaterialCommunityIcons name="air-conditioner" size={48} color={colors.primary} />
                    )}
                  </View>

                  {/* Title & SKU */}
                  <Text style={[styles.productTitleText, { color: colors.text }]} numberOfLines={2}>
                    {item.name || item.model}
                  </Text>
                  <Text style={[styles.productSkuText, { color: colors.primary }]}>
                    {item.sku || item.model}
                  </Text>

                  {/* Price Tag */}
                  <Text style={[styles.productPriceText, { color: colors.text }]}>
                    {item.price || item.priceRange || '₹1,85,000'}
                  </Text>

                  {/* Buy / Enquire Button */}
                  <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: colors.primary }]}
                    onPress={() => navigation.navigate('ProductDetail', { product: item })}
                    activeOpacity={0.88}
                  >
                    <Text style={styles.actionBtnText}>View Details →</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            {/* Spec Sections Loop */}
            {specSections.map((section, sIdx) => (
              <View key={sIdx} style={styles.sectionContainer}>
                {/* Section Header */}
                <View style={[styles.sectionBannerRow, { backgroundColor: isDarkMode ? '#10221A' : '#EDF7F2' }]}>
                  <Text style={[styles.sectionBannerText, { color: colors.primary }]}>
                    {section.title}
                  </Text>
                </View>

                {/* Section Specs Rows */}
                {section.rows.map((row, rIdx) => (
                  <View
                    key={rIdx}
                    style={[
                      styles.tableRow,
                      {
                        borderBottomColor: colors.borderLight,
                        backgroundColor: rIdx % 2 === 1 ? (isDarkMode ? '#0F1813' : '#FAFCFB') : colors.card,
                      },
                    ]}
                  >
                    {/* Row Label */}
                    <View style={[styles.labelCol, { backgroundColor: isDarkMode ? '#121C17' : '#F7FAF8' }]}>
                      <Text style={[styles.rowLabelText, { color: colors.text }]}>{row.label}</Text>
                    </View>

                    {/* Data Columns */}
                    {selectedItems.map((item, cIdx) => {
                      const val = row.getValue(item);
                      const isHighlighted = row.isHighlight ? row.isHighlight(item) : false;

                      return (
                        <View key={cIdx} style={[styles.dataCol, { borderColor: colors.borderLight }]}>
                          {isHighlighted && (
                            <View style={styles.highlightBadge}>
                              <MaterialCommunityIcons name="star" size={10} color="#00D084" />
                              <Text style={styles.highlightBadgeText}>{row.highlightLabel || 'Top Pick'}</Text>
                            </View>
                          )}
                          <Text
                            style={[
                              styles.cellValueText,
                              {
                                color: isHighlighted ? colors.primary : colors.text,
                                fontWeight: isHighlighted ? '800' : '500',
                              },
                            ]}
                          >
                            {val}
                          </Text>
                        </View>
                      );
                    })}
                  </View>
                ))}
              </View>
            ))}

            {/* Bottom Actions Row */}
            <View style={[styles.tableRow, styles.bottomActionRow, { backgroundColor: colors.card }]}>
              <View style={[styles.labelCol, { backgroundColor: isDarkMode ? '#121C17' : '#F7FAF8' }]}>
                <Text style={[styles.rowLabelText, { color: colors.text, fontWeight: '800' }]}>Actions</Text>
              </View>

              {selectedItems.map((item, idx) => (
                <View key={idx} style={[styles.dataCol, { borderColor: colors.borderLight }]}>
                  <TouchableOpacity
                    style={[styles.quoteBtn, { backgroundColor: isDarkMode ? '#00D084' : '#0E7A53' }]}
                    onPress={() =>
                      Alert.alert(
                        'Request Quote',
                        `Request official quote for ${item.name || item.model}?`,
                        [
                          { text: 'Cancel' },
                          {
                            text: 'Submit Request',
                            onPress: () => navigation.navigate('ServicesTab', { screen: 'ServiceBookingScreen' }),
                          },
                        ]
                      )
                    }
                    activeOpacity={0.88}
                  >
                    <Text style={styles.quoteBtnText}>Request Quote</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>

          </View>
        </ScrollView>
      </ScrollView>

      {/* Product Selection Picker Modal */}
      <Modal visible={pickerModalVisible} animationType="slide" transparent={false} onRequestClose={() => setPickerModalVisible(false)}>
        <SafeAreaView style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          {/* Modal Header */}
          <View style={[styles.modalHeader, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Select System to Compare</Text>
            <TouchableOpacity onPress={() => setPickerModalVisible(false)} style={styles.modalCloseBtn}>
              <MaterialCommunityIcons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View style={styles.modalSearchBox}>
            <View style={[styles.searchInputWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
              <MaterialCommunityIcons name="magnify" size={20} color={colors.textSecondary} />
              <TextInput
                style={[styles.searchInput, { color: colors.text }]}
                placeholder="Search models (e.g. VCHP-35, VAIO, Pool)..."
                placeholderTextColor={colors.textSecondary}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
          </View>

          {/* Category Filter Chips */}
          <View style={styles.categoryChipsRow}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
              {categories.map((cat) => {
                const active = selectedCategoryFilter === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.catChip,
                      {
                        backgroundColor: active ? (isDarkMode ? '#00D084' : '#0B4F32') : colors.card,
                        borderColor: active ? colors.primary : colors.borderLight,
                      },
                    ]}
                    onPress={() => setSelectedCategoryFilter(cat.id)}
                  >
                    <Text style={[styles.catChipText, { color: active ? (isDarkMode ? '#051E14' : '#FFFFFF') : colors.text }]}>
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Products Selection List */}
          <FlatList
            data={filteredProducts}
            keyExtractor={(p) => p.id || p.model}
            contentContainerStyle={styles.productListContainer}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.productListItem, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
                onPress={() => handleSelectProductForPicker(item)}
                activeOpacity={0.85}
              >
                <View style={[styles.pickerImgBox, { backgroundColor: isDarkMode ? '#0E1A14' : '#F0F7F3' }]}>
                  {item.image ? (
                    <Image source={item.image} style={styles.pickerImg} resizeMode="contain" />
                  ) : (
                    <MaterialCommunityIcons name="air-conditioner" size={28} color={colors.primary} />
                  )}
                </View>

                <View style={styles.pickerTextWrap}>
                  <Text style={[styles.pickerTitle, { color: colors.text }]}>{item.name || item.model}</Text>
                  <Text style={[styles.pickerSub, { color: colors.textSecondary }]}>
                    {item.capacity ? `${item.capacity} kW` : `${item.heatingCapacityKW || '15'} kW`} • COP {item.cop || '4.8'} • {item.refrigerant || 'R32'}
                  </Text>
                </View>

                <View style={[styles.selectBtn, { backgroundColor: colors.primary }]}>
                  <Text style={styles.selectBtnText}>Select</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </SafeAreaView>
      </Modal>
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
  headerBtn: {
    marginRight: 12,
  },
  headerTitleWrap: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  headerSub: {
    fontSize: 12,
    fontWeight: '500',
  },
  swapHeaderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: 'rgba(0, 208, 132, 0.12)',
  },
  swapBtnText: {
    fontSize: 12,
    fontWeight: '800',
  },

  scrollBody: {
    paddingBottom: 60,
  },

  /* Picker Bar */
  pickerBar: {
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  pickerScroll: {
    paddingHorizontal: 16,
    gap: 12,
    alignItems: 'center',
  },
  pickerColumnCard: {
    width: 170,
    borderRadius: 16,
    borderWidth: 1,
    padding: 10,
    gap: 6,
  },
  pickerCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  colIndexLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  removeColBtn: {
    padding: 2,
  },
  changeModelBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  changeModelText: {
    fontSize: 12,
    fontWeight: '700',
    flex: 1,
  },
  addSystemCard: {
    width: 120,
    height: 64,
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  addSystemText: {
    fontSize: 11,
    fontWeight: '800',
  },

  /* Side-by-Side Table Layout (Image 2 style) */
  tableScrollContainer: {
    paddingVertical: 14,
  },
  tableWrapper: {
    flexDirection: 'column',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
  },
  labelCol: {
    width: 140,
    padding: 12,
    justifyContent: 'center',
  },
  dataCol: {
    width: 190,
    padding: 12,
    borderLeftWidth: 1,
    justifyContent: 'center',
  },
  heroLabelCol: {
    justifyContent: 'center',
  },
  labelTitleText: {
    fontSize: 13,
    fontWeight: '800',
  },
  labelSubText: {
    fontSize: 11,
  },
  heroHeaderRow: {
    paddingVertical: 8,
  },

  /* Product Card in Table Header */
  productImgBox: {
    height: 100,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  productImg: {
    width: '85%',
    height: '85%',
  },
  productTitleText: {
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 17,
    marginBottom: 2,
    minHeight: 34,
  },
  productSkuText: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 6,
  },
  productPriceText: {
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 10,
  },
  actionBtn: {
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
  },

  /* Spec Section Banners */
  sectionContainer: {
    marginTop: 8,
  },
  sectionBannerRow: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sectionBannerText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  rowLabelText: {
    fontSize: 12,
    fontWeight: '600',
  },
  cellValueText: {
    fontSize: 12,
  },
  highlightBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#062C21',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  highlightBadgeText: {
    color: '#00D084',
    fontSize: 9,
    fontWeight: '800',
  },

  bottomActionRow: {
    paddingVertical: 10,
  },
  quoteBtn: {
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  quoteBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
  },

  /* Picker Modal */
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  modalCloseBtn: {
    padding: 4,
  },
  modalSearchBox: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  categoryChipsRow: {
    marginBottom: 12,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  catChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  productListContainer: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    gap: 10,
  },
  productListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  pickerImgBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerImg: {
    width: 40,
    height: 40,
  },
  pickerTextWrap: {
    flex: 1,
  },
  pickerTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  pickerSub: {
    fontSize: 11,
  },
  selectBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  selectBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
  },
});
