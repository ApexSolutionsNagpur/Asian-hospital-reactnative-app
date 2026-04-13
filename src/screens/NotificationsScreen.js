import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

const NOTIFICATIONS = [
    {
        id: '1',
        title: 'Appointment Reminder',
        body: 'Your appointment with Dr. Sarah Johnson is in 2 hours.',
        time: '2h ago',
        type: 'appointment',
        icon: 'calendar-outline',
        color: '#E3F2FD',
        iconColor: '#2196F3'
    },
    {
        id: '2',
        title: 'Report Ready',
        body: 'Your Kidney Function Test report is now available for download.',
        time: '5h ago',
        type: 'report',
        icon: 'document-text-outline',
        color: '#E8F5E9',
        iconColor: '#4CAF50'
    },
    {
        id: '3',
        title: 'Health Tip',
        body: 'Stay hydrated! Drinking 8 glasses of water daily helps kidney health.',
        time: '1d ago',
        type: 'offer',
        icon: 'notifications-outline',
        color: '#FFF3E0',
        iconColor: '#FF9800'
    },
    {
        id: '4',
        title: 'Special Offer',
        body: 'Get 20% off on your next Full Body Checkup.',
        time: '2d ago',
        type: 'offer',
        icon: 'gift-outline',
        color: '#F3E5F5',
        iconColor: '#9C27B0'
    },
];

const NotificationsScreen = ({ navigation }) => {
    const handlePress = (type) => {
        if (type === 'appointment') navigation.navigate('MainTabs', { screen: 'Appointments' });
        if (type === 'report') navigation.navigate('Reports');
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.notificationCard}
            onPress={() => handlePress(item.type)}
        >
            <View style={[styles.iconBox, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon} size={24} color={item.iconColor} />
            </View>
            <View style={styles.content}>
                <View style={styles.headerRow}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.time}>{item.time}</Text>
                </View>
                <Text style={styles.body}>{item.body}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={NOTIFICATIONS}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="notifications-off-outline" size={60} color={theme.colors.text.hint} />
                        <Text style={styles.emptyText}>No notifications yet</Text>
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    list: {
        padding: 16,
    },
    notificationCard: {
        flexDirection: 'row',
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    content: {
        flex: 1,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    title: {
        ...theme.typography.heading.h4,
        color: theme.colors.text.primary,
    },
    time: {
        ...theme.typography.body.small,
        color: theme.colors.text.hint,
    },
    body: {
        ...theme.typography.body.medium,
        color: theme.colors.text.secondary,
        lineHeight: 20,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        ...theme.typography.body.large,
        color: theme.colors.text.hint,
        marginTop: 16,
    },
});

export default NotificationsScreen;
