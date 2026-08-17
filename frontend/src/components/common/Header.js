import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';

const Header = ({
  title,
  subtitle,
  showBack = true,
  onBackPress,
  rightComponent,
  style,
}) => {
  const navigation = useNavigation();
  const { colors } = useTheme();

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else if (navigation && navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const safeTopPadding = Platform.OS === 'ios' ? 44 : (StatusBar.currentHeight || 24) + 4;

  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor: colors.headerBg,
          borderBottomColor: colors.borderLight,
          paddingTop: safeTopPadding,
        },
        style,
      ]}
    >
      {showBack ? (
        <TouchableOpacity onPress={handleBack} style={styles.headerBtn} activeOpacity={0.8}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
      ) : (
        <View style={styles.headerBtnPlaceholder} />
      )}

      <View style={styles.titleContainer}>
        {title ? (
          <Text style={[styles.headerTitle, { color: colors.text }]} numberOfLines={1}>
            {title}
          </Text>
        ) : null}
        {subtitle ? (
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      {rightComponent ? (
        <View style={styles.rightWrap}>{rightComponent}</View>
      ) : (
        <View style={styles.headerBtnPlaceholder} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerBtn: {
    padding: 6,
    borderRadius: 8,
  },
  headerBtnPlaceholder: {
    width: 36,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 1,
  },
  rightWrap: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});

export default Header;
