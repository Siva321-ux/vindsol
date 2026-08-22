import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductsScreen          from '../screens/ProductsScreen';
import ProductDetailScreen     from '../screens/ProductDetailScreen';
import PaymentScreen           from '../screens/PaymentScreen';
import CommercialHotWaterCalc  from '../screens/CommercialHotWaterCalc';
import DomesticHotWaterCalc    from '../screens/DomesticHotWaterCalc';
import CalculatorScreen        from '../screens/CalculatorScreen';
import CommercialSizingSheetScreen from '../screens/CommercialSizingSheetScreen';
import SwimmingPoolCalc        from '../screens/SwimmingPoolCalc';
import ThermodynamicSolarCalc  from '../screens/ThermodynamicSolarCalc';
import CustomCapacityCalc      from '../screens/CustomCapacityCalc';
import InstallationDetails     from '../screens/InstallationDetails';
import WaterConditionsScreen   from '../screens/WaterConditionsScreen';
import ResultScreen            from '../screens/ResultScreen';
import RecommendationDetailScreen from '../screens/RecommendationDetailScreen';
import ModelComparisonMatrix   from '../screens/ModelComparisonMatrix';
import DownloadsScreen         from '../screens/DownloadsScreen';
import NotificationsScreen     from '../screens/NotificationsScreen';
import OrderSuccessScreen      from '../screens/OrderSuccessScreen';
import OrderDetailScreen      from '../screens/OrderDetailScreen';
import MyOrdersScreen         from '../screens/MyOrdersScreen';
import CartScreen             from '../screens/CartScreen';

const Stack = createNativeStackNavigator();

const ProductsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="ProductsScreen"          component={ProductsScreen} />
      <Stack.Screen name="ProductDetail"           component={ProductDetailScreen} />
      <Stack.Screen name="Payment"                 component={PaymentScreen} />
      <Stack.Screen name="OrderSuccess"            component={OrderSuccessScreen} />
      <Stack.Screen name="OrderDetail"             component={OrderDetailScreen} />
      <Stack.Screen name="MyOrders"                component={MyOrdersScreen} />
      <Stack.Screen name="Cart"                    component={CartScreen} />
      <Stack.Screen name="CalculatorScreen"        component={CalculatorScreen} />
      <Stack.Screen name="CommercialSizingSheetScreen" component={CommercialSizingSheetScreen} />
      <Stack.Screen name="SwimmingPoolCalc"       component={SwimmingPoolCalc} />
      <Stack.Screen name="CommercialHotWaterCalc"  component={CommercialHotWaterCalc} />
      <Stack.Screen name="DomesticHotWaterCalc"    component={DomesticHotWaterCalc} />
      <Stack.Screen name="ThermodynamicSolarCalc" component={ThermodynamicSolarCalc} />
      <Stack.Screen name="CustomCapacityCalc"    component={CustomCapacityCalc} />
      <Stack.Screen name="InstallationDetails"   component={InstallationDetails} />
      <Stack.Screen name="WaterConditionsScreen" component={WaterConditionsScreen} />
      <Stack.Screen name="ResultScreen"          component={ResultScreen} />
      <Stack.Screen name="RecommendationDetail"  component={RecommendationDetailScreen} />
      <Stack.Screen name="ModelComparisonMatrix" component={ModelComparisonMatrix} />
      <Stack.Screen name="DownloadsScreen"       component={DownloadsScreen} />
      <Stack.Screen name="Notifications"         component={NotificationsScreen} />
    </Stack.Navigator>
  );
};

export default ProductsStack;
