import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import { authService } from '../services/authService';

const FAMILY_MEMBERS = [
    { id: '1', name: 'Wife', relation: 'Spouse', image: 'https://i.pravatar.cc/100?u=wife' },
    { id: '2', name: 'Son', relation: 'Child', image: 'https://i.pravatar.cc/100?u=son' },
    { id: '3', name: 'Dad', relation: 'Parent', image: 'https://i.pravatar.cc/100?u=dad' },
];

const SAVED_DOCTORS = [
    { id: '1', name: 'Dr. Sarah Johnson', speciality: 'Cardiology', image: 'https://i.pravatar.cc/100?u=1' },
    { id: '2', name: 'Dr. Michael Chen', speciality: 'Neurology', image: 'https://i.pravatar.cc/100?u=2' },
];

const ProfileScreen = ({ navigation }) => {
    const handleLogout = async () => {
        await authService.logout();
        navigation.replace('Login');
    };

    const renderSettingItem = (icon, title, color = theme.colors.text.primary, onPress) => (
        <TouchableOpacity style={styles.settingItem} onPress={onPress}>
            <View style={styles.settingLeft}>
                <View style={styles.iconBox}>
                    <Ionicons name={icon} size={22} color={theme.colors.primary} />
                </View>
                <Text style={[styles.settingText, { color }]}>{title}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.text.hint} />
        </TouchableOpacity>
    );

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.profileInfo}>
                    <Image source={{ uri: 'https://i.pravatar.cc/150?u=patient' }} style={styles.avatar} />
                    <View style={styles.nameSection}>
                        <Text style={theme.typography.heading.h2}>John Doe</Text>
                        <Text style={theme.typography.body.medium}>john.doe@example.com</Text>
                    </View>
                    <TouchableOpacity style={styles.editBtn}>
                        <Ionicons name="create-outline" size={20} color={theme.colors.primary} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Family Section */}
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={theme.typography.heading.h3}>Family Members</Text>
                    <TouchableOpacity>
                        <Text style={styles.addText}>+ Add</Text>
                    </TouchableOpacity>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.membersList}>
                    {FAMILY_MEMBERS.map((member) => (
                        <View key={member.id} style={styles.memberCard}>
                            <Image source={{ uri: member.image }} style={styles.memberImg} />
                            <Text style={styles.memberName}>{member.name}</Text>
                            <Text style={styles.memberRel}>{member.relation}</Text>
                        </View>
                    ))}
                </ScrollView>
            </View>

            {/* Saved Doctors */}
            <View style={styles.section}>
                <Text style={[theme.typography.heading.h3, { marginBottom: 16 }]}>Saved Doctors</Text>
                {SAVED_DOCTORS.map((doctor) => (
                    <TouchableOpacity key={doctor.id} style={styles.doctorMiniCard}>
                        <Image source={{ uri: doctor.image }} style={styles.drThumb} />
                        <View style={{ flex: 1, marginLeft: 12 }}>
                            <Text style={theme.typography.heading.h4}>{doctor.name}</Text>
                            <Text style={theme.typography.body.small}>{doctor.speciality}</Text>
                        </View>
                        <Ionicons name="heart" size={24} color="#FF5252" />
                    </TouchableOpacity>
                ))}
            </View>

            {/* Settings */}
            <View style={styles.section}>
                <Text style={[theme.typography.heading.h3, { marginBottom: 16 }]}>Settings</Text>
                {renderSettingItem('notifications-outline', 'Notifications')}
                {renderSettingItem('shield-checkmark-outline', 'Privacy & Security')}
                {renderSettingItem('help-circle-outline', 'Help & Support')}
                {renderSettingItem('log-out-outline', 'Logout', '#FF5252', handleLogout)}
            </View>

            <View style={{ height: 40 }} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background.primary,
    },
    header: {
        padding: 24,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    profileInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    nameSection: {
        flex: 1,
        marginLeft: 16,
    },
    editBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: theme.colors.background.secondary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    section: {
        padding: 24,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    addText: {
        color: theme.colors.primary,
        fontWeight: '600',
        ...theme.typography.body.medium,
    },
    membersList: {
        flexDirection: 'row',
    },
    memberCard: {
        alignItems: 'center',
        marginRight: 24,
    },
    memberImg: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginBottom: 8,
    },
    memberName: {
        ...theme.typography.body.medium,
        fontWeight: '600',
    },
    memberRel: {
        ...theme.typography.body.small,
        color: theme.colors.text.hint,
    },
    doctorMiniCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.background.secondary,
        padding: 12,
        borderRadius: 12,
        marginBottom: 12,
    },
    drThumb: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    settingItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: theme.colors.background.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    settingText: {
        ...theme.typography.body.large,
        fontWeight: '500',
    },
});

export default ProfileScreen;
