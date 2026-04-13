import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

const DoctorDetailScreen = ({ route, navigation }) => {
    const { doctor } = route.params;

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Image source={{ uri: doctor.image }} style={styles.image} />
                    <Text style={theme.typography.heading.h2}>{doctor.name}</Text>
                    <Text style={theme.typography.body.large}>{doctor.speciality}</Text>
                    <View style={styles.ratingRow}>
                        <Ionicons name="star" size={18} color="#FFAB00" />
                        <Text style={styles.ratingText}>{doctor.rating} (120+ reviews)</Text>
                    </View>
                </View>

                <View style={styles.statsRow}>
                    <View style={styles.statBox}>
                        <Text style={styles.statVal}>120+</Text>
                        <Text style={styles.statLab}>Patients</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={styles.statVal}>{doctor.experience}</Text>
                        <Text style={styles.statLab}>Exp.</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={styles.statVal}>4.8</Text>
                        <Text style={styles.statLab}>Rating</Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={theme.typography.heading.h3}>About Doctor</Text>
                    <Text style={styles.aboutText}>
                        {doctor.name} is a renowned {doctor.speciality} at Asian Multispeciality Hospital.
                        With over {doctor.experience} of experience, they specialize in advanced medical procedures
                        and patient-centric care. They completed their medical education from top-tier universities
                        and have been serving the community with dedication.
                    </Text>
                </View>

                <View style={styles.section}>
                    <Text style={theme.typography.heading.h3}>Working Hours</Text>
                    <Text style={styles.aboutText}>Mon - Sat: 09:00 AM - 05:00 PM</Text>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.bookBtn}
                    onPress={() => navigation.navigate('Booking', { doctor })}
                >
                    <Text style={styles.bookBtnText}>Book Appointment</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background.primary,
    },
    scrollContent: {
        padding: 24,
    },
    header: {
        alignItems: 'center',
        marginBottom: 24,
    },
    image: {
        width: 150,
        height: 150,
        borderRadius: 75,
        marginBottom: 16,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    ratingText: {
        marginLeft: 6,
        ...theme.typography.body.medium,
        color: theme.colors.text.hint,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    statBox: {
        backgroundColor: theme.colors.background.secondary,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        width: '30%',
    },
    statVal: {
        ...theme.typography.heading.h4,
        color: theme.colors.primary,
    },
    statLab: {
        ...theme.typography.body.small,
        color: theme.colors.text.hint,
    },
    section: {
        marginBottom: 24,
    },
    aboutText: {
        ...theme.typography.body.medium,
        color: theme.colors.text.secondary,
        lineHeight: 22,
        marginTop: 8,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    bookBtn: {
        backgroundColor: theme.colors.primary,
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
    },
    bookBtnText: {
        color: '#FFF',
        ...theme.typography.heading.h4,
    },
});

export default DoctorDetailScreen;
