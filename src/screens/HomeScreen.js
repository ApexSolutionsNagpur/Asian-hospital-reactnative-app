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

const DOCTORS = [
    { id: '1', name: 'Dr. Michael Chen', speciality: 'Neurologist', rating: '4.9', image: 'https://i.pravatar.cc/150?u=1' },
    { id: '2', name: 'Dr. Sarah Varma', speciality: 'Pediatrician', rating: '4.8', image: 'https://i.pravatar.cc/150?u=2' },
    { id: '3', name: 'Dr. Robert Fox', speciality: 'Orthopedic', rating: '5.0', image: 'https://i.pravatar.cc/150?u=3' },
];

const HomeScreen = ({ navigation }) => {
    const renderDoctor = ({ item }) => (
        <TouchableOpacity
            style={styles.doctorCard}
            onPress={() => navigation.navigate('DoctorDetail', { doctor: item })}
        >
            <View style={styles.imageContainer}>
                <Image source={{ uri: item.image }} style={styles.doctorImage} />
                <View style={styles.ratingBadge}>
                    <Ionicons name="star" size={12} color="#EAB308" />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
            </View>
            <View style={styles.doctorInfo}>
                <Text style={styles.doctorName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.doctorSpeciality}>{item.speciality}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <View style={styles.logoContainer}>
                        <Ionicons name="medical" size={24} color="#FFF" />
                    </View>
                    <View>
                        <Text style={styles.hospitalName}>Asian Hospital</Text>
                        <View style={styles.locationRow}>
                            <Ionicons name="location" size={12} color={theme.colors.text.secondary} />
                            <Text style={styles.locationText}>NEW DELHI</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.headerRight}>
                    <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Notifications')}>
                        <Ionicons name="notifications-outline" size={22} color={theme.colors.text.primary} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate('MainTabs', { screen: 'Profile' })}>
                        <Image source={{ uri: 'https://i.pravatar.cc/150?u=patient' }} style={styles.profileImage} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Hero Section */}
                <View style={styles.heroSection}>
                    <Text style={styles.heroTitle}>
                        How can we{'\n'}
                        <Text style={styles.heroTitleHighlight}>care for you</Text> today?
                    </Text>
                    <View style={styles.searchContainer}>
                        <Ionicons name="search" size={20} color={theme.colors.text.hint} style={styles.searchIcon} />
                        <TextInput
                            placeholder="Search symptoms, doctors, or Ask AI"
                            style={styles.searchInput}
                            placeholderTextColor={theme.colors.text.hint}
                        />
                    </View>
                </View>

                {/* Quick Actions (2x2 Grid) */}
                <View style={styles.gridContainer}>
                    <TouchableOpacity style={styles.gridItemContainer} onPress={() => navigation.navigate('Booking')}>
                        <View style={[styles.gridItem, { backgroundColor: '#FFFFFF' }]}>
                            <View style={[styles.gridIconBox, { backgroundColor: 'rgba(18, 62, 92, 0.05)' }]}>
                                <Ionicons name="calendar-outline" size={28} color={theme.colors.primary} />
                            </View>
                            <Text style={styles.gridItemText}>Book{'\n'}Appointment</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.gridItemContainer}>
                        <View style={[styles.gridItem, { backgroundColor: theme.colors.accent }]}>
                            <View style={[styles.gridIconBox, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
                                <Ionicons name="warning-outline" size={28} color="#FFF" />
                            </View>
                            <Text style={[styles.gridItemText, { color: '#FFF' }]}>Emergency{'\n'}Response</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.gridItemContainer} onPress={() => navigation.navigate('Reports')}>
                        <View style={[styles.gridItem, { backgroundColor: '#FFFFFF' }]}>
                            <View style={[styles.gridIconBox, { backgroundColor: 'rgba(18, 62, 92, 0.05)' }]}>
                                <Ionicons name="flask-outline" size={28} color={theme.colors.primary} />
                            </View>
                            <Text style={styles.gridItemText}>Lab{'\n'}Tests</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.gridItemContainer} onPress={() => navigation.navigate('Chat')}>
                        <View style={[styles.gridItem, { backgroundColor: theme.colors.primary }]}>
                            <View style={[styles.gridIconBox, { backgroundColor: 'rgba(255, 255, 255, 0.1)' }]}>
                                <Ionicons name="chatbubbles-outline" size={28} color="#FFF" />
                            </View>
                            <Text style={[styles.gridItemText, { color: '#FFF' }]}>Ask{'\n'}Asian AI</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Upcoming Appointment */}
                <View style={styles.upcomingCard}>
                    <View style={styles.upcomingHeader}>
                        <View style={styles.upcomingTag}>
                            <Text style={styles.upcomingTagText}>UPCOMING VISIT</Text>
                        </View>
                        <Ionicons name="ellipsis-horizontal" size={20} color="#FFF" />
                    </View>

                    <View style={styles.upcomingDoctorInfo}>
                        <View style={styles.upcomingDoctorIcon}>
                            <Ionicons name="medkit-outline" size={28} color="#FFF" />
                        </View>
                        <View>
                            <Text style={styles.upcomingDoctorName}>Dr. Ananya Sharma</Text>
                            <Text style={styles.upcomingDoctorSpeciality}>Cardiology Consultation</Text>
                        </View>
                    </View>

                    <View style={styles.upcomingDateTimeBox}>
                        <View style={styles.upcomingDateRow}>
                            <Ionicons name="calendar" size={16} color="rgba(255, 255, 255, 0.8)" />
                            <Text style={styles.upcomingDateTimeText}>24 Oct</Text>
                        </View>
                        <View style={styles.upcomingDateDivider} />
                        <View style={styles.upcomingDateRow}>
                            <Ionicons name="time" size={16} color="rgba(255, 255, 255, 0.8)" />
                            <Text style={styles.upcomingDateTimeText}>10:30 AM</Text>
                        </View>
                    </View>
                </View>

                {/* Featured Doctors */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Featured Specialists</Text>
                    <TouchableOpacity>
                        <Text style={styles.seeAllText}>View All</Text>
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

                {/* AI Health Banner */}
                <TouchableOpacity style={styles.aiBanner} onPress={() => navigation.navigate('Chat')}>
                    <View style={styles.aiBannerContent}>
                        <Text style={styles.aiBannerTitle}>Instant Health Insights</Text>
                        <Text style={styles.aiBannerDesc}>Chat with Asian AI to understand your symptoms better.</Text>
                        <View style={styles.aiBannerBtn}>
                            <Text style={styles.aiBannerBtnText}>Start Chat</Text>
                        </View>
                    </View>
                    <View style={styles.aiBannerIcon}>
                        <Ionicons name="hardware-chip-outline" size={40} color="#FFF" />
                    </View>
                </TouchableOpacity>

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background.secondary, // Light grayish background
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 50, // Add padding for status bar if not using SafeArea
        paddingBottom: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    logoContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    hospitalName: {
        fontSize: 18,
        fontWeight: '800',
        color: theme.colors.primary,
        letterSpacing: -0.5,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    locationText: {
        fontSize: 10,
        fontWeight: '600',
        color: theme.colors.text.secondary,
        letterSpacing: 0.5,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        borderWidth: 2,
        borderColor: 'rgba(18, 62, 92, 0.1)',
        overflow: 'hidden',
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    heroSection: {
        marginBottom: 24,
    },
    heroTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: theme.colors.primary,
        lineHeight: 38,
        letterSpacing: -1,
        marginBottom: 20,
    },
    heroTitleHighlight: {
        color: theme.colors.accent,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E2E8F0',
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 56,
    },
    searchIcon: {
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: theme.colors.text.primary,
        fontWeight: '500',
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    gridItemContainer: {
        width: '48%',
        aspectRatio: 1,
        marginBottom: 16,
    },
    gridItem: {
        flex: 1,
        borderRadius: 24,
        padding: 20,
        justifyContent: 'space-between',
    },
    gridIconBox: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    gridItemText: {
        fontSize: 16,
        fontWeight: '700',
        color: theme.colors.primary,
        lineHeight: 20,
    },
    upcomingCard: {
        backgroundColor: theme.colors.primary,
        borderRadius: 32,
        padding: 24,
        marginBottom: 32,
    },
    upcomingHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    upcomingTag: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    upcomingTagText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1,
    },
    upcomingDoctorInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 24,
    },
    upcomingDoctorIcon: {
        width: 56,
        height: 56,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    upcomingDoctorName: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 4,
    },
    upcomingDoctorSpeciality: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 14,
    },
    upcomingDateTimeBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.15)',
        borderRadius: 16,
        padding: 16,
        gap: 16,
    },
    upcomingDateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    upcomingDateTimeText: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: '600',
    },
    upcomingDateDivider: {
        width: 1,
        height: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: theme.colors.primary,
        letterSpacing: -0.5,
    },
    seeAllText: {
        fontSize: 14,
        fontWeight: '700',
        color: theme.colors.accent,
    },
    doctorList: {
        paddingRight: 20,
        marginBottom: 32,
    },
    doctorCard: {
        width: 160,
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 16,
        marginRight: 16,
    },
    imageContainer: {
        position: 'relative',
        marginBottom: 12,
    },
    doctorImage: {
        width: '100%',
        aspectRatio: 4/5,
        borderRadius: 16,
    },
    ratingBadge: {
        position: 'absolute',
        bottom: 8,
        left: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 6,
        paddingVertical: 4,
        borderRadius: 8,
        gap: 4,
    },
    ratingText: {
        fontSize: 10,
        fontWeight: '800',
        color: theme.colors.primary,
    },
    doctorInfo: {
        alignItems: 'flex-start',
    },
    doctorName: {
        fontSize: 15,
        fontWeight: '700',
        color: theme.colors.primary,
        marginBottom: 4,
    },
    doctorSpeciality: {
        fontSize: 12,
        color: theme.colors.text.secondary,
    },
    aiBanner: {
        backgroundColor: theme.colors.accent,
        borderRadius: 32,
        padding: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    aiBannerContent: {
        flex: 1,
        marginRight: 16,
    },
    aiBannerTitle: {
        color: '#FFF',
        fontSize: 22,
        fontWeight: '800',
        marginBottom: 8,
        lineHeight: 26,
    },
    aiBannerDesc: {
        color: 'rgba(255, 255, 255, 0.9)',
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 16,
        lineHeight: 20,
    },
    aiBannerBtn: {
        backgroundColor: '#FFF',
        alignSelf: 'flex-start',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
    },
    aiBannerBtnText: {
        color: theme.colors.accent,
        fontSize: 14,
        fontWeight: '700',
    },
    aiBannerIcon: {
        width: 72,
        height: 72,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default HomeScreen;
