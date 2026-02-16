import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Platform, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import StatCard from '../components/StatCard';
import SeverityBadge from '../components/SeverityBadge';
import AppHeader from '../components/AppHeader';
import { AppContext } from '../context/AppContext';
import { ComplaintContext } from '../context/ComplaintContext';
import { translations } from '../utils/translations';
import { useIsFocused } from '@react-navigation/native';

export default function HomeScreen({ navigation }) {
    const { language } = useContext(AppContext);
    const { stats, getLiveFeed } = useContext(ComplaintContext);
    const t = translations[language];
    useIsFocused();

    const [greeting, setGreeting] = useState('');
    const userName = "Arun";

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting(t.greeting_morning);
        else if (hour < 18) setGreeting(t.greeting_afternoon);
        else setGreeting(t.greeting_evening);
    }, [language]);

    const liveComplaints = getLiveFeed();

    return (
        <SafeAreaView style={styles.container} edges={['right', 'left']}>
            <AppHeader userName={userName} notificationCount={2} />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Stats Row */}
                <View style={styles.statsContainer}>
                    <StatCard number={stats.filed} label={t.filed} color="#0F172A" />
                    <View style={{ width: 12 }} />
                    <StatCard number={stats.active} label={t.active} color="#EAB308" />
                    <View style={{ width: 12 }} />
                    <StatCard number={stats.resolved} label={t.resolved} color="#22C55E" />
                </View>

                {/* Main Action - Report Complaint */}
                <TouchableOpacity
                    style={styles.mainActionContainer}
                    onPress={() => navigation.navigate('Report')}
                    activeOpacity={0.9}
                >
                    <View style={styles.actionLeft}>
                        <View style={styles.pulseContainer}>
                            <View style={styles.pulseDot} />
                            <Text style={styles.pulseText}>{t.system_online}</Text>
                        </View>
                        <Text style={styles.actionTitle}>{t.report_issue}</Text>
                        <Text style={styles.actionSubtitle}>{t.routing_active}</Text>
                    </View>
                    <View style={styles.actionIconBg}>
                        <MaterialCommunityIcons name="bullhorn-outline" size={32} color="#003366" />
                    </View>
                </TouchableOpacity>

                {/* Risk Alerts (Predictive) */}
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>{t.nearby_risks}</Text>
                    <View style={styles.alertCard}>
                        <View style={styles.alertHeader}>
                            <MaterialCommunityIcons name="alert-decagram" size={20} color="#991B1B" />
                            <Text style={styles.alertTitle}>Extreme Heat Warning</Text>
                            <SeverityBadge severity="Critical" />
                        </View>
                        <Text style={styles.alertDesc}>North Chennai zone reporting high temperatures. Avoid outdoor activities between 12-3 PM.</Text>
                        <Text style={styles.alertMeta}>Updated: 15 mins ago • Public Safety Dept</Text>
                    </View>
                </View>

                {/* Live Civic Feed */}
                <View style={styles.section}>
                    <View style={styles.sectionHeaderRow}>
                        <Text style={styles.sectionHeader}>{t.live_feed}</Text>
                        <View style={styles.liveBadge}>
                            <View style={styles.liveDot} />
                            <Text style={styles.liveText}>LIVE</Text>
                        </View>
                    </View>

                    {liveComplaints.length > 0 ? (
                        liveComplaints.map((item) => (
                            <View key={item.id} style={styles.feedItem}>
                                <View style={styles.feedIcon}>
                                    <Ionicons name="ellipse" size={12} color={item.severity === 'High' || item.severity === 'Critical' ? '#EF4444' : '#22C55E'} />
                                </View>
                                <View style={styles.feedContent}>
                                    <Text style={styles.feedText}>{item.department} Issue Reported</Text>
                                    <Text style={styles.feedTime}>Status: {item.status} • {item.severity} Priority</Text>
                                </View>
                            </View>
                        ))
                    ) : (
                        <Text style={{ color: '#64748B', fontStyle: 'italic', marginLeft: 4 }}>No recent activity.</Text>
                    )}
                </View>

                {/* Shortcuts */}
                <View style={styles.section}>
                    <TouchableOpacity
                        style={styles.menuItem}
                        onPress={() => navigation.navigate('My Complaints')}
                        activeOpacity={0.7}
                    >
                        <View style={styles.menuIconBox}>
                            <MaterialCommunityIcons name="file-document-multiple-outline" size={24} color="#003366" />
                        </View>
                        <View style={styles.menuContent}>
                            <Text style={styles.menuTitle}>{t.my_reports}</Text>
                            <Text style={styles.menuSubtitle}>{t.recent_updates}</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    statsContainer: {
        flexDirection: 'row',
        padding: 20,
        backgroundColor: '#FFFFFF',
        marginBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    mainActionContainer: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        marginBottom: 24,
        borderRadius: 16,
        padding: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        borderLeftWidth: 4,
        borderLeftColor: '#003366',
    },
    actionLeft: {
        flex: 1,
    },
    pulseContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    pulseDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#22C55E',
        marginRight: 6,
    },
    pulseText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#22C55E',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    actionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 4,
    },
    actionSubtitle: {
        fontSize: 13,
        color: '#64748B',
        fontWeight: '500',
    },
    actionIconBg: {
        width: 56,
        height: 56,
        backgroundColor: '#F1F5F9',
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    section: {
        paddingHorizontal: 20,
        marginBottom: 24,
    },
    sectionHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    sectionHeader: {
        fontSize: 14,
        fontWeight: '700',
        color: '#64748B',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 8,
    },
    alertCard: {
        backgroundColor: '#FEF2F2',
        borderRadius: 12,
        padding: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#EF4444',
    },
    alertHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 8,
    },
    alertTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#991B1B',
        flex: 1,
    },
    alertDesc: {
        fontSize: 13,
        color: '#7F1D1D',
        lineHeight: 20,
        marginBottom: 8,
    },
    alertMeta: {
        fontSize: 11,
        color: '#B91C1C',
        fontWeight: '600',
    },
    feedItem: {
        flexDirection: 'row',
        marginBottom: 12,
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    feedIcon: {
        marginRight: 12,
        marginTop: 4,
    },
    feedContent: {
        flex: 1,
    },
    feedText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1E293B',
        marginBottom: 4,
    },
    feedTime: {
        fontSize: 12,
        color: '#64748B',
    },
    liveBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FEE2E2',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 12,
    },
    liveDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#EF4444',
        marginRight: 4,
    },
    liveText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#EF4444',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 1,
    },
    menuIconBox: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    menuContent: {
        flex: 1,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#0F172A',
        marginBottom: 2,
    },
    menuSubtitle: {
        fontSize: 13,
        color: '#64748B',
    },
});
