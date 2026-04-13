import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Image,
} from 'react-native';
import { theme } from '../theme';
import { authService } from '../services/authService';

const LoginScreen = ({ navigation }) => {
    const [phoneNumber, setPhoneNumber] = useState('');

    const handleSendOTP = async () => {
        if (phoneNumber.length >= 10) {
            await authService.sendOTP(phoneNumber);
            navigation.navigate('OTP', { phoneNumber });
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <View style={styles.content}>
                <Image
                    source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3774/3774299.png' }}
                    style={styles.logo}
                />
                <Text style={theme.typography.heading.h1}>Welcome to Asian Hospital</Text>
                <Text style={styles.subtitle}>Enter your phone number to continue</Text>

                <View style={styles.inputContainer}>
                    <Text style={styles.countryCode}>+91</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Phone Number"
                        keyboardType="phone-pad"
                        maxLength={10}
                        value={phoneNumber}
                        onChangeText={setPhoneNumber}
                    />
                </View>

                <TouchableOpacity
                    style={[styles.button, phoneNumber.length < 10 && styles.buttonDisabled]}
                    onPress={handleSendOTP}
                    disabled={phoneNumber.length < 10}
                >
                    <Text style={styles.buttonText}>Send OTP</Text>
                </TouchableOpacity>

                <Text style={styles.footerText}>
                    By continuing, you agree to our Terms and Privacy Policy
                </Text>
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
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: 100,
        height: 100,
        marginBottom: 32,
    },
    subtitle: {
        ...theme.typography.body.medium,
        color: theme.colors.text.secondary,
        marginTop: 8,
        marginBottom: 40,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 12,
        paddingHorizontal: 16,
        width: '100%',
        height: 56,
    },
    countryCode: {
        ...theme.typography.body.large,
        fontWeight: '600',
        color: theme.colors.text.primary,
        marginRight: 12,
        borderRightWidth: 1,
        borderRightColor: theme.colors.border,
        paddingRight: 12,
    },
    input: {
        flex: 1,
        ...theme.typography.body.large,
        color: theme.colors.text.primary,
    },
    button: {
        backgroundColor: theme.colors.primary,
        width: '100%',
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
    },
    buttonDisabled: {
        backgroundColor: theme.colors.text.hint,
    },
    buttonText: {
        color: '#FFF',
        ...theme.typography.heading.h4,
    },
    footerText: {
        ...theme.typography.body.small,
        color: theme.colors.text.hint,
        textAlign: 'center',
        marginTop: 32,
        paddingHorizontal: 20,
    },
});

export default LoginScreen;
