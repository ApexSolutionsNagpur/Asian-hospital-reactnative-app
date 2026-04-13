import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import DoctorDetailScreen from '../screens/DoctorDetailScreen';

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
        </Stack.Navigator>
    );
};

export default AppNavigator;
