import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    LayoutAnimation,
    Platform,
    UIManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const LIBRARY_DATA = {
    Diseases: [
        { id: '1', title: 'Chronic Kidney Disease (CKD)', content: 'CKD involves a gradual loss of kidney function. Your kidneys filter wastes and excess fluids from your blood, which are then excreted in your urine.' },
        { id: '2', title: 'Kidney Stones', content: 'Kidney stones (nephrolithiasis) are hard deposits made of minerals and salts that form inside your kidneys.' },
        { id: '3', title: 'Polycystic Kidney Disease', content: 'An inherited disorder in which clusters of cysts develop primarily within your kidneys, causing them to enlarge and lose function over time.' },
    ],
    Symptoms: [
        { id: '4', title: 'Frequent Urination', content: 'Needing to urinate more often than usual, especially at night, can be a sign of kidney issues.' },
        { id: '5', title: 'Swelling (Edema)', content: 'Kidneys help filter extra sodium. When they don\'t, sodium builds up and causes swelling in your ankles, feet, or hands.' },
        { id: '6', title: 'Fatigue', content: 'A severe decrease in kidney function can lead to a buildup of toxins and impurities in the blood, causing people to feel tired and weak.' },
    ],
    Treatments: [
        { id: '7', title: 'Dialysis', content: 'A procedure to remove waste products and excess fluid from the blood when the kidneys stop working properly.' },
        { id: '8', title: 'Kidney Transplant', content: 'A surgical procedure to place a healthy kidney from a live or deceased donor into a person whose kidneys no longer function properly.' },
    ],
    Medicines: [
        { id: '9', title: 'ACE Inhibitors', content: 'Often prescribed to treat high blood pressure and protect kidney function in people with CKD.' },
        { id: '10', title: 'Diuretics', content: 'Sometimes called water pills, help rid your body of salt and water.' },
    ],
};

const AccordionItem = ({ title, content }) => {
    const [expanded, setExpanded] = useState(false);

    const toggleExpand = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpanded(!expanded);
    };

    return (
        <View style={styles.card}>
            <TouchableOpacity style={styles.cardHeader} onPress={toggleExpand} activeOpacity={0.7}>
                <Text style={styles.cardTitle}>{title}</Text>
                <Ionicons
                    name={expanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={theme.colors.primary}
                />
            </TouchableOpacity>
            {expanded && (
                <View style={styles.cardContent}>
                    <Text style={styles.contentText}>{content}</Text>
                </View>
            )}
        </View>
    );
};

const LibraryScreen = () => {
    const [activeTab, setActiveTab] = useState('Diseases');

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={theme.typography.heading.h2}>Health Library</Text>
                <Text style={theme.typography.body.medium}>Learn about your health</Text>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.tabsContainer}
                contentContainerStyle={styles.tabsScroll}
            >
                {Object.keys(LIBRARY_DATA).map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[styles.tab, activeTab === tab && styles.activeTab]}
                        onPress={() => setActiveTab(tab)}
                    >
                        <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <ScrollView contentContainerStyle={styles.listContainer}>
                {LIBRARY_DATA[activeTab].map((item) => (
                    <AccordionItem key={item.id} title={item.title} content={item.content} />
                ))}
                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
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
    },
    tabsContainer: {
        maxHeight: 60,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    tabsScroll: {
        paddingHorizontal: 16,
        alignItems: 'center',
    },
    tab: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 10,
        backgroundColor: theme.colors.background.secondary,
    },
    activeTab: {
        backgroundColor: theme.colors.primary,
    },
    tabText: {
        ...theme.typography.body.small,
        fontWeight: '600',
        color: theme.colors.text.secondary,
    },
    activeTabText: {
        color: '#FFF',
    },
    listContainer: {
        padding: 16,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: theme.colors.border,
        overflow: 'hidden',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
    },
    cardTitle: {
        ...theme.typography.heading.h4,
        color: theme.colors.text.primary,
        flex: 1,
    },
    cardContent: {
        padding: 16,
        paddingTop: 0,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
    },
    contentText: {
        ...theme.typography.body.medium,
        color: theme.colors.text.secondary,
        lineHeight: 22,
        marginTop: 12,
    },
});

export default LibraryScreen;
