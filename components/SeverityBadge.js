import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SeverityBadge({ severity }) {
    let backgroundColor, color;

    switch (severity) {
        case 'Critical':
            backgroundColor = '#FEE2E2'; // Red 100
            color = '#991B1B'; // Red 800
            break;
        case 'High':
            backgroundColor = '#FFEDD5'; // Orange 100
            color = '#9A3412'; // Orange 800
            break;
        case 'Medium':
            backgroundColor = '#FEF9C3'; // Yellow 100
            color = '#854D0E'; // Yellow 800
            break;
        case 'Low':
            backgroundColor = '#DCFCE7'; // Green 100
            color = '#166534'; // Green 800
            break;
        default:
            backgroundColor = '#F1F5F9'; // Slate 100
            color = '#475569'; // Slate 600
    }

    return (
        <View style={[styles.badge, { backgroundColor }]}>
            <Text style={[styles.text, { color }]}>{severity.toUpperCase()}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        alignSelf: 'flex-start',
    },
    text: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
});
