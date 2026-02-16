import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppHeader from '../components/AppHeader';

export default function NotificationsScreen() {
    const notifications = [
        { id: '1', title: 'Complaint Resolved', desc: 'Your issue #TN-82736 has been resolved successfully.', time: '2 hours ago', type: 'success' },
        { id: '2', title: 'SLA Warning', desc: 'Resolution for #TN-99281 was delayed due to rain.', time: '5 hours ago', type: 'warning' },
        { id: '3', title: 'High Heat Alert', desc: 'Temperature warning issued for Chennai District.', time: '1 day ago', type: 'alert' },
        { id: '4', title: 'New Feature', desc: 'You can now view live traffic updates on map.', time: '2 days ago', type: 'info' },
    ];

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.row}>
                <View style={[styles.dot, item.type === 'success' ? styles.dotGreen : item.type === 'warning' ? styles.dotYellow : item.type === 'alert' ? styles.dotRed : styles.dotBlue]} />
                <View style={styles.content}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.desc}>{item.desc}</Text>
                    <Text style={styles.time}>{item.time}</Text>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top', 'right', 'left']}>
            <AppHeader
                title="Notifications"
                subtitle="Civic Updates"
                showBack={true}
            />
            <FlatList
                data={notifications}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F1F5F9',
    },
    header: {
        padding: 20,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderColor: '#E2E8F0',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
    },
    listContent: {
        padding: 20,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 12,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginTop: 6,
        marginRight: 12,
    },
    dotGreen: { backgroundColor: '#22C55E' },
    dotYellow: { backgroundColor: '#EAB308' },
    dotRed: { backgroundColor: '#EF4444' },
    dotBlue: { backgroundColor: '#3B82F6' },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1E293B',
        marginBottom: 2,
    },
    desc: {
        fontSize: 13,
        color: '#64748B',
        lineHeight: 18,
        marginBottom: 6,
    },
    time: {
        fontSize: 11,
        color: '#94A3B8',
    },
});
