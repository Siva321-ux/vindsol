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
  background: '#121614',
  surface: '#1A211D',
  card: '#1E2622',
  text: '#E8ECE9',
  textSecondary: '#9EA8A1',
  textLight: '#6C7770',
  border: '#2A352F',
  borderLight: '#232D28',
  primary: '#2E7D32',
  primaryDark: '#1B5E20',
  primaryLight: '#1C3325',
  primarySurface: '#1C3325',
  error: '#EF5350',
  headerBg: '#1A211D',
  inputBg: '#18201B',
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
