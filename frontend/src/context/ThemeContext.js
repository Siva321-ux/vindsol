import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export const LIGHT_COLORS = {
  background: '#F4F7F5',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  text: '#0F1715',
  textSecondary: '#5A736B',
  textLight: '#8EA49C',
  border: '#E3EBE7',
  borderLight: '#EDF3F0',
  primary: '#085F45',
  primaryDark: '#054431',
  primaryLight: '#E6F4F0',
  primarySurface: '#F0F8F5',
  accent: '#00A86B',
  accentMint: '#E6F4F0',
  heroCardBg: '#085F45',
  heroCardText: '#FFFFFF',
  heroCardSub: '#A3D9C9',
  pillBg: '#0F6B50',
  pillText: '#FFFFFF',
  orangeCta: '#F57C00',
  orangeTint: '#FFF8F0',
  orangeBorder: '#FFE0B2',
  error: '#D32F2F',
  headerBg: '#F4F7F5',
  inputBg: '#FFFFFF',
  tabActive: '#00A86B',
  tabInactive: '#7E988F',
  iconBg: '#E6F4F0',
  iconColor: '#085F45',
};

export const DARK_COLORS = {
  background: '#09100D',
  surface: '#121C17',
  card: '#121C17',
  text: '#F1F5F3',
  textSecondary: '#8BA89D',
  textLight: '#5F7A70',
  border: '#1B2A22',
  borderLight: '#16241D',
  primary: '#00D084',
  primaryDark: '#08412F',
  primaryLight: '#1A2F27',
  primarySurface: '#162822',
  accent: '#00D084',
  accentMint: '#1A2F27',
  heroCardBg: '#093325',
  heroCardBorder: '#1A6046',
  heroCardText: '#FFFFFF',
  heroCardSub: '#97CFC0',
  pillBg: '#13352A',
  pillText: '#F1F5F3',
  orangeCta: '#F57C00',
  orangeTint: '#1F1A14',
  orangeBorder: '#3D2D1B',
  error: '#EF5350',
  headerBg: '#09100D',
  inputBg: '#121C17',
  tabActive: '#00D084',
  tabInactive: '#4B665C',
  iconBg: '#1A2F27',
  iconColor: '#00D084',
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const colors = isDarkMode ? DARK_COLORS : LIGHT_COLORS;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;
