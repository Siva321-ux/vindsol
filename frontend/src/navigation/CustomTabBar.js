import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';

const TABS = [
  { label: 'Home',     icon: 'home-variant',       iconOff: 'home-variant-outline',      route: 'HomeTab',     screen: 'HomeScreen' },
  { label: 'Products', icon: 'cube-scan',          iconOff: 'cube-outline',              route: 'ProductsTab', screen: 'ProductsScreen' },
  { label: 'Services', icon: 'wrench-clock',       iconOff: 'wrench-clock-outline',      route: 'ServicesTab', screen: 'ServicesScreen' },
  { label: 'Blog',     icon: 'text-box-multiple',  iconOff: 'text-box-multiple-outline', route: 'BlogTab',     screen: 'BlogScreen' },
  { label: 'Profile',  icon: 'account',            iconOff: 'account-outline',           route: 'ProfileTab',  screen: 'ProfileScreen' },
];

const MAIN_TAB_SCREENS = [
  'HomeScreen',
  'ProductsScreen',
  'ServicesScreen',
  'BlogScreen',
  'ProfileScreen',
  'Settings',
  'SettingsScreen',
  undefined,
];

/* ─── Floating Oval Capsule Tab Bar matching Reference Image ──────────────── */
const CustomTabBar = ({ state, navigation }) => {
  const insets = useSafeAreaInsets();
  const activeRoute = state.routes[state.index];
  const focusedRouteName = getFocusedRouteNameFromRoute(activeRoute);
  const { colors, isDarkMode } = useTheme();

  const [barWidth, setBarWidth] = useState(0);
  const slideAnim = useRef(new Animated.Value(state.index)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: state.index,
      friction: 8,
      tension: 70,
      useNativeDriver: false,
    }).start();
  }, [state.index]);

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
        style={[
          styles.bar,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            shadowColor: isDarkMode ? '#000' : 'rgba(11, 35, 27, 0.15)',
          },
        ]}
        onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
      >
        {/* Animated Active Tab Pill Highlight */}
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
                  backgroundColor: isDarkMode ? 'rgba(0, 208, 132, 0.15)' : 'rgba(0, 168, 107, 0.10)',
                },
              ]}
            />
          </Animated.View>
        )}

        {/* Tab Items Row */}
        {state.routes.map((route, i) => {
          const isFocused = state.index === i;
          const tab = TABS[i] || TABS[0];
          const activeColor = colors.tabActive;
          const inactiveColor = colors.tabInactive;

          return (
            <TouchableOpacity
              key={route.key}
              onPress={() => {
                const e = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!e.defaultPrevented) {
                  if (tab.screen) {
                    navigation.navigate(tab.route, { screen: tab.screen });
                  } else {
                    navigation.navigate(route.name);
                  }
                }
              }}
              activeOpacity={0.75}
              style={styles.tabItem}
            >
              <MaterialCommunityIcons
                name={isFocused ? tab.icon : tab.iconOff}
                size={24}
                color={isFocused ? activeColor : inactiveColor}
              />
              <Text
                style={[
                  styles.tabLabel,
                  { color: isFocused ? activeColor : inactiveColor, fontWeight: isFocused ? '700' : '500' },
                ]}
              >
                {tab.label}
              </Text>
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
    paddingHorizontal: 16,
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
    borderRadius: 36,
    height: 66,
    paddingHorizontal: 8,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 10,
    borderWidth: 1,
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
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    zIndex: 2,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 2,
  },
});

export default CustomTabBar;
