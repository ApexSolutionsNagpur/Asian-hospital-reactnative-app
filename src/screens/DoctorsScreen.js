import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

const DoctorsScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={theme.typography.heading.h1}>Doctors</Text>
            <Text style={theme.typography.body.medium}>Find the best specialists</Text>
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

export default DoctorsScreen;
