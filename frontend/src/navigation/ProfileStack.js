import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ProfileScreen          from '../screens/ProfileScreen';
import LoginScreen            from '../screens/LoginScreen';
import RegisterScreen         from '../screens/RegisterScreen';
import MyOrdersScreen         from '../screens/MyOrdersScreen';
import OrderDetailScreen      from '../screens/OrderDetailScreen';
import MyCalculationsScreen   from '../screens/MyCalculationsScreen';
import CalculationDetailScreen from '../screens/CalculationDetailScreen';
import NotificationsScreen    from '../screens/NotificationsScreen';
import HelpSupportScreen      from '../screens/HelpSupportScreen';
import AboutVindSolScreen     from '../screens/AboutVindSolScreen';
import SettingsScreen         from '../screens/SettingsScreen';
import EditProfileScreen      from '../screens/EditProfileScreen';
import DownloadsScreen         from '../screens/DownloadsScreen';
import ServicesScreen         from '../screens/ServicesScreen';
import ServiceBookingScreen   from '../screens/ServiceBookingScreen';
import FAQScreen               from '../screens/FAQScreen';

const Stack = createNativeStackNavigator();

const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <Stack.Screen name="ProfileScreen"          component={ProfileScreen} />
    <Stack.Screen name="Login"                  component={LoginScreen} />
    <Stack.Screen name="Register"               component={RegisterScreen} />
    <Stack.Screen name="EditProfile"            component={EditProfileScreen} />
    <Stack.Screen name="MyOrders"               component={MyOrdersScreen} />
    <Stack.Screen name="OrderDetail"            component={OrderDetailScreen} />
    <Stack.Screen name="MyCalculations"         component={MyCalculationsScreen} />
    <Stack.Screen name="CalculationDetail"      component={CalculationDetailScreen} />
    <Stack.Screen name="Notifications"          component={NotificationsScreen} />
    <Stack.Screen name="HelpSupport"            component={HelpSupportScreen} />
    <Stack.Screen name="AboutVindSol"           component={AboutVindSolScreen} />
    <Stack.Screen name="Settings"               component={SettingsScreen} />
    <Stack.Screen name="DownloadsScreen"       component={DownloadsScreen} />
    <Stack.Screen name="ServicesScreen"         component={ServicesScreen} />
    <Stack.Screen name="ServiceBookingScreen"   component={ServiceBookingScreen} />
    <Stack.Screen name="FAQScreen"             component={FAQScreen} />
  </Stack.Navigator>
);

export default ProfileStack;
