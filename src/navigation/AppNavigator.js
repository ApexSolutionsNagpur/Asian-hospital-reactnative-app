import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import DoctorDetailScreen from '../screens/DoctorDetailScreen';
import BookingScreen from '../screens/BookingScreen';
import BookingConfirmScreen from '../screens/BookingConfirmScreen';
import ChatScreen from '../screens/ChatScreen';
import ReportsScreen from '../screens/ReportsScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="MainTabs" component={TabNavigator} />
            <Stack.Screen
                name="DoctorDetail"
                component={DoctorDetailScreen}
                options={{ headerShown: true, title: 'Doctor Profile' }}
            />
            <Stack.Screen
                name="Booking"
                component={BookingScreen}
                options={{ headerShown: true, title: 'Select Slot' }}
            />
            <Stack.Screen
                name="BookingConfirm"
                component={BookingConfirmScreen}
                options={{ headerShown: true, title: 'Confirmation' }}
            />
            <Stack.Screen
                name="Chat"
                component={ChatScreen}
                options={{ headerShown: true, title: 'Ask Asian AI' }}
            />
            <Stack.Screen
                name="Reports"
                component={ReportsScreen}
                options={{ headerShown: true, title: 'Medical Records' }}
            />
        </Stack.Navigator>
    );
};

export default AppNavigator;
