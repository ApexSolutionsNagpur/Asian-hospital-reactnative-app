import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Image,
    FlatList,
    Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

const { width } = Dimensions.get('window');

const QUICK_ACTIONS = [
    { id: '1', title: 'Book Appointment', icon: 'calendar', color: '#E3F2FD' },
    { id: '2', title: 'Emergency Call', icon: 'call', color: '#FFEBEE' },
    { id: '3', title: 'Lab Tests', icon: 'flask', color: '#F3E5F5' },
    { id: '4', title: 'Medical Records', icon: 'document-text', color: '#E8F5E9' },
    { id: '5', title: 'Health Records', icon: 'medkit', color: '#FFF3E0' },
    { id: '6', title: 'Health Library', icon: 'book', color: '#E0F2F1' },
    { id: '7', title: 'Notifications', icon: 'notifications', color: '#FFFDE7' },
    { id: '8', title: 'Profile', icon: 'person', color: '#FCE4EC' },
    { id: '9', title: 'Ask Asian AI', icon: 'chatbubbles', color: '#EFEBE9' },
];

const DOCTORS = [
    { id: '1', name: 'Dr. Sarah Johnson', speciality: 'Cardiologist', rating: '4.8', experience: '12 years', image: 'https://i.pravatar.cc/150?u=1' },
    { id: '2', name: 'Dr. Michael Chen', speciality: 'Neurologist', rating: '4.9', experience: '15 years', image: 'https://i.pravatar.cc/150?u=2' },
    { id: '3', name: 'Dr. Emma Wilson', speciality: 'Pediatrician', rating: '4.7', experience: '10 years', image: 'https://i.pravatar.cc/150?u=3' },
];

const HomeScreen = ({ navigation }) => {
    const renderQuickAction = ({ item }) => (
        <TouchableOpacity
            style={styles.actionItem}
            onPress={() => {
                if (item.title === 'Ask Asian AI') navigation.navigate('Chat');
                if (item.title === 'Medical Records') navigation.navigate('Reports');
                if (item.title === 'Notifications') navigation.navigate('Notifications');
            }}
        >
            <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon} size={24} color={theme.colors.primary} />
            </View>
            <Text style={styles.actionText}>{item.title}</Text>
        </TouchableOpacity>
    );

    const renderDoctor = ({ item }) => (
        <TouchableOpacity
            style={styles.doctorCard}
            onPress={() => navigation.navigate('DoctorDetail', { doctor: item })}
        >
            <Image source={{ uri: item.image }} style={styles.doctorImage} />
            <View style={styles.doctorInfo}>
                <Text style={theme.typography.heading.h4}>{item.name}</Text>
                <Text style={theme.typography.body.small}>{item.speciality}</Text>
                <View style={styles.ratingRow}>
                    <Ionicons name="star" size={14} color="#FFAB00" />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Header & Search */}
            <View style={styles.header}>
                <View>
                    <Text style={theme.typography.body.medium}>Hello, Patient</Text>
                    <Text style={theme.typography.heading.h2}>How are you today?</Text>
                </View>
                <TouchableOpacity style={styles.notificationBtn}>
                    <Ionicons name="notifications-outline" size={24} color={theme.colors.text.primary} />
                </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color={theme.colors.text.hint} style={styles.searchIcon} />
                <TextInput
                    placeholder="Search doctors, symptoms..."
                    style={styles.searchInput}
                    placeholderTextColor={theme.colors.text.hint}
                />
            </View>

            {/* Upcoming Appointment */}
            <View style={styles.sectionHeader}>
                <Text style={theme.typography.heading.h3}>Upcoming Appointment</Text>
                <TouchableOpacity>
                    <Text style={styles.seeAll}>See All</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.appointmentCard}>
                <View style={styles.appointmentHeader}>
                    <View style={styles.doctorThumbContainer}>
                        <Image source={{ uri: 'https://i.pravatar.cc/100?u=doctor' }} style={styles.doctorThumb} />
                        <View>
                            <Text style={[theme.typography.heading.h4, { color: '#FFF' }]}>Dr. Prem Kumar</Text>
                            <Text style={[theme.typography.body.small, { color: '#E0E0E0' }]}>Urologist</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.callBtn}>
                        <Ionicons name="videocam" size={20} color="#FFF" />
                    </TouchableOpacity>
                </View>
                <View style={styles.divider} />
                <View style={styles.appointmentFooter}>
                    <View style={styles.footerItem}>
                        <Ionicons name="calendar-outline" size={16} color="#FFF" />
                        <Text style={styles.footerText}>14 April, 2026</Text>
                    </View>
                    <View style={styles.footerItem}>
                        <Ionicons name="time-outline" size={16} color="#FFF" />
                        <Text style={styles.footerText}>10:30 AM</Text>
                    </View>
                </View>
            </View>

            {/* Quick Actions */}
            <View style={styles.sectionHeader}>
                <Text style={theme.typography.heading.h3}>Quick Actions</Text>
            </View>
            <FlatList
                data={QUICK_ACTIONS}
                renderItem={renderQuickAction}
                keyExtractor={(item) => item.id}
                numColumns={3}
                scrollEnabled={false}
                columnWrapperStyle={styles.actionRow}
                style={styles.actionList}
            />

            {/* Featured Doctors */}
            <View style={styles.sectionHeader}>
                <Text style={theme.typography.heading.h3}>Featured Doctors</Text>
                <TouchableOpacity>
                    <Text style={styles.seeAll}>See All</Text>
                </TouchableOpacity>
            </View>
            <FlatList
                data={DOCTORS}
                renderItem={renderDoctor}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.doctorList}
            />

            <View style={{ height: 30 }} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background.primary,
        paddingHorizontal: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 20,
    },
    notificationBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: theme.colors.border,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.background.secondary,
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 50,
        marginBottom: 24,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        ...theme.typography.body.medium,
        color: theme.colors.text.primary,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    seeAll: {
        ...theme.typography.body.small,
        color: theme.colors.primary,
        fontWeight: '600',
    },
    appointmentCard: {
        backgroundColor: theme.colors.primary,
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
    },
    appointmentHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    doctorThumbContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    doctorThumb: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: 12,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    callBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginVertical: 16,
    },
    appointmentFooter: {
        flexDirection: 'row',
    },
    footerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 24,
    },
    footerText: {
        color: '#FFF',
        marginLeft: 6,
        ...theme.typography.body.small,
    },
    actionList: {
        marginBottom: 24,
    },
    actionRow: {
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    actionItem: {
        width: (width - 64) / 3,
        alignItems: 'center',
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    actionText: {
        ...theme.typography.body.small,
        textAlign: 'center',
        color: theme.colors.text.primary,
        fontWeight: '500',
    },
    doctorList: {
        paddingRight: 16,
    },
    doctorCard: {
        width: 160,
        backgroundColor: theme.colors.background.primary,
        borderRadius: 12,
        padding: 12,
        marginRight: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    doctorImage: {
        width: '100%',
        height: 120,
        borderRadius: 8,
        marginBottom: 8,
    },
    doctorInfo: {
        alignItems: 'flex-start',
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    ratingText: {
        marginLeft: 4,
        ...theme.typography.body.small,
        color: theme.colors.text.hint,
    },
});

export default HomeScreen;
