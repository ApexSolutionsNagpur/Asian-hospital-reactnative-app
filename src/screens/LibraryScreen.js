import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

const LibraryScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={theme.typography.heading.h1}>Health Library</Text>
            <Text style={theme.typography.body.medium}>Read medical articles and tips</Text>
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

export default LibraryScreen;
