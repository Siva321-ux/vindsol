import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useCompare } from '../../context/CompareContext';
import { useTheme } from '../../context/ThemeContext';

export const FloatingCompareBar = () => {
  return null;
};

export default FloatingCompareBar;

const styles = StyleSheet.create({
  floatingContainer: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 99999,
    alignItems: 'center',
  },
  barInner: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1.5,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  badgeCountCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#00D084',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeCountText: {
    color: '#051E14',
    fontWeight: '900',
    fontSize: 13,
  },
  textWrap: {
    flex: 1,
  },
  barTitle: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  barSub: {
    color: '#A7F3D0',
    fontSize: 11,
    fontWeight: '500',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  clearBtn: {
    padding: 6,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  compareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
  },
  compareBtnText: {
    color: '#051E14',
    fontWeight: '800',
    fontSize: 13,
  },
});
