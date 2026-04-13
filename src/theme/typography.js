import { Platform } from 'react-native';

export const typography = {
    heading: {
        h1: {
            fontSize: 32,
            fontWeight: '700',
            lineHeight: 40,
        },
        h2: {
            fontSize: 24,
            fontWeight: '700',
            lineHeight: 32,
        },
        h3: {
            fontSize: 20,
            fontWeight: '600',
            lineHeight: 28,
        },
        h4: {
            fontSize: 18,
            fontWeight: '600',
            lineHeight: 24,
        },
    },
    body: {
        large: {
            fontSize: 16,
            fontWeight: '400',
            lineHeight: 24,
        },
        medium: {
            fontSize: 14,
            fontWeight: '400',
            lineHeight: 20,
        },
        small: {
            fontSize: 12,
            fontWeight: '400',
            lineHeight: 16,
        },
    },
    fontFamily: Platform.select({
        ios: 'System',
        android: 'Roboto',
        default: 'System',
    }),
};
