import React, { useContext } from 'react';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SeverityBadge from '../components/SeverityBadge';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { ComplaintContext } from '../context/ComplaintContext';
import AppHeader from '../components/AppHeader';

export default function TrackingScreen({ route }) {
    const { getComplaintById } = useContext(ComplaintContext);

    // Get ID from params, fallback to dummy only for dev safety
    const { trackingID } = route.params || { trackingID: 'TN-2024-XXXX' };

    // Fetch full object
    const complaint = getComplaintById(trackingID) || {
        id: trackingID,
        department: 'General',
        severity: 'Low',
        status: 'Submitted',
        description: 'No details found for this ID.',
        sla: '7 Days',
        createdAt: new Date().toISOString()
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'right', 'left']}>
            <AppHeader
                title="Complaint Details"
                subtitle="Tracking Information"
                showBack={true}
            />

            <ScrollView contentContainerStyle={styles.content}>

                {/* ID & Status Card */}
                <View style={styles.statusCard}>
                    <View style={styles.statusHeader}>
                        <View>
                            <Text style={styles.idLabel}>TRACKING ID</Text>
                            <Text style={styles.idValue}>{complaint.id}</Text>
                        </View>
                        <SeverityBadge severity={complaint.severity || 'Low'} />
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.detailRow}>
                        <View>
                            <Text style={styles.detailLabel}>Department</Text>
                            <Text style={styles.detailValue}>{complaint.department || 'General'}</Text>
                        </View>
                        <View>
                            <Text style={[styles.detailLabel, { textAlign: 'right' }]}>SLA Deadline</Text>
                            <Text style={[styles.detailValue, { textAlign: 'right', color: '#D97706' }]}>{complaint.sla || '7 Days'}</Text>
                        </View>
                    </View>
                </View>

                {/* Description & Evidence */}
                <View style={styles.infoCard}>
                    <Text style={styles.sectionHeader}>Description</Text>
                    <Text style={styles.descText}>{complaint.description}</Text>

                    {complaint.image && (
                        <View style={{ marginTop: 16 }}>
                            <Text style={styles.sectionHeader}>Photo Evidence</Text>
                            <Image source={{ uri: complaint.image }} style={styles.evidenceImage} />
                        </View>
                    )}

                    {complaint.location && (
                        <View style={styles.locationBox}>
                            <Ionicons name="location" size={16} color="#003366" />
                            <Text style={styles.locationText}>
                                Lat: {complaint.location.latitude.toFixed(4)}, Lng: {complaint.location.longitude.toFixed(4)}
                            </Text>
                        </View>
                    )}
                </View>

                {/* Timeline */}
                <View style={styles.timelineSection}>
                    <Text style={styles.timelineHeader}>Resolution Timeline</Text>

                    {/* Dynamic Timeline Steps */}
                    <TimelineStep
                        label="Complaint Submitted"
                        date={new Date(complaint.createdAt).toLocaleDateString()}
                        status="done"
                        isFirst={true}
                    />

                    <TimelineStep
                        label="Investigating Officer Assigned"
                        date={complaint.status !== 'Submitted' ? "Processing" : "Pending"}
                        status={complaint.status !== 'Submitted' ? "done" : "active"}
                    />

                    <TimelineStep
                        label="Work in Progress"
                        date="Pending"
                        status="pending"
                    />

                    <TimelineStep
                        label="Complaint Resolved"
                        date="Pending"
                        status="pending"
                        isLast={true}
                    />
                </View>

                {/* Escalation Warning */}
                {(complaint.severity === 'Critical' || complaint.severity === 'High') && (
                    <View style={styles.escalationCard}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
                            <MaterialCommunityIcons name="alert-decagram" size={18} color="#991B1B" style={{ marginRight: 6 }} />
                            <Text style={styles.escalationTitle}>Priority Escalation</Text>
                        </View>
                        <Text style={styles.escalationText}>
                            High priority issue. Flagged to Zonal Officer.
                        </Text>
                    </View>
                )}

            </ScrollView>
        </SafeAreaView>
    );
}

const TimelineStep = ({ label, date, status, isFirst, isLast }) => {
    return (
        <View style={styles.stepContainer}>
            <View style={styles.stepLeft}>
                {!isFirst && <View style={[styles.stepLine, status === 'done' ? styles.bgGreen : styles.bgGray]} />}
                <View style={[styles.stepDot,
                status === 'done' ? styles.bgGreen :
                    status === 'active' ? styles.bgBlue : styles.bgGray
                ]}>
                    {status === 'done' && <Ionicons name="checkmark" size={10} color="#FFF" />}
                </View>
                {!isLast && <View style={[styles.stepLine, status === 'done' ? styles.bgGreen : styles.bgGray]} />}
            </View>
            <View style={styles.stepRight}>
                <Text style={[styles.stepLabel, status === 'pending' && { color: '#94A3B8' }]}>{label}</Text>
                {date && <Text style={styles.stepDate}>{date}</Text>}
            </View>
        </View>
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
        padding: 24,
    },
    statusCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 24,
        elevation: 2,
    },
    statusHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    idLabel: {
        fontSize: 12,
        color: '#64748B',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    idValue: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
    },
    divider: {
        height: 1,
        backgroundColor: '#E2E8F0',
        marginVertical: 16,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    detailLabel: {
        fontSize: 12,
        color: '#64748B',
        marginBottom: 4,
    },
    detailValue: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1E293B',
    },
    infoCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 24,
    },
    sectionHeader: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 8,
    },
    descText: {
        fontSize: 14,
        color: '#334155',
        lineHeight: 20,
    },
    evidenceImage: {
        width: '100%',
        height: 150,
        borderRadius: 12,
        marginTop: 8,
        backgroundColor: '#F1F5F9',
    },
    locationBox: {
        marginTop: 16,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        padding: 12,
        borderRadius: 8,
        gap: 8,
    },
    locationText: {
        fontSize: 12,
        color: '#475569',
        fontWeight: '500',
    },
    timelineSection: {
        marginBottom: 24,
    },
    timelineHeader: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 20,
    },
    stepContainer: {
        flexDirection: 'row',
        height: 70,
    },
    stepLeft: {
        alignItems: 'center',
        width: 30,
    },
    stepDot: {
        width: 18,
        height: 18,
        borderRadius: 9,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1,
    },
    stepLine: {
        width: 2,
        flex: 1,
    },
    bgGreen: { backgroundColor: '#22C55E' },
    bgBlue: { backgroundColor: '#3B82F6' },
    bgGray: { backgroundColor: '#CBD5E1' },
    stepRight: {
        flex: 1,
        marginLeft: 16,
        justifyContent: 'flex-start',
        paddingTop: -2,
    },
    stepLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1E293B',
        marginBottom: 2,
    },
    stepDate: {
        fontSize: 12,
        color: '#64748B',
    },
    escalationCard: {
        backgroundColor: '#FEF2F2',
        borderWidth: 1,
        borderColor: '#FECACA',
        borderRadius: 12,
        padding: 16,
    },
    escalationTitle: {
        color: '#991B1B',
        fontWeight: '700',
    },
    escalationText: {
        color: '#7F1D1D',
        fontSize: 13,
        lineHeight: 18,
    },
});
