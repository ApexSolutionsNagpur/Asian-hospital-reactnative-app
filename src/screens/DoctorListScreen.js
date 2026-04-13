import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    Image,
    Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

const DOCTORS = [
    { id: '1', name: 'Dr. Sarah Johnson', speciality: 'Cardiologist', rating: '4.8', experience: '12 years', image: 'https://i.pravatar.cc/150?u=1' },
    { id: '2', name: 'Dr. Michael Chen', speciality: 'Neurologist', rating: '4.9', experience: '15 years', image: 'https://i.pravatar.cc/150?u=2' },
    { id: '3', name: 'Dr. Emma Wilson', speciality: 'Pediatrician', rating: '4.7', experience: '10 years', image: 'https://i.pravatar.cc/150?u=3' },
    { id: '4', name: 'Dr. Prem Kumar', speciality: 'Urologist', rating: '4.6', experience: '8 years', image: 'https://i.pravatar.cc/150?u=4' },
    { id: '5', name: 'Dr. Anjali Gupta', speciality: 'Dermatologist', rating: '4.5', experience: '7 years', image: 'https://i.pravatar.cc/150?u=5' },
];

const DoctorListScreen = ({ navigation }) => {
    const [showFilter, setShowFilter] = useState(false);

    const renderDoctor = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('DoctorDetail', { doctor: item })}
        >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
                <Text style={theme.typography.heading.h4}>{item.name}</Text>
                <Text style={theme.typography.body.small}>{item.speciality}</Text>
                <Text style={styles.experience}>{item.experience} experience</Text>
                <View style={styles.ratingRow}>
                    <Ionicons name="star" size={14} color="#FFAB00" />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
            </View>
            <TouchableOpacity style={styles.bookBtn}>
                <Text style={styles.bookBtnText}>Book</Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.searchBar}>
                    <Ionicons name="search" size={20} color={theme.colors.text.hint} />
                    <TextInput
                        placeholder="Search doctors..."
                        style={styles.searchInput}
                    />
                </View>
                <TouchableOpacity
                    style={styles.filterBtn}
                    onPress={() => setShowFilter(true)}
                >
                    <Ionicons name="options-outline" size={24} color={theme.colors.primary} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={DOCTORS}
                renderItem={renderDoctor}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
            />

            <Modal
                visible={showFilter}
                transparent
                animationType="slide"
                onRequestClose={() => setShowFilter(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.bottomSheet}>
                        <View style={styles.sheetHeader}>
                            <Text style={theme.typography.heading.h3}>Filter Doctors</Text>
                            <TouchableOpacity onPress={() => setShowFilter(false)}>
                                <Ionicons name="close" size={24} color={theme.colors.text.primary} />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.filterTitle}>Speciality</Text>
                        <View style={styles.filterOptions}>
                            {['All', 'Cardiology', 'Neurology', 'Pediatrics'].map((opt) => (
                                <TouchableOpacity key={opt} style={styles.optBtn}>
                                    <Text style={styles.optText}>{opt}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <TouchableOpacity style={styles.applyBtn} onPress={() => setShowFilter(false)}>
                            <Text style={styles.applyBtnText}>Apply Filters</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background.primary,
    },
    header: {
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.background.secondary,
        borderRadius: 8,
        paddingHorizontal: 12,
        height: 45,
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        ...theme.typography.body.medium,
    },
    filterBtn: {
        width: 45,
        height: 45,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: theme.colors.border,
        justifyContent: 'center',
        alignItems: 'center',
    },
    list: {
        padding: 16,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: theme.colors.background.primary,
        borderRadius: 12,
        padding: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
        alignItems: 'center',
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    info: {
        flex: 1,
        marginLeft: 16,
    },
    experience: {
        ...theme.typography.body.small,
        color: theme.colors.text.hint,
        marginTop: 2,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    ratingText: {
        marginLeft: 4,
        ...theme.typography.body.small,
        fontWeight: '600',
    },
    bookBtn: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    bookBtnText: {
        color: '#FFF',
        fontWeight: '600',
        fontSize: 14,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    bottomSheet: {
        backgroundColor: '#FFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
    },
    sheetHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    filterTitle: {
        ...theme.typography.heading.h4,
        marginBottom: 12,
    },
    filterOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 24,
    },
    optBtn: {
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 8,
        marginRight: 8,
        marginBottom: 8,
    },
    optText: {
        ...theme.typography.body.small,
        color: theme.colors.text.primary,
    },
    applyBtn: {
        backgroundColor: theme.colors.primary,
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
    },
    applyBtnText: {
        color: '#FFF',
        ...theme.typography.heading.h4,
    },
});

export default DoctorListScreen;
