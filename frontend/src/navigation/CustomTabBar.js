import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';

const TABS = [
  { label: 'Home',     icon: 'home',               iconOff: 'home-outline' },
  { label: 'Calc',     icon: 'calculator-variant',  iconOff: 'calculator-variant-outline' },
  { label: 'Products', icon: 'cube',                iconOff: 'cube-outline' },
  { label: 'Saved',    icon: 'bookmark',            iconOff: 'bookmark-outline' },
  { label: 'Profile',  icon: 'account',             iconOff: 'account-outline' },
];

const MAIN_TAB_SCREENS = [
  'HomeScreen',
  'CalculatorScreen',
  'ProductsScreen',
  'SavedScreen',
  'ProfileScreen',
  undefined,
];

/* ─── Premium Frosted Glassmorphism Floating Tab Bar ──────────────────────── */
const CustomTabBar = ({ state, navigation }) => {
  const insets = useSafeAreaInsets();
  const { isDarkMode } = useTheme();

  const activeRoute = state.routes[state.index];
  const focusedRouteName = getFocusedRouteNameFromRoute(activeRoute);

  const [barWidth, setBarWidth] = useState(0);
  const slideAnim = useRef(new Animated.Value(state.index)).current;

  // Spring animation when tab index changes
  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: state.index,
      friction: 9,
      tension: 80,
      useNativeDriver: false,
    }).start();
  }, [state.index]);

  // Hide the bottom tab bar on sub-screens
  if (focusedRouteName && !MAIN_TAB_SCREENS.includes(focusedRouteName)) {
    return null;
  }

  const tabWidth = barWidth > 0 ? (barWidth - 16) / TABS.length : 0;

  const translateX = slideAnim.interpolate({
    inputRange: [0, 1, 2, 3, 4],
    outputRange: [
      0,
      tabWidth,
      tabWidth * 2,
      tabWidth * 3,
      tabWidth * 4,
    ],
  });

  // True Glassmorphism color palette
  const glassBg = isDarkMode
    ? 'rgba(10, 36, 23, 0.68)'        // Translucent deep obsidian emerald
    : 'rgba(255, 255, 255, 0.65)';    // Translucent frosted white glass

  const glassBorder = isDarkMode
    ? 'rgba(52, 211, 153, 0.38)'      // Glowing emerald border
    : 'rgba(16, 185, 129, 0.40)';     // Crisp emerald glass border

  const activePillBg = isDarkMode
    ? 'rgba(52, 211, 153, 0.25)'      // Translucent emerald lens
    : 'rgba(16, 185, 129, 0.20)';     // Light translucent green active lens

  const activePillBorder = isDarkMode
    ? 'rgba(52, 211, 153, 0.70)'
    : 'rgba(16, 185, 129, 0.65)';

  const iconActiveColor = isDarkMode ? '#34D399' : '#0B7A3E';
  const iconInactiveColor = isDarkMode ? 'rgba(167, 243, 208, 0.55)' : 'rgba(11, 122, 62, 0.55)';

  return (
    <View style={[styles.outer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View
        style={[
          styles.bar,
          {
            backgroundColor: glassBg,
            borderColor: glassBorder,
          },
          Platform.OS === 'web' && {
            backdropFilter: 'blur(24px) saturate(200%)',
            WebkitBackdropFilter: 'blur(24px) saturate(200%)',
          },
        ]}
        onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
      >
        {/* Animated Sliding Active Pill Background */}
        {barWidth > 0 && (
          <Animated.View
            style={[
              styles.slidingPill,
              {
                width: tabWidth,
                transform: [{ translateX }],
              },
            ]}
          >
            <View
              style={[
                styles.pillInner,
                {
                  backgroundColor: activePillBg,
                  borderColor: activePillBorder,
                },
              ]}
            />
          </Animated.View>
        )}

        {/* Tab Items Row */}
        {state.routes.map((route, i) => {
          const isFocused = state.index === i;
          const tab = TABS[i];

          return (
            <TouchableOpacity
              key={route.key}
              onPress={() => {
                const e = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!isFocused && !e.defaultPrevented) navigation.navigate(route.name);
              }}
              activeOpacity={0.75}
              style={styles.tabItem}
            >
              <MaterialCommunityIcons
                name={isFocused ? tab.icon : tab.iconOff}
                size={23}
                color={isFocused ? iconActiveColor : iconInactiveColor}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

/* ─── Styles ────────────────────────────────────────────────────────────────── */
const styles = StyleSheet.create({
  outer: {
    backgroundColor: 'transparent',
    paddingHorizontal: 24,       // Floating inset from screen edges for true capsule shape
    paddingTop: 6,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 999,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderRadius: 32,             // Smooth full oval capsule curve
    height: 56,
    paddingHorizontal: 8,
    borderWidth: 1.5,
    position: 'relative',
    // NO SHADOW
    shadowOpacity: 0,
    elevation: 0,
  },

  slidingPill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 8,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },

  pillInner: {
    width: 40,
    height: 40,
    borderRadius: 20,            // Perfectly centered circular active lens
    borderWidth: 1.5,
    // NO SHADOW
    shadowOpacity: 0,
    elevation: 0,
  },

  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    zIndex: 2,
  },
});

export default CustomTabBar;
