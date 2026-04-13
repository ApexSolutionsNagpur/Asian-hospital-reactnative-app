import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    FlatList,
    Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

const MEDICAL_RECORDS = [
    { id: '1', title: 'Complete Blood Count', type: 'Lab Report', date: '10 Apr 2026', doctor: 'Dr. Sarah Johnson', status: 'Final' },
    { id: '2', title: 'Kidney Function Test', type: 'Lab Report', date: '05 Mar 2026', doctor: 'Dr. Michael Chen', status: 'Final' },
    { id: '3', title: 'General Checkup', type: 'Prescription', date: '20 Feb 2026', doctor: 'Dr. Emma Wilson', status: 'Completed' },
    { id: '4', title: 'Chest X-Ray', type: 'Imaging', date: '15 Jan 2026', doctor: 'Dr. Prem Kumar', status: 'Final' },
];

const ReportsScreen = () => {
    const [selectedRecord, setSelectedRecord] = useState(null);

    const renderTimelineItem = ({ item, index }) => (
        <View style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
                <View style={styles.dot} />
                {index !== MEDICAL_RECORDS.length - 1 && <View style={styles.line} />}
            </View>
            <TouchableOpacity
                style={styles.recordCard}
                onPress={() => setSelectedRecord(item)}
            >
                <View style={styles.cardInfo}>
                    <Text style={styles.recordDate}>{item.date}</Text>
                    <Text style={theme.typography.heading.h4}>{item.title}</Text>
                    <Text style={styles.recordSub}>Ordered by {item.doctor}</Text>
                </View>
                <TouchableOpacity style={styles.downloadBtn}>
                    <Ionicons name="download-outline" size={20} color={theme.colors.primary} />
                </TouchableOpacity>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.summaryBar}>
                <View style={styles.summaryItem}>
                    <Text style={styles.summaryVal}>12</Text>
                    <Text style={styles.summaryLab}>Total Reports</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.summaryItem}>
                    <Text style={styles.summaryVal}>2</Text>
                    <Text style={styles.summaryLab}>Recent</Text>
                </View>
            </View>

            <FlatList
                data={MEDICAL_RECORDS}
                renderItem={renderTimelineItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={<Text style={styles.listTitle}>Timeline History</Text>}
            />

            <TouchableOpacity style={styles.fab}>
                <Ionicons name="cloud-upload" size={24} color="#FFF" />
            </TouchableOpacity>

            <Modal
                visible={!!selectedRecord}
                transparent
                animationType="fade"
                onRequestClose={() => setSelectedRecord(null)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.detailCard}>
                        <View style={styles.modalHeader}>
                            <Text style={theme.typography.heading.h3}>Report Details</Text>
                            <TouchableOpacity onPress={() => setSelectedRecord(null)}>
                                <Ionicons name="close" size={24} color={theme.colors.text.primary} />
                            </TouchableOpacity>
                        </View>

                        {selectedRecord && (
                            <View>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Title:</Text>
                                    <Text style={styles.detailVal}>{selectedRecord.title}</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Type:</Text>
                                    <Text style={styles.detailVal}>{selectedRecord.type}</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Date:</Text>
                                    <Text style={styles.detailVal}>{selectedRecord.date}</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Doctor:</Text>
                                    <Text style={styles.detailVal}>{selectedRecord.doctor}</Text>
                                </View>

                                <View style={styles.pdfPlaceholder}>
                                    <Ionicons name="document-text" size={48} color={theme.colors.text.hint} />
                                    <Text style={styles.pdfText}>PDF Report View Simulated</Text>
                                </View>

                                <TouchableOpacity style={styles.actionBtn}>
                                    <Ionicons name="share-social-outline" size={20} color="#FFF" />
                                    <Text style={styles.actionBtnText}>Share Report</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    summaryBar: {
        flexDirection: 'row',
        backgroundColor: '#FFF',
        padding: 20,
        margin: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
        alignItems: 'center',
    },
    summaryItem: {
        flex: 1,
        alignItems: 'center',
    },
    summaryVal: {
        ...theme.typography.heading.h2,
        color: theme.colors.primary,
    },
    summaryLab: {
        ...theme.typography.body.small,
        color: theme.colors.text.hint,
        marginTop: 4,
    },
    divider: {
        width: 1,
        height: '60%',
        backgroundColor: theme.colors.border,
    },
    list: {
        paddingHorizontal: 16,
        paddingBottom: 100,
    },
    listTitle: {
        ...theme.typography.heading.h3,
        marginBottom: 20,
        color: theme.colors.text.primary,
    },
    timelineItem: {
        flexDirection: 'row',
    },
    timelineLeft: {
        width: 30,
        alignItems: 'center',
    },
    dot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: theme.colors.primary,
        zIndex: 1,
        marginTop: 8,
    },
    line: {
        position: 'absolute',
        top: 14,
        width: 2,
        height: '100%',
        backgroundColor: theme.colors.border,
    },
    recordCard: {
        flex: 1,
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 24,
        marginLeft: 8,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    cardInfo: {
        flex: 1,
    },
    recordDate: {
        ...theme.typography.body.small,
        color: theme.colors.primary,
        fontWeight: '600',
        marginBottom: 4,
    },
    recordSub: {
        ...theme.typography.body.small,
        color: theme.colors.text.hint,
        marginTop: 2,
    },
    downloadBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: theme.colors.background.secondary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: 24,
    },
    detailCard: {
        backgroundColor: '#FFF',
        borderRadius: 24,
        padding: 24,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        paddingBottom: 12,
    },
    detailRow: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    detailLabel: {
        width: 70,
        ...theme.typography.body.medium,
        color: theme.colors.text.hint,
    },
    detailVal: {
        flex: 1,
        ...theme.typography.body.medium,
        fontWeight: '600',
        color: theme.colors.text.primary,
    },
    pdfPlaceholder: {
        height: 150,
        backgroundColor: '#F8F9FA',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 16,
        borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: theme.colors.border,
    },
    pdfText: {
        ...theme.typography.body.small,
        color: theme.colors.text.hint,
        marginTop: 8,
    },
    actionBtn: {
        backgroundColor: theme.colors.primary,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 14,
        borderRadius: 12,
        marginTop: 24,
    },
    actionBtnText: {
        color: '#FFF',
        ...theme.typography.heading.h4,
        marginLeft: 8,
    },
});

export default ReportsScreen;
