import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';

const GREEN     = '#0B7A3E';
const GREEN_SHD = '#065A2D';
const PILL_BG   = 'rgba(255, 255, 255, 0.28)';
const ON        = '#FFFFFF';
const OFF       = 'rgba(255, 255, 255, 0.55)';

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

/* ─── Floating Oval Capsule Tab Bar with Smooth Sliding Active Pill ──────────────── */
const CustomTabBar = ({ state, navigation }) => {
  const insets = useSafeAreaInsets();
  const activeRoute = state.routes[state.index];
  const focusedRouteName = getFocusedRouteNameFromRoute(activeRoute);

  const [barWidth, setBarWidth] = useState(0);
  const slideAnim = useRef(new Animated.Value(state.index)).current;

  // Spring animation when tab index changes
  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: state.index,
      friction: 8,
      tension: 70,
      useNativeDriver: false,
    }).start();
  }, [state.index]);

  // Hide the bottom tab bar on sub-screens (e.g. ProductDetail, Payment, RecommendationDetail, Settings)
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

  return (
    <View style={[styles.outer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View
        style={styles.bar}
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
            <View style={styles.pillInner} />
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
                color={isFocused ? ON : OFF}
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
    paddingHorizontal: 24,       // Floating inset from screen edges for true oval capsule shape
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
    backgroundColor: GREEN,
    borderRadius: 30,             // Perfect full oval capsule curve
    height: 54,
    paddingHorizontal: 8,
    shadowColor: GREEN_SHD,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    position: 'relative',
  },

  slidingPill: {
    position: 'absolute',
    top: 6,
    bottom: 6,
    left: 8,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },

  pillInner: {
    width: 44,
    height: 42,
    borderRadius: 21,            // Circular icon active pill
    backgroundColor: PILL_BG,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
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
