import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export const LIGHT_COLORS = {
  background: '#F7F9F7',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  text: '#1A1A1A',
  textSecondary: '#666666',
  textLight: '#999999',
  border: '#E0E0E0',
  borderLight: '#E2EBE4',
  primary: '#0B7A3E',
  primaryDark: '#065A2D',
  primaryLight: '#E8F5E9',
  primarySurface: '#F0FAF4',
  error: '#D32F2F',
  headerBg: '#FFFFFF',
  inputBg: '#F9FBF9',
};

export const DARK_COLORS = {
  background: '#121714',
  surface: '#1A211D',
  card: '#1D2520',
  text: '#F1F5F2',
  textSecondary: '#A0ACA4',
  textLight: '#6E7A72',
  border: '#2A352F',
  borderLight: '#25302A',
  primary: '#34D399',
  primaryDark: '#059669',
  primaryLight: '#143826',
  primarySurface: '#163324',
  error: '#F87171',
  headerBg: '#171E1A',
  inputBg: '#1A231E',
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
