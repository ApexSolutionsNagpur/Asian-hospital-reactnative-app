import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = '@auth_token';

export const authService = {
    sendOTP: async (phone) => {
        // Simulate API call
        console.log(`Sending OTP to ${phone}`);
        return true;
    },

    verifyOTP: async (code) => {
        // Simulate API verification
        if (code === '123456') {
            const mockToken = 'dummy-jwt-token';
            await AsyncStorage.setItem(TOKEN_KEY, mockToken);
            return { success: true, token: mockToken };
        }
        return { success: false, error: 'Invalid OTP' };
    },

    getToken: async () => {
        return await AsyncStorage.getItem(TOKEN_KEY);
    },

    logout: async () => {
        await AsyncStorage.removeItem(TOKEN_KEY);
    },
};
