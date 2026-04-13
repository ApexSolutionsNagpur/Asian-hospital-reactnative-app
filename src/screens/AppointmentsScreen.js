import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

const AppointmentsScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={theme.typography.heading.h1}>Appointments</Text>
            <Text style={theme.typography.body.medium}>Manage your hospital visits</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.colors.background.primary,
    },
});

export default AppointmentsScreen;
