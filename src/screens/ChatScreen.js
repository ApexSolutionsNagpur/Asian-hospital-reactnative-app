import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

const SUGGESTIONS = [
    'Common symptoms of Kidney disease',
    'Find a Nephrologist',
    'Hospital location',
    'Emergency number',
];

const ChatScreen = ({ navigation }) => {
    const [messages, setMessages] = useState([
        {
            id: '1',
            text: "Hello! I'm Asian Hospital AI Assistant. How can I help you today?",
            sender: 'ai',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
    ]);
    const [inputText, setInputText] = useState('');
    const flatListRef = useRef(null);

    const sendMessage = (text) => {
        if (!text.trim()) return;

        const newUserMsg = {
            id: Date.now().toString(),
            text,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages((prev) => [...prev, newUserMsg]);
        setInputText('');

        // Simulate AI response
        setTimeout(() => {
            const aiResponse = {
                id: (Date.now() + 1).toString(),
                text: "I've received your query. Please note that I am an AI assistant and for medical emergencies, you should call our emergency line immediately.",
                sender: 'ai',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isDoctorSuggestion: text.toLowerCase().includes('kidney') || text.toLowerCase().includes('doctor'),
            };
            setMessages((prev) => [...prev, aiResponse]);
        }, 1000);
    };

    const renderMessage = ({ item }) => (
        <View style={[styles.messageWrapper, item.sender === 'user' ? styles.userWrapper : styles.aiWrapper]}>
            <View style={[styles.bubble, item.sender === 'user' ? styles.userBubble : styles.aiBubble]}>
                <Text style={[styles.msgText, item.sender === 'user' && styles.userMsgText]}>{item.text}</Text>
                <Text style={[styles.timeText, item.sender === 'user' && styles.userTimeText]}>{item.timestamp}</Text>
            </View>

            {item.isDoctorSuggestion && (
                <View style={styles.doctorSuggestion}>
                    <Text style={styles.suggestionTitle}>Recommended Doctor</Text>
                    <View style={styles.doctorCard}>
                        <Image source={{ uri: 'https://i.pravatar.cc/100?u=drp' }} style={styles.drThumb} />
                        <View style={{ flex: 1 }}>
                            <Text style={theme.typography.heading.h4}>Dr. Prem Kumar</Text>
                            <Text style={theme.typography.body.small}>Nephrologist</Text>
                            <TouchableOpacity
                                style={styles.viewProfileBtn}
                                onPress={() => navigation.navigate('Doctors')}
                            >
                                <Text style={styles.viewProfileText}>View Profiles</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            )}
        </View>
    );

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={90}
        >
            <View style={styles.disclaimer}>
                <Ionicons name="alert-circle" size={16} color={theme.colors.primary} />
                <Text style={styles.disclaimerText}>
                    AI responses are for information only. Not a substitute for professional medical advice.
                </Text>
            </View>

            <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderMessage}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
            />

            <View style={styles.inputContainer}>
                <View style={styles.suggestionList}>
                    <FlatList
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        data={SUGGESTIONS}
                        renderItem={({ item }) => (
                            <TouchableOpacity style={styles.chip} onPress={() => sendMessage(item)}>
                                <Text style={styles.chipText}>{item}</Text>
                            </TouchableOpacity>
                        )}
                        keyExtractor={(item) => item}
                    />
                </View>

                <View style={styles.inputWrapper}>
                    <TextInput
                        style={styles.input}
                        placeholder="Type your question..."
                        value={inputText}
                        onChangeText={setInputText}
                        multiline
                    />
                    <TouchableOpacity
                        style={[styles.sendBtn, !inputText.trim() && styles.disabledSend]}
                        onPress={() => sendMessage(inputText)}
                        disabled={!inputText.trim()}
                    >
                        <Ionicons name="send" size={24} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    disclaimer: {
        flexDirection: 'row',
        backgroundColor: '#E3F2FD',
        padding: 12,
        alignItems: 'center',
    },
    disclaimerText: {
        marginLeft: 8,
        fontSize: 12,
        color: theme.colors.primary,
        flex: 1,
        fontWeight: '500',
    },
    list: {
        padding: 16,
        paddingBottom: 24,
    },
    messageWrapper: {
        marginBottom: 20,
        maxWidth: '85%',
    },
    userWrapper: {
        alignSelf: 'flex-end',
    },
    aiWrapper: {
        alignSelf: 'flex-start',
    },
    bubble: {
        padding: 12,
        borderRadius: 16,
    },
    userBubble: {
        backgroundColor: theme.colors.primary,
        borderBottomRightRadius: 4,
    },
    aiBubble: {
        backgroundColor: '#FFF',
        borderBottomLeftRadius: 4,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    msgText: {
        ...theme.typography.body.medium,
        lineHeight: 20,
    },
    userMsgText: {
        color: '#FFF',
    },
    timeText: {
        fontSize: 10,
        color: theme.colors.text.hint,
        marginTop: 4,
        textAlign: 'right',
    },
    userTimeText: {
        color: 'rgba(255,255,255,0.7)',
    },
    doctorSuggestion: {
        marginTop: 12,
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: theme.colors.border,
        width: 250,
    },
    suggestionTitle: {
        ...theme.typography.body.small,
        fontWeight: 'bold',
        marginBottom: 8,
        color: theme.colors.primary,
    },
    doctorCard: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    drThumb: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 12,
    },
    viewProfileBtn: {
        marginTop: 6,
    },
    viewProfileText: {
        fontSize: 12,
        color: theme.colors.primary,
        fontWeight: '600',
    },
    inputContainer: {
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        padding: 12,
    },
    suggestionList: {
        marginBottom: 12,
    },
    chip: {
        backgroundColor: '#F1F3F4',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 8,
    },
    chipText: {
        fontSize: 13,
        color: theme.colors.text.primary,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-end',
    },
    input: {
        flex: 1,
        backgroundColor: '#F1F3F4',
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 10,
        maxHeight: 100,
        ...theme.typography.body.medium,
    },
    sendBtn: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    disabledSend: {
        backgroundColor: theme.colors.text.hint,
    },
});

export default ChatScreen;
