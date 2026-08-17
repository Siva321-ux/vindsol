import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';

const CTABanner = ({ title, description, buttonText, onPress }) => {
  const { colors, isDarkMode } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.heroCardBg,
          borderColor: isDarkMode ? colors.heroCardBorder : 'transparent',
          borderWidth: isDarkMode ? 1 : 0,
        },
      ]}
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.heroCardText }]}>{title}</Text>
        <Text style={[styles.description, { color: colors.heroCardSub }]}>{description}</Text>
        
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.pillBg }]}
          onPress={onPress}
          activeOpacity={0.85}
        >
          <Text style={[styles.buttonText, { color: colors.pillText }]}>{buttonText}</Text>
          <MaterialCommunityIcons name="arrow-right" size={16} color={colors.pillText} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.illustrationContainer}>
        <MaterialCommunityIcons name="solar-power" size={80} color="rgba(255,255,255,0.15)" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  content: {
    flex: 1,
    zIndex: 2,
  },
  title: {
    fontWeight: '800',
    fontSize: 18,
    marginBottom: 6,
  },
  description: {
    fontWeight: '500',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 14,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  buttonText: {
    fontWeight: '700',
    fontSize: 12,
    marginRight: 6,
  },
  illustrationContainer: {
    position: 'absolute',
    right: -10,
    bottom: -10,
    zIndex: 1,
  },
});

export default CTABanner;
