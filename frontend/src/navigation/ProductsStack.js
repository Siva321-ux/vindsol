import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductsScreen      from '../screens/ProductsScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import PaymentScreen       from '../screens/PaymentScreen';
import SuccessScreen       from '../screens/SuccessScreen';

const Stack = createNativeStackNavigator();

const ProductsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="ProductsScreen" component={ProductsScreen} />
      <Stack.Screen name="ProductDetail"  component={ProductDetailScreen} />
      <Stack.Screen name="Payment"        component={PaymentScreen} />
      <Stack.Screen name="SuccessScreen"  component={SuccessScreen} />
    </Stack.Navigator>
  );
};

export default ProductsStack;
