import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    FlatList,
} from 'react-native';
import { theme } from '../theme';

const DATES = [
    { id: '1', day: 'Mon', date: '14 Abr' },
    { id: '2', day: 'Tue', date: '15 Abr' },
    { id: '3', day: 'Wed', date: '16 Abr' },
    { id: '4', day: 'Thu', date: '17 Abr' },
    { id: '5', day: 'Fri', date: '18 Abr' },
    { id: '6', day: 'Sat', date: '19 Abr' },
    { id: '7', day: 'Sun', date: '20 Abr' },
];

const TIME_SLOTS = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
];

const BookingScreen = ({ route, navigation }) => {
    const { doctor } = route.params;
    const [selectedDate, setSelectedDate] = useState('1');
    const [selectedSlot, setSelectedSlot] = useState('');

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll}>
                <Text style={styles.sectionTitle}>Select Date</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateList}>
                    {DATES.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[
                                styles.dateCard,
                                selectedDate === item.id && styles.selectedDateCard
                            ]}
                            onPress={() => setSelectedDate(item.id)}
                        >
                            <Text style={[styles.dayText, selectedDate === item.id && styles.selectedText]}>{item.day}</Text>
                            <Text style={[styles.dateText, selectedDate === item.id && styles.selectedText]}>{item.date}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <Text style={styles.sectionTitle}>Available Slots</Text>
                <View style={styles.slotGrid}>
                    {TIME_SLOTS.map((slot) => (
                        <TouchableOpacity
                            key={slot}
                            style={[
                                styles.slotBtn,
                                selectedSlot === slot && styles.selectedSlotBtn
                            ]}
                            onPress={() => setSelectedSlot(slot)}
                        >
                            <Text style={[styles.slotText, selectedSlot === slot && styles.selectedText]}>{slot}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.nextBtn, !selectedSlot && styles.disabledBtn]}
                    disabled={!selectedSlot}
                    onPress={() => navigation.navigate('BookingConfirm', {
                        doctor,
                        date: DATES.find(d => d.id === selectedDate),
                        slot: selectedSlot
                    })}
                >
                    <Text style={styles.nextBtnText}>Confirm Slot</Text>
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
    scroll: {
        padding: 20,
    },
    sectionTitle: {
        ...theme.typography.heading.h3,
        marginBottom: 16,
        color: theme.colors.text.primary,
    },
    dateList: {
        marginBottom: 30,
    },
    dateCard: {
        width: 70,
        height: 90,
        borderRadius: 12,
        backgroundColor: theme.colors.background.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    selectedDateCard: {
        backgroundColor: theme.colors.primary,
    },
    dayText: {
        ...theme.typography.body.small,
        color: theme.colors.text.hint,
        marginBottom: 4,
    },
    dateText: {
        ...theme.typography.heading.h4,
        color: theme.colors.text.primary,
    },
    selectedText: {
        color: '#FFF',
    },
    slotGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    slotBtn: {
        width: '31%',
        paddingVertical: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: theme.colors.border,
        alignItems: 'center',
        marginBottom: 12,
    },
    selectedSlotBtn: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    slotText: {
        ...theme.typography.body.small,
        color: theme.colors.text.primary,
        fontWeight: '500',
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    nextBtn: {
        backgroundColor: theme.colors.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    disabledBtn: {
        backgroundColor: theme.colors.text.hint,
    },
    nextBtnText: {
        color: '#FFF',
        ...theme.typography.heading.h4,
    },
});

export default BookingScreen;
