import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DashboardScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container} edges={['right', 'left']}>
            <StatusBar barStyle="light-content" backgroundColor="#003366" />

            {/* Header Section */}
            <View style={styles.header}>
                <View style={styles.headerContent}>
                    <View>
                        <Text style={styles.welcomeText}>Welcome back,</Text>
                        <Text style={styles.userName}>Citizen</Text>
                    </View>
                    <Image
                        source={require('../assets/tn_logo.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </View>
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Quick Actions Card - Overlapping Header */}
                <View style={styles.actionCard}>
                    <Text style={styles.cardTitle}>Quick Actions</Text>
                    <View style={styles.actionGrid}>
                        <TouchableOpacity style={styles.actionItem} activeOpacity={0.8}>
                            <View style={styles.actionIconContainer}>
                                <Text style={styles.actionIcon}>📢</Text>
                            </View>
                            <Text style={styles.actionLabel}>Loudspeaker</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.actionItem} activeOpacity={0.8}>
                            <View style={styles.actionIconContainer}>
                                <Text style={styles.actionIcon}>🚑</Text>
                            </View>
                            <Text style={styles.actionLabel}>Emergency</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.actionItem} activeOpacity={0.8}>
                            <View style={styles.actionIconContainer}>
                                <Text style={styles.actionIcon}>🚌</Text>
                            </View>
                            <Text style={styles.actionLabel}>Transport</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.actionItem} activeOpacity={0.8}>
                            <View style={styles.actionIconContainer}>
                                <Text style={styles.actionIcon}>💧</Text>
                            </View>
                            <Text style={styles.actionLabel}>Water</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Recent Updates Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>Important Updates</Text>
                    <View style={styles.updateCard}>
                        <Text style={styles.updateTitle}>Grievance Day Camp</Text>
                        <Text style={styles.updateDesc}>Upcoming camp in Chennai district on Monday.</Text>
                        <Text style={styles.updateDate}>12 Oct 2024</Text>
                    </View>

                    <View style={styles.updateCard}>
                        <Text style={styles.updateTitle}>Maintenance Alert</Text>
                        <Text style={styles.updateDesc}>Server maintenance scheduled for tonight.</Text>
                        <Text style={styles.updateDate}>10 Oct 2024</Text>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F1F5F9',
    },
    header: {
        backgroundColor: '#003366',
        height: 180,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 60,
        paddingHorizontal: 24,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    welcomeText: {
        fontSize: 14,
        color: '#E2E8F0',
        marginBottom: 4,
    },
    userName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    logo: {
        width: 50,
        height: 50,
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    actionCard: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        marginTop: -40,
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#003366',
        marginBottom: 16,
    },
    actionGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    actionItem: {
        alignItems: 'center',
        width: '22%',
    },
    actionIconContainer: {
        width: 48,
        height: 48,
        backgroundColor: '#F1F5F9',
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    actionIcon: {
        fontSize: 20,
    },
    actionLabel: {
        fontSize: 12,
        color: '#334155',
        textAlign: 'center',
        fontWeight: '500',
    },
    section: {
        marginTop: 24,
        paddingHorizontal: 20,
    },
    sectionHeader: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 16,
    },
    updateCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    updateTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#003366',
        marginBottom: 4,
    },
    updateDesc: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 8,
        lineHeight: 20,
    },
    updateDate: {
        fontSize: 12,
        color: '#94A3B8',
        fontStyle: 'italic',
    }
});
