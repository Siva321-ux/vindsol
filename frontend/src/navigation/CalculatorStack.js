import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CalculatorScreen       from '../screens/CalculatorScreen';
import CommercialSizingSheetScreen from '../screens/CommercialSizingSheetScreen';
import DomesticHotWaterCalc   from '../screens/DomesticHotWaterCalc';
import SwimmingPoolCalc        from '../screens/SwimmingPoolCalc';
import CommercialHotWaterCalc  from '../screens/CommercialHotWaterCalc';
import ThermodynamicSolarCalc  from '../screens/ThermodynamicSolarCalc';
import CustomCapacityCalc      from '../screens/CustomCapacityCalc';
import InstallationDetails     from '../screens/InstallationDetails';
import WaterConditionsScreen   from '../screens/WaterConditionsScreen';
import ResultScreen            from '../screens/ResultScreen';
import ProductDetailScreen     from '../screens/ProductDetailScreen';
import RecommendationDetailScreen from '../screens/RecommendationDetailScreen';
import ModelComparisonMatrix   from '../screens/ModelComparisonMatrix';
import DownloadsScreen         from '../screens/DownloadsScreen';
import PaymentScreen           from '../screens/PaymentScreen';
import OrderDetailScreen       from '../screens/OrderDetailScreen';
import NotFoundScreen          from '../screens/NotFoundScreen';

const Stack = createNativeStackNavigator();

const CalculatorStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <Stack.Screen name="CalculatorScreen"      component={CalculatorScreen} />
    <Stack.Screen name="CommercialSizingSheetScreen" component={CommercialSizingSheetScreen} />
    <Stack.Screen name="DomesticHotWaterCalc"  component={DomesticHotWaterCalc} />
    <Stack.Screen name="SwimmingPoolCalc"       component={SwimmingPoolCalc} />
    <Stack.Screen name="CommercialHotWaterCalc" component={CommercialHotWaterCalc} />
    <Stack.Screen name="ThermodynamicSolarCalc" component={ThermodynamicSolarCalc} />
    <Stack.Screen name="CustomCapacityCalc"    component={CustomCapacityCalc} />
    <Stack.Screen name="InstallationDetails"   component={InstallationDetails} />
    <Stack.Screen name="WaterConditionsScreen" component={WaterConditionsScreen} />
    <Stack.Screen name="ResultScreen"          component={ResultScreen} />
    <Stack.Screen name="RecommendationDetail"  component={RecommendationDetailScreen} />
    <Stack.Screen name="ModelComparisonMatrix" component={ModelComparisonMatrix} />
    <Stack.Screen name="DownloadsScreen"       component={DownloadsScreen} />
    <Stack.Screen name="ProductDetail"         component={ProductDetailScreen} />
    <Stack.Screen name="Payment"               component={PaymentScreen} />
    <Stack.Screen name="OrderDetail"           component={OrderDetailScreen} />
    <Stack.Screen name="NotFound"              component={NotFoundScreen} />
  </Stack.Navigator>
);

export default CalculatorStack;
