import React, { useEffect, useState } from 'react';
import { Text, Platform, View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppProvider } from './context/AppContext';
import { ComplaintProvider } from './context/ComplaintContext';
import { ToastProvider } from './context/ToastContext';

import OnboardingScreen from './screens/OnboardingScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HelpScreen from './screens/HelpScreen';
import OTPScreen from './screens/OTPScreen';
import HomeScreen from './screens/HomeScreen';
import ReportScreen from './screens/ReportScreen';
import HeatmapScreen from './screens/HeatmapScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import ProfileScreen from './screens/ProfileScreen';
import TrackingScreen from './screens/TrackingScreen';
import MyComplaintsScreen from './screens/MyComplaintsScreen';
import NewComplaintScreen from './screens/NewComplaintScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Report') {
                        iconName = focused ? 'alert-circle' : 'alert-circle-outline';
                    } else if (route.name === 'Heatmap') {
                        iconName = focused ? 'map' : 'map-outline';
                    } else if (route.name === 'Alerts') {
                        iconName = focused ? 'notifications' : 'notifications-outline';
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
                    }

                    return (
                        <View style={{ alignItems: 'center', justifyContent: 'center', top: 4 }}>
                            {focused && <View style={{ position: 'absolute', top: -12, width: 24, height: 3, backgroundColor: '#003366', borderRadius: 2 }} />}
                            <Ionicons name={iconName} size={26} color={color} />
                        </View>
                    );
                },
                tabBarActiveTintColor: '#003366',
                tabBarInactiveTintColor: '#94A3B8',
                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    borderTopWidth: 1,
                    borderColor: '#E2E8F0',
                    height: Platform.OS === 'android' ? 64 : 84,
                    paddingBottom: Platform.OS === 'android' ? 10 : 24,
                    paddingTop: 8,
                    elevation: 16,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: -4 },
                    shadowOpacity: 0.05,
                    shadowRadius: 8,
                },
                tabBarLabelStyle: {
                    fontSize: 10,
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    marginTop: 4,
                    letterSpacing: 0.5,
                }
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Report" component={ReportScreen} />
            <Tab.Screen name="Heatmap" component={HeatmapScreen} />
            <Tab.Screen name="Alerts" component={NotificationsScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}

export default function App() {
    return (
        <AppProvider>
            <ComplaintProvider>
                <ToastProvider>
                    <SafeAreaProvider>
                        <NavigationContainer>
                            <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Onboarding">
                                <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                                <Stack.Screen name="Login" component={LoginScreen} />
                                <Stack.Screen name="Register" component={RegisterScreen} />
                                <Stack.Screen name="Help" component={HelpScreen} />
                                <Stack.Screen name="OTP" component={OTPScreen} />
                                <Stack.Screen name="Dashboard" component={MainTabNavigator} />
                                <Stack.Screen name="Tracking" component={TrackingScreen} />
                                <Stack.Screen name="My Complaints" component={MyComplaintsScreen} />
                                <Stack.Screen name="New Complaint" component={NewComplaintScreen} />
                            </Stack.Navigator>
                        </NavigationContainer>
                    </SafeAreaProvider>
                </ToastProvider>
            </ComplaintProvider>
        </AppProvider>
    );
}
