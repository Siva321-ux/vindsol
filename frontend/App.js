import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import TabNavigator from './src/navigation/TabNavigator';
import ResponsiveFrame from './src/components/common/ResponsiveFrame';
import ErrorBoundary from './src/components/common/ErrorBoundary';
import { SavedProvider } from './src/context/SavedContext';
import { ThemeProvider } from './src/context/ThemeContext';

export default function App() {
  return (
    <ResponsiveFrame>
      <ErrorBoundary>
        <ThemeProvider>
          <SavedProvider>
            <NavigationContainer>
              <StatusBar style="light" />
              <TabNavigator />
            </NavigationContainer>
          </SavedProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </ResponsiveFrame>
  );
}
