import React, { useContext } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import SeverityBadge from '../components/SeverityBadge';
import { ComplaintContext } from '../context/ComplaintContext';
import { translations } from '../utils/translations';
import { AppContext } from '../context/AppContext';
import AppHeader from '../components/AppHeader';

export default function MyComplaintsScreen({ navigation }) {
    const { complaints } = useContext(ComplaintContext);
    const { language } = useContext(AppContext);
    const t = translations[language];

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.96}
            onPress={() => navigation.navigate('Tracking', { trackingID: item.id })}
        >
            <View style={styles.row}>
                <Text style={styles.id}>{item.id}</Text>
                <Text style={styles.date}>{new Date(item.createdAt).toLocaleDateString()}</Text>
            </View>
            <Text style={styles.title} numberOfLines={1}>{item.department || 'General Issue'}</Text>
            <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
            <View style={styles.footer}>
                <SeverityBadge severity={item.severity} />
                <View style={styles.statusContainer}>
                    <View style={[styles.statusDot,
                    item.status === 'Resolved' ? styles.bgGreen :
                        item.status === 'Submitted' ? styles.bgBlue : styles.bgOrange
                    ]} />
                    <Text style={styles.statusText}>{item.status}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top', 'right', 'left']}>
            <AppHeader
                title={t.my_reports}
                subtitle="Track your submissions"
                showBack={true}
            />

            <View style={styles.content}>
                {complaints.length > 0 ? (
                    <FlatList
                        data={complaints}
                        renderItem={renderItem}
                        keyExtractor={item => item.id}
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                    />
                ) : (
                    <View style={styles.emptyContainer}>
                        <MaterialCommunityIcons name="clipboard-text-off-outline" size={64} color="#CBD5E1" style={{ marginBottom: 16 }} />
                        <Text style={styles.emptyTitle}>{t.no_complaints}</Text>
                        <Text style={styles.emptySubtitle}>{t.tap_report}</Text>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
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
    content: {
        flex: 1,
    },
    listContent: {
        padding: 20,
        paddingBottom: 40,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    id: {
        fontSize: 12,
        color: '#64748B',
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    date: {
        fontSize: 12,
        color: '#94A3B8',
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 4,
    },
    desc: {
        fontSize: 14,
        color: '#475569',
        marginBottom: 16,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    bgGreen: { backgroundColor: '#22C55E' },
    bgBlue: { backgroundColor: '#3B82F6' },
    bgOrange: { backgroundColor: '#F97316' },
    statusText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#475569',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 50,
        paddingHorizontal: 40,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#64748B',
        textAlign: 'center',
        lineHeight: 20,
    }
});
