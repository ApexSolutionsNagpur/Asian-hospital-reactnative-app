import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import DoctorDetailScreen from '../screens/DoctorDetailScreen';
import BookingScreen from '../screens/BookingScreen';
import BookingConfirmScreen from '../screens/BookingConfirmScreen';
import ChatScreen from '../screens/ChatScreen';
import ReportsScreen from '../screens/ReportsScreen';
import LoginScreen from '../screens/LoginScreen';
import OTPScreen from '../screens/OTPScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import { authService } from '../services/authService';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [userToken, setUserToken] = useState('dummy_token'); // Bypass login

    useEffect(() => {
        // Bypass login check for now to show HomeScreen directly
        // const checkToken = async () => {
        //     const token = await authService.getToken();
        //     setUserToken(token);
        //     setIsLoading(false);
        // };
        // checkToken();
    }, []);

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#008080" />
            </View>
        );
    }

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {userToken ? (
                <>
                    <Stack.Screen name="MainTabs" component={TabNavigator} />
                    <Stack.Screen name="DoctorDetail" component={DoctorDetailScreen} options={{ headerShown: true, title: 'Doctor Profile' }} />
                    <Stack.Screen name="Booking" component={BookingScreen} options={{ headerShown: true, title: 'Select Slot' }} />
                    <Stack.Screen name="BookingConfirm" component={BookingConfirmScreen} options={{ headerShown: true, title: 'Confirmation' }} />
                    <Stack.Screen name="Chat" component={ChatScreen} options={{ headerShown: true, title: 'Ask Asian AI' }} />
                    <Stack.Screen
                        name="Reports"
                        component={ReportsScreen}
                        options={{ headerShown: true, title: 'Medical Records' }}
                    />
                    <Stack.Screen
                        name="Notifications"
                        component={NotificationsScreen}
                        options={{ headerShown: true, title: 'Notifications' }}
                    />
                </>
            ) : (
                <>
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="OTP" component={OTPScreen} options={{ headerShown: true, title: 'Verify OTP' }} />
                    <Stack.Screen name="MainTabs" component={TabNavigator} />
                </>
            )}
        </Stack.Navigator>
    );
};

export default AppNavigator;
