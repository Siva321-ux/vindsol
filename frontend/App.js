import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import TabNavigator from './src/navigation/TabNavigator';
import ResponsiveFrame from './src/components/common/ResponsiveFrame';
import ErrorBoundary from './src/components/common/ErrorBoundary';
import { SavedProvider } from './src/context/SavedContext';
import { CompareProvider } from './src/context/CompareContext';
import { ReportsProvider } from './src/context/ReportsContext';
import { ThemeProvider } from './src/context/ThemeContext';
import { AuthProvider } from './src/context/AuthContext';
import { TicketsProvider } from './src/context/TicketsContext';
import { OrdersProvider } from './src/context/OrdersContext';
import { CartProvider } from './src/context/CartContext';

export default function App() {
  return (
    <ResponsiveFrame>
      <ErrorBoundary>
        <ThemeProvider>
          <AuthProvider>
            <CartProvider>
              <OrdersProvider>
                <TicketsProvider>
                  <SavedProvider>
                    <CompareProvider>
                      <ReportsProvider>
                        <NavigationContainer>
                          <StatusBar style="light" />
                          <TabNavigator />
                        </NavigationContainer>
                      </ReportsProvider>
                    </CompareProvider>
                  </SavedProvider>
                </TicketsProvider>
              </OrdersProvider>
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </ResponsiveFrame>
  );
}
