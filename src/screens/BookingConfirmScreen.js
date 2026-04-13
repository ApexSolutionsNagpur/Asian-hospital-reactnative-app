import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

const BookingConfirmScreen = ({ route, navigation }) => {
    const { doctor, date, slot } = route.params;
    const [isSuccess, setIsSuccess] = useState(false);

    if (isSuccess) {
        return (
            <View style={styles.successContainer}>
                <Ionicons name="checkmark-circle" size={100} color={theme.colors.status.success} />
                <Text style={[theme.typography.heading.h1, { marginTop: 24 }]}>Booked!</Text>
                <Text style={[theme.typography.body.medium, styles.msg]}>
                    Your appointment with {doctor.name} is confirmed for {date.date} at {slot}.
                </Text>
                <TouchableOpacity
                    style={styles.homeBtn}
                    onPress={() => navigation.popToTop()}
                >
                    <Text style={styles.homeBtnText}>Back to Home</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>Booking Summary</Text>

                <View style={styles.doctorInfo}>
                    <Image source={{ uri: doctor.image }} style={styles.doctorImg} />
                    <View>
                        <Text style={theme.typography.heading.h3}>{doctor.name}</Text>
                        <Text style={theme.typography.body.medium}>{doctor.speciality}</Text>
                    </View>
                </View>

                <View style={styles.summaryRow}>
                    <Ionicons name="calendar-outline" size={20} color={theme.colors.primary} />
                    <Text style={styles.summaryText}>{date.day}, {date.date}</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Ionicons name="time-outline" size={20} color={theme.colors.primary} />
                    <Text style={styles.summaryText}>{slot}</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Ionicons name="location-outline" size={20} color={theme.colors.primary} />
                    <Text style={styles.summaryText}>Main OPD, Asian Hospital</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.priceRow}>
                    <Text style={theme.typography.body.large}>Consultation Fee</Text>
                    <Text style={theme.typography.heading.h3}>₹ 500</Text>
                </View>
            </View>

            <View style={styles.footer}>
                <Text style={styles.paymentMsg}>Simulated Payment Gateware</Text>
                <TouchableOpacity
                    style={styles.payBtn}
                    onPress={() => setIsSuccess(true)}
                >
                    <Text style={styles.payBtnText}>Pay & Confirm</Text>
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
    content: {
        padding: 24,
        flex: 1,
    },
    sectionTitle: {
        ...theme.typography.heading.h2,
        marginBottom: 24,
    },
    doctorInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
    },
    doctorImg: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginRight: 16,
    },
    summaryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    summaryText: {
        marginLeft: 12,
        ...theme.typography.body.large,
        color: theme.colors.text.secondary,
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.border,
        marginVertical: 24,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    footer: {
        padding: 24,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    paymentMsg: {
        ...theme.typography.body.small,
        textAlign: 'center',
        color: theme.colors.text.hint,
        marginBottom: 12,
    },
    payBtn: {
        backgroundColor: theme.colors.status.success,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    payBtnText: {
        color: '#FFF',
        ...theme.typography.heading.h4,
    },
    successContainer: {
        flex: 1,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    msg: {
        textAlign: 'center',
        marginTop: 12,
        marginBottom: 40,
    },
    homeBtn: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 12,
    },
    homeBtnText: {
        color: '#FFF',
        fontWeight: '600',
    },
});

export default BookingConfirmScreen;
