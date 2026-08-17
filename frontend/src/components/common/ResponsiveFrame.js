/**
 * ResponsiveFrame
 *
 * On native (iOS / Android): renders children full-screen, no changes.
 * On web with a narrow viewport (≤ 480 px): renders children full-screen.
 * On web with a wide viewport (> 480 px, i.e. tablet / desktop):
 *   - centres a phone-shaped frame (390 × 844 px) on a gradient backdrop
 *   - the frame has a dark bezel, rounded corners, and a subtle notch bar
 *   - the inner screen clips content and shows the app inside
 */

import React from 'react';
import {
  View,
  StyleSheet,
  Platform,
  useWindowDimensions,
  Text,
  Image,
} from 'react-native';

const VINDSOL_LOGO = require('../../../assets/vindsol_logo.png');
const VINDSOL_BRAND_LOGO = require('../../../assets/vindsol_brand_logo.png');

// Phone frame dimensions (iPhone 14 Pro-like)
const FRAME_W  = 390;
const FRAME_H  = 844;
const BEZEL    = 12;
const RADIUS   = 50;
const INNER_R  = RADIUS - BEZEL + 2;

// ─── Decorative notch bar inside the bezel ────────────────────────────────────
const NotchBar = () => (
  <View style={notch.row}>
    <View style={notch.pill} />
    <View style={notch.camera} />
  </View>
);

const notch = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 30,
    backgroundColor: '#0D0D0D',
    borderTopLeftRadius: INNER_R,
    borderTopRightRadius: INNER_R,
    paddingTop: 8,
  },
  pill: {
    width: 60,
    height: 6,
    backgroundColor: '#2A2A2A',
    borderRadius: 4,
  },
  camera: {
    width: 10,
    height: 10,
    backgroundColor: '#1F1F1F',
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#333333',
  },
});

// ─── Backdrop gradient (pure CSS on web, fallback View on native) ─────────────
const Backdrop = ({ children }) => {
  if (Platform.OS === 'web') {
    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '24px',
          padding: '24px 0',
          minHeight: '100vh',
          background:
            'radial-gradient(ellipse at 60% 30%, #d4edda 0%, #a8d5b5 30%, #5aab7a 60%, #0B7A3E 100%)',
        }}
      >
        {children}
      </div>
    );
  }
  // Fallback for native (should not normally be used)
  return <View style={{ flex: 1, backgroundColor: '#0B7A3E', alignItems: 'center', justifyContent: 'center' }}>{children}</View>;
};

// ─── Branding watermark below the frame ───────────────────────────────────────
const Watermark = () => (
  <View style={wm.container}>
    <Image source={VINDSOL_BRAND_LOGO} style={wm.logoImg} resizeMode="contain" />
    <Text style={wm.tagline}>Heat Pump Solutions</Text>
  </View>
);

const wm = StyleSheet.create({
  container: { alignItems: 'center', marginTop: 16 },
  logoImg: {
    width: 150,
    height: 38,
    marginBottom: 4,
    tintColor: '#FFFFFF',
  },
  tagline: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 1.5,
    marginTop: 2,
  },
});

// ─── Main component ───────────────────────────────────────────────────────────
const ResponsiveFrame = ({ children }) => {
  const { width } = useWindowDimensions();

  // On native or small screens → full screen, no frame
  if (Platform.OS !== 'web' || width <= 480) {
    return <>{children}</>;
  }

  // On wide web screens → phone frame
  return (
    <Backdrop>
      <View style={frame.device}>
        {/* Side buttons (decorative) */}
        <View style={[frame.sideBtn, frame.volUp]} />
        <View style={[frame.sideBtn, frame.volDown]} />
        <View style={[frame.sideBtn, frame.power]} />

        {/* Notch bar */}
        <NotchBar />

        {/* App screen */}
        <View style={frame.screen}>
          {children}
        </View>

        {/* Bottom chin */}
        <View style={frame.chin}>
          <View style={frame.homeBar} />
        </View>
      </View>
      <Watermark />
    </Backdrop>
  );
};

const frame = StyleSheet.create({
  device: {
    width: FRAME_W,
    height: FRAME_H,
    backgroundColor: '#0D0D0D',
    borderRadius: RADIUS,
    overflow: 'hidden',
    // Multi-layer shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 24 },
    shadowOpacity: 0.55,
    shadowRadius: 48,
    elevation: 32,
    position: 'relative',
    borderWidth: 1,
    borderColor: '#333333',
  },
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  chin: {
    height: 28,
    backgroundColor: '#0D0D0D',
    borderBottomLeftRadius: INNER_R,
    borderBottomRightRadius: INNER_R,
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeBar: {
    width: 100,
    height: 5,
    backgroundColor: '#3A3A3A',
    borderRadius: 3,
  },
  // Decorative side buttons
  sideBtn: {
    position: 'absolute',
    backgroundColor: '#1A1A1A',
    borderRadius: 3,
    zIndex: 10,
  },
  volUp: {
    left: -4,
    top: 110,
    width: 4,
    height: 36,
  },
  volDown: {
    left: -4,
    top: 158,
    width: 4,
    height: 36,
  },
  power: {
    right: -4,
    top: 130,
    width: 4,
    height: 60,
  },
});

export default ResponsiveFrame;
