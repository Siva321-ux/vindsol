import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../../theme/theme';

/**
 * SearchBar Component
 * @param {Object} props
 * @param {string} props.value - Input value
 * @param {function} props.onChangeText - Change handler
 * @param {function} props.onFilterPress - Filter button press handler
 * @param {string} [props.placeholder] - Placeholder text
 */
const SearchBar = ({ value, onChangeText, onFilterPress, placeholder = 'Search...' }) => {
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <MaterialCommunityIcons
          name="magnify"
          size={theme.SIZES.iconMd}
          color={theme.COLORS.textLight}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.COLORS.textLight}
        />
      </View>
      {onFilterPress && (
        <TouchableOpacity style={styles.filterButton} onPress={onFilterPress}>
          <MaterialCommunityIcons
            name="tune"
            size={theme.SIZES.icon}
            color={theme.COLORS.white}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.SIZES.spacing12,
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.COLORS.surface,
    borderRadius: theme.SIZES.radiusFull,
    height: theme.SIZES.inputHeight,
    paddingHorizontal: theme.SIZES.spacing16,
  },
  searchIcon: {
    marginRight: theme.SIZES.spacing8,
  },
  input: {
    flex: 1,
    ...theme.FONTS.regular,
    fontSize: theme.SIZES.base,
    color: theme.COLORS.text,
  },
  filterButton: {
    width: theme.SIZES.inputHeight,
    height: theme.SIZES.inputHeight,
    borderRadius: theme.SIZES.radiusFull,
    backgroundColor: theme.COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.SHADOWS.small,
  },
});

export default SearchBar;
