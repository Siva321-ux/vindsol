import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, FlatList } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../../theme/theme';
import { useTheme } from '../../context/ThemeContext';

/**
 * Production-Grade Responsive DropdownSelect Component (Dark Theme Supported)
 */
const DropdownSelect = ({
  label,
  options = [],
  selected,
  selectedValue,
  onSelect,
  onValueChange,
  placeholder = 'Select an option',
  required,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const { colors } = useTheme();

  const activeValue = selected !== undefined ? selected : selectedValue;
  const handleSelection = onSelect || onValueChange || (() => {});

  const selectedOption = options.find(
    (opt) => (opt.value !== undefined ? opt.value : opt.id) === activeValue
  );

  const getLabel = (opt) => opt.label || opt.title || opt.name || String(opt);
  const getValue = (opt) => (opt.value !== undefined ? opt.value : opt.id !== undefined ? opt.id : opt);

  const handleSelect = (val) => {
    handleSelection(val);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      {label ? (
        <Text style={[styles.label, { color: colors.text }]}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      ) : null}

      <TouchableOpacity
        style={[styles.selector, { backgroundColor: colors.card, borderColor: colors.borderLight }]}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.85}
      >
        <Text
          style={[
            styles.selectorText,
            { color: selectedOption ? colors.text : colors.textLight },
          ]}
          numberOfLines={1}
        >
          {selectedOption ? getLabel(selectedOption) : placeholder}
        </Text>
        <MaterialCommunityIcons name="chevron-down" size={22} color={colors.primary} />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={[styles.modalHeader, { borderBottomColor: colors.borderLight }]}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>{label || 'Select Option'}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeBtn}>
                <MaterialCommunityIcons name="close" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <FlatList
              data={options}
              keyExtractor={(item, index) => String(getValue(item) || index)}
              renderItem={({ item }) => {
                const val = getValue(item);
                const isSelected = activeValue === val;
                return (
                  <TouchableOpacity
                    style={[
                      styles.optionItem,
                      { borderBottomColor: colors.borderLight },
                      isSelected && { backgroundColor: colors.primarySurface },
                    ]}
                    onPress={() => handleSelect(val)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        { color: isSelected ? colors.primary : colors.text },
                        isSelected && styles.selectedOptionText,
                      ]}
                    >
                      {getLabel(item)}
                    </Text>
                    {isSelected && (
                      <MaterialCommunityIcons name="check" size={20} color={colors.primary} />
                    )}
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    lineHeight: 18,
  },
  required: {
    color: '#C62828',
  },
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 18,
    minHeight: 52,
    paddingHorizontal: 14,
  },
  selectorText: {
    fontSize: 15,
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '65%',
    paddingBottom: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 4,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  optionText: {
    fontSize: 15,
  },
  selectedOptionText: {
    fontWeight: '700',
  },
});

export default DropdownSelect;
