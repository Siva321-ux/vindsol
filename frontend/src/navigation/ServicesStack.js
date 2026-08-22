import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ServicesScreen from '../screens/ServicesScreen';
import ServiceBookingScreen from '../screens/ServiceBookingScreen';
import FAQScreen from '../screens/FAQScreen';
import DownloadsScreen from '../screens/DownloadsScreen';
import CalculatorScreen from '../screens/CalculatorScreen';
import CommercialHotWaterCalc from '../screens/CommercialHotWaterCalc';
import DomesticHotWaterCalc from '../screens/DomesticHotWaterCalc';
import SwimmingPoolCalc from '../screens/SwimmingPoolCalc';
import ThermodynamicSolarCalc from '../screens/ThermodynamicSolarCalc';
import CustomCapacityCalc from '../screens/CustomCapacityCalc';
import CommercialSizingSheetScreen from '../screens/CommercialSizingSheetScreen';
import ResultScreen from '../screens/ResultScreen';
import RecommendationDetailScreen from '../screens/RecommendationDetailScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import TicketDetailScreen from '../screens/TicketDetailScreen';
import MyServiceRequestsScreen from '../screens/MyServiceRequestsScreen';

const Stack = createNativeStackNavigator();

const ServicesStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="ServicesScreen" component={ServicesScreen} />
      <Stack.Screen name="ServiceBookingScreen" component={ServiceBookingScreen} />
      <Stack.Screen name="FAQScreen" component={FAQScreen} />
      <Stack.Screen name="DownloadsScreen" component={DownloadsScreen} />
      <Stack.Screen name="CalculatorScreen" component={CalculatorScreen} />
      <Stack.Screen name="CommercialHotWaterCalc" component={CommercialHotWaterCalc} />
      <Stack.Screen name="DomesticHotWaterCalc" component={DomesticHotWaterCalc} />
      <Stack.Screen name="SwimmingPoolCalc" component={SwimmingPoolCalc} />
      <Stack.Screen name="ThermodynamicSolarCalc" component={ThermodynamicSolarCalc} />
      <Stack.Screen name="CustomCapacityCalc" component={CustomCapacityCalc} />
      <Stack.Screen name="CommercialSizingSheetScreen" component={CommercialSizingSheetScreen} />
      <Stack.Screen name="ResultScreen" component={ResultScreen} />
      <Stack.Screen name="RecommendationDetail" component={RecommendationDetailScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="TicketDetail" component={TicketDetailScreen} />
      <Stack.Screen name="MyServiceRequestsScreen" component={MyServiceRequestsScreen} />
    </Stack.Navigator>
  );
};

export default ServicesStack;
