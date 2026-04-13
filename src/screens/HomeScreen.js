import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

const HomeScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={theme.typography.heading.h1}>Home</Text>
            <Text style={theme.typography.body.medium}>Welcome to Asian Multispeciality Hospital</Text>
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

export default HomeScreen;
