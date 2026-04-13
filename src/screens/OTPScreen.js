import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { theme } from '../theme';
import { authService } from '../services/authService';

const OTPScreen = ({ route, navigation }) => {
    const { phoneNumber } = route.params;
    const [otp, setOtp] = useState('');
    const [timer, setTimer] = useState(30);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleVerify = async () => {
        if (otp.length === 6) {
            const result = await authService.verifyOTP(otp);
            if (result.success) {
                // In a real app, we'd use a context or redux to update auth state
                // For now, we'll just navigate to Main
                navigation.replace('MainTabs');
            } else {
                alert(result.error);
            }
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <View style={styles.content}>
                <Text style={theme.typography.heading.h1}>Verification</Text>
                <Text style={styles.subtitle}>Enter the 6-digit code sent to +91 {phoneNumber}</Text>

                <TextInput
                    style={styles.input}
                    placeholder="000 000"
                    keyboardType="numeric"
                    maxLength={6}
                    value={otp}
                    letterSpacing={10}
                    textAlign="center"
                    onChangeText={setOtp}
                    autoFocus
                />

                <TouchableOpacity
                    style={[styles.button, otp.length < 6 && styles.buttonDisabled]}
                    onPress={handleVerify}
                    disabled={otp.length < 6}
                >
                    <Text style={styles.buttonText}>Verify & Continue</Text>
                </TouchableOpacity>

                <View style={styles.resendContainer}>
                    <Text style={styles.resendText}>Didn't receive code? </Text>
                    {timer > 0 ? (
                        <Text style={styles.timerText}>Resend in {timer}s</Text>
                    ) : (
                        <TouchableOpacity onPress={() => setTimer(30)}>
                            <Text style={styles.resendActiveText}>Resend Now</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    content: {
        flex: 1,
        padding: 24,
        paddingTop: 80,
        alignItems: 'center',
    },
    subtitle: {
        ...theme.typography.body.medium,
        color: theme.colors.text.secondary,
        marginTop: 8,
        marginBottom: 48,
        textAlign: 'center',
    },
    input: {
        width: '100%',
        height: 60,
        borderBottomWidth: 2,
        borderBottomColor: theme.colors.primary,
        ...theme.typography.heading.h2,
        color: theme.colors.text.primary,
        marginBottom: 40,
    },
    button: {
        backgroundColor: theme.colors.primary,
        width: '100%',
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
    },
    buttonDisabled: {
        backgroundColor: theme.colors.text.hint,
    },
    buttonText: {
        color: '#FFF',
        ...theme.typography.heading.h4,
    },
    resendContainer: {
        flexDirection: 'row',
        marginTop: 32,
    },
    resendText: {
        ...theme.typography.body.medium,
        color: theme.colors.text.secondary,
    },
    timerText: {
        ...theme.typography.body.medium,
        color: theme.colors.text.hint,
    },
    resendActiveText: {
        ...theme.typography.body.medium,
        color: theme.colors.primary,
        fontWeight: '600',
    },
});

export default OTPScreen;
