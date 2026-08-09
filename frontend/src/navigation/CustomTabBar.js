import React, { useEffect, useRef } from 'react';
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
const PILL_BG   = 'rgba(255, 255, 255, 0.22)';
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

/* ─── Sleek Icon-Only Tab Item (No Words) ─────────────────────────────────── */
const TabItem = ({ tab, isFocused, onPress }) => {
  const scaleAnim = useRef(new Animated.Value(isFocused ? 1 : 0.9)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: isFocused ? 1.08 : 0.9,
      useNativeDriver: true,
      friction: 6,
      tension: 100,
    }).start();
  }, [isFocused]);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      style={styles.tabItem}
    >
      <Animated.View
        style={[
          styles.pill,
          isFocused && styles.pillFocused,
          { transform: [{ scale: scaleAnim }] },
        ]}
      >
        <MaterialCommunityIcons
          name={isFocused ? tab.icon : tab.iconOff}
          size={23}
          color={isFocused ? ON : OFF}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

/* ─── Floating Oval Capsule Tab Bar ────────────────────────────────────────── */
const CustomTabBar = ({ state, navigation }) => {
  const insets = useSafeAreaInsets();
  const activeRoute = state.routes[state.index];
  const focusedRouteName = getFocusedRouteNameFromRoute(activeRoute);

  // Hide the bottom tab bar completely on sub-screens (e.g. ProductDetail, Payment, Calculators, Settings)
  if (focusedRouteName && !MAIN_TAB_SCREENS.includes(focusedRouteName)) {
    return null;
  }

  return (
    <View style={[styles.outer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View style={styles.bar}>
        {state.routes.map((route, i) => {
          const isFocused = state.index === i;
          return (
            <TabItem
              key={route.key}
              tab={TABS[i]}
              isFocused={isFocused}
              onPress={() => {
                const e = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!isFocused && !e.defaultPrevented) navigation.navigate(route.name);
              }}
            />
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
  },

  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },

  pill: {
    width: 42,
    height: 42,
    borderRadius: 21,            // Circular icon container
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillFocused: {
    backgroundColor: PILL_BG,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
});

export default CustomTabBar;
