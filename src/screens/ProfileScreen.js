import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

const ProfileScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={theme.typography.heading.h1}>Profile</Text>
            <Text style={theme.typography.body.medium}>Your personalized dashboard</Text>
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

export default ProfileScreen;
