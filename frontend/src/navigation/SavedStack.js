import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SavedScreen         from '../screens/SavedScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import PaymentScreen       from '../screens/PaymentScreen';
import OrderDetailScreen   from '../screens/OrderDetailScreen';

const Stack = createNativeStackNavigator();

const SavedStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="SavedScreen"   component={SavedScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="Payment"       component={PaymentScreen} />
      <Stack.Screen name="OrderDetail"   component={OrderDetailScreen} />
    </Stack.Navigator>
  );
};

export default SavedStack;
