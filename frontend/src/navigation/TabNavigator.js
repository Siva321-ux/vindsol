import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeStack from './HomeStack';
import CalculatorStack from './CalculatorStack';
import ProductsStack from './ProductsStack';
import SavedStack from './SavedStack';
import ProfileStack from './ProfileStack';
import CustomTabBar from './CustomTabBar';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} />
      <Tab.Screen name="CalculatorTab" component={CalculatorStack} />
      <Tab.Screen name="ProductsTab" component={ProductsStack} />
      <Tab.Screen name="SavedTab" component={SavedStack} />
      <Tab.Screen name="ProfileTab" component={ProfileStack} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
