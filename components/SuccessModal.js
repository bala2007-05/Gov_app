import React, { useEffect, useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import SeverityBadge from './SeverityBadge';

const { width } = Dimensions.get('window');

export default function SuccessModal({
    visible,
    trackingId,
    department,
    severity,
    estimatedDays,
    timestamp,
    onViewComplaints,
    onGoDashboard
}) {
    const [scaleValue] = useState(new Animated.Value(0.8));
    const [opacityValue] = useState(new Animated.Value(0));

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.spring(scaleValue, {
                    toValue: 1,
                    friction: 5,
                    useNativeDriver: true,
                }),
                Animated.timing(opacityValue, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                })
            ]).start();
        } else {
            scaleValue.setValue(0.8);
            opacityValue.setValue(0);
        }
    }, [visible]);

    if (!visible) return null;

    // Formatting Date safely
    const formattedDate = timestamp ? new Date(timestamp).toLocaleDateString('en-GB') + ' | ' + new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now';

    return (
        <Modal transparent visible={visible} animationType="none">
            <View style={styles.overlay}>
                <Animated.View style={[styles.modalContainer, { transform: [{ scale: scaleValue }], opacity: opacityValue }]}>

                    {/* 1. Top Success Section */}
                    <View style={styles.headerSection}>
                        <View style={styles.successIconCircle}>
                            <MaterialCommunityIcons name="check" size={32} color="#FFFFFF" />
                        </View>
                        <Text style={styles.title}>Complaint Registered</Text>
                        <Text style={styles.subtitle}>Your grievance has been officially recorded.</Text>
                    </View>

                    {/* 2. Details Section (Structured) */}
                    <View style={styles.detailsContainer}>

                        {/* Tracking ID */}
                        <View style={styles.detailRow}>
                            <Text style={styles.label}>Tracking ID</Text>
                            <Text style={styles.valueHighlight}>{trackingId}</Text>
                        </View>
                        <View style={styles.divider} />

                        {/* Department & Badge */}
                        <View style={styles.detailRow}>
                            <Text style={styles.label}>Department Assigned</Text>
                            <View style={styles.deptRow}>
                                <Text style={styles.value}>{department}</Text>
                                {severity && <SeverityBadge severity={severity} />}
                            </View>
                        </View>
                        <View style={styles.divider} />

                        {/* SLA */}
                        <View style={styles.detailRow}>
                            <Text style={styles.label}>Estimated Resolution</Text>
                            <Text style={styles.value}>{estimatedDays}</Text>
                        </View>
                        <View style={styles.divider} />

                        {/* Timestamp */}
                        <View style={styles.detailRow}>
                            <Text style={styles.label}>Submitted On</Text>
                            <Text style={styles.valueMeta}>{formattedDate}</Text>
                        </View>

                    </View>

                    {/* 3. Success Animation / Progress Bar */}
                    <View style={styles.progressSection}>
                        <Text style={styles.progressText}>Forwarded to Department</Text>
                        <View style={styles.progressBarBg}>
                            <View style={styles.progressBarFill} />
                        </View>
                    </View>

                    {/* 4. Action Buttons */}
                    <View style={styles.actionSection}>
                        <TouchableOpacity style={styles.primaryButton} onPress={onViewComplaints} activeOpacity={0.8}>
                            <Text style={styles.primaryButtonText}>View My Complaints</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.secondaryButton} onPress={onGoDashboard} activeOpacity={0.6}>
                            <Text style={styles.secondaryButtonText}>Go to Dashboard</Text>
                        </TouchableOpacity>
                    </View>

                </Animated.View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContainer: {
        width: width * 0.85,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
    },
    headerSection: {
        alignItems: 'center',
        marginBottom: 24,
    },
    successIconCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#22C55E',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        elevation: 4,
        shadowColor: '#22C55E',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 4,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 13,
        color: '#64748B',
        textAlign: 'center',
    },
    detailsContainer: {
        width: '100%',
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 20,
    },
    detailRow: {
        marginVertical: 4,
    },
    divider: {
        height: 1,
        backgroundColor: '#E2E8F0',
        marginVertical: 8,
    },
    label: {
        fontSize: 11,
        fontWeight: '600',
        color: '#94A3B8',
        textTransform: 'uppercase',
        marginBottom: 4,
        letterSpacing: 0.5,
    },
    value: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1E293B',
    },
    valueHighlight: {
        fontSize: 16,
        fontWeight: '700',
        color: '#003366',
        letterSpacing: 1,
    },
    valueMeta: {
        fontSize: 13,
        color: '#64748B',
        fontWeight: '500',
    },
    deptRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    progressSection: {
        width: '100%',
        marginBottom: 24,
    },
    progressText: {
        fontSize: 11,
        color: '#22C55E',
        fontWeight: '600',
        marginBottom: 6,
        textAlign: 'center',
    },
    progressBarBg: {
        height: 4,
        backgroundColor: '#E2E8F0',
        borderRadius: 2,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        width: '60%',
        backgroundColor: '#22C55E',
        borderRadius: 2,
    },
    actionSection: {
        width: '100%',
        gap: 12,
    },
    primaryButton: {
        backgroundColor: '#003366',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        elevation: 2,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 15,
    },
    secondaryButton: {
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        backgroundColor: '#FFFFFF',
    },
    secondaryButtonText: {
        color: '#64748B',
        fontWeight: '600',
        fontSize: 15,
    },
});
