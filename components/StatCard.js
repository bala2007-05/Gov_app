import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatCard({ number, label, color }) {
    return (
        <View style={styles.card}>
            <Text style={[styles.number, { color: color || '#0F172A' }]}>{number}</Text>
            <Text style={styles.label}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 2, // Android shadow
        shadowColor: '#000', // iOS shadow
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    number: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 4,
    },
    label: {
        fontSize: 12,
        color: '#64748B',
        fontWeight: '600',
        textTransform: 'uppercase',
    },
});
