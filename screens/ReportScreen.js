import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator, Image, Modal, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { detectDepartment } from '../utils/departmentRouting';
import { generateTrackingId } from '../utils/trackingId';
import SeverityBadge from '../components/SeverityBadge';
import AppHeader from '../components/AppHeader';
import { AppContext } from '../context/AppContext';
import { ComplaintContext } from '../context/ComplaintContext';
import { ToastContext } from '../context/ToastContext';
import { translations } from '../utils/translations';

export default function ReportScreen({ navigation }) {
    const { language } = useContext(AppContext);
    const { addComplaint } = useContext(ComplaintContext);
    const { showToast } = useContext(ToastContext);
    const t = translations[language];

    const [description, setDescription] = useState('');
    const [departmentData, setDepartmentData] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [image, setImage] = useState(null);
    const [location, setLocation] = useState(null);
    const [isListening, setIsListening] = useState(false);

    // UI States
    const [modalVisible, setModalVisible] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // AI Analysis
    useEffect(() => {
        const analyzeText = async () => {
            // ... existing logic
            if (description.length > 5) {
                setIsAnalyzing(true);
                setTimeout(() => {
                    const result = detectDepartment(description);
                    setDepartmentData(result);
                    setIsAnalyzing(false);
                }, 600);
            } else {
                setDepartmentData(null);
            }
        };

        const timer = setTimeout(analyzeText, 500);
        return () => clearTimeout(timer);
    }, [description]);

    const handleCamera = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission Denied', 'Camera permission is required.');
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 0.5,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
            fetchLocation();
        }
    };

    const fetchLocation = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission Denied', 'Location permission is required.');
            return;
        }

        let loc = await Location.getCurrentPositionAsync({});
        setLocation(loc.coords);
    };

    const handleVoiceInput = () => {
        setIsListening(true);
        setTimeout(() => {
            setIsListening(false);
            const mockTexts = {
                en: "There is a large garbage pile near the main road causing bad smell.",
                ta: "சாலையோரத்தில் பெரிய குப்பை மேடு உள்ளது, துர்நாற்றம் வீசுகிறது."
            };
            setDescription(mockTexts[language]);
        }, 2000);
    };

    const confirmSubmit = () => {
        if (!description || description.length < 10) {
            Alert.alert('Incomplete', 'Please provide a clearer description.');
            return;
        }
        setModalVisible(true);
    };

    const handleSubmit = () => {
        setModalVisible(false);
        setIsSubmitting(true);

        const data = departmentData || detectDepartment(description);
        const trackingID = generateTrackingId();

        const newComplaint = {
            id: trackingID,
            department: data.department,
            severity: data.severity,
            sla: data.sla,
            status: 'Submitted',
            description: description,
            location: location,
            image: image,
            createdAt: new Date().toISOString()
        };

        // Simulate network delay
        setTimeout(() => {
            addComplaint(newComplaint);
            setIsSubmitting(false);
            showToast(t.success_submit);

            Alert.alert(
                t.success_submit,
                `ID: ${trackingID}\n${t.dept}: ${data.department}\n${t.est_res}: ${data.sla}`,
                [
                    {
                        text: t.view_my_complaints,
                        onPress: () => {
                            setDescription('');
                            setImage(null);
                            setLocation(null);
                            setDepartmentData(null);
                            navigation.navigate('My Complaints');
                        }
                    }
                ]
            );
        }, 1500);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'right', 'left']}>
            <AppHeader
                title={t.report_issue || "Report Issue"}
                subtitle="Raise a civic issue"
                showBack={true}
            />

            <ScrollView contentContainerStyle={styles.content}>

                {/* Image Upload */}
                <TouchableOpacity style={styles.uploadCard} activeOpacity={0.8} onPress={handleCamera}>
                    {image ? (
                        <Image source={{ uri: image }} style={styles.previewImage} />
                    ) : (
                        <>
                            <MaterialCommunityIcons name="camera-plus-outline" size={32} color="#64748B" style={{ marginBottom: 8 }} />
                            <Text style={styles.uploadText}>{t.upload_photo}</Text>
                        </>
                    )}
                </TouchableOpacity>

                {/* Location Status */}
                {location && (
                    <View style={styles.locationBadge}>
                        <Ionicons name="location" size={16} color="#003366" />
                        <Text style={styles.locationText}>
                            {t.location_detected}: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                        </Text>
                    </View>
                )}

                {/* Description Input */}
                <Text style={styles.label}>{t.describe_issue}</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.textArea}
                        placeholder="..."
                        value={description}
                        onChangeText={setDescription}
                        multiline={true}
                        textAlignVertical="top"
                        placeholderTextColor="#94A3B8"
                    />
                    <TouchableOpacity style={styles.micButton} onPress={handleVoiceInput}>
                        {isListening ? (
                            <ActivityIndicator color="#EF4444" />
                        ) : (
                            <Ionicons name="mic" size={24} color="#003366" />
                        )}
                    </TouchableOpacity>
                </View>
                {isListening && <Text style={styles.listeningText}>{t.listening}</Text>}

                {/* AI Analysis Result */}
                {isAnalyzing ? (
                    <View style={styles.aiAnalyzing}>
                        <ActivityIndicator size="small" color="#003366" />
                        <Text style={styles.analyzingText}>{t.calculating}</Text>
                    </View>
                ) : departmentData && (
                    <View style={[styles.aiResultCard, { borderLeftColor: getSeverityColor(departmentData.severity) }]}>
                        <View style={styles.aiHeader}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <MaterialCommunityIcons name="robot-outline" size={20} color="#003366" style={{ marginRight: 8 }} />
                                <Text style={styles.aiTitle}>{t.ai_analysis}</Text>
                            </View>
                            <SeverityBadge severity={departmentData.severity} />
                        </View>

                        <View style={styles.aiRow}>
                            <Text style={styles.aiLabel}>{t.dept}:</Text>
                            <Text style={styles.aiValue}>{departmentData.department}</Text>
                        </View>

                        <View style={styles.aiRow}>
                            <Text style={styles.aiLabel}>{t.est_res}:</Text>
                            <Text style={styles.aiValue}>{departmentData.sla}</Text>
                        </View>
                    </View>
                )}

                {/* Submit Button */}
                <TouchableOpacity
                    style={[styles.submitButton, (!description || description.length < 10 || isSubmitting) && styles.disabledButton]}
                    onPress={confirmSubmit}
                    activeOpacity={0.9}
                    disabled={!description || description.length < 10 || isSubmitting}
                >
                    {isSubmitting ? (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <ActivityIndicator color="#FFFFFF" style={{ marginRight: 10 }} />
                            <Text style={styles.submitText}>{t.submitting}</Text>
                        </View>
                    ) : (
                        <Text style={styles.submitText}>{t.submit}</Text>
                    )}
                </TouchableOpacity>

            </ScrollView>

            {/* Confirmation Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>{t.confirm_submit}</Text>
                        <Text style={styles.modalMessage}>{t.confirm_submit_msg}</Text>
                        <View style={styles.modalActions}>
                            <TouchableOpacity style={styles.modalButtonCancel} onPress={() => setModalVisible(false)}>
                                <Text style={styles.modalButtonCancelText}>{t.cancel}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.modalButtonConfirm} onPress={handleSubmit}>
                                <Text style={styles.modalButtonConfirmText}>Confirm</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const getSeverityColor = (severity) => {
    switch (severity) {
        case 'Critical': return '#EF4444';
        case 'High': return '#F97316';
        case 'Medium': return '#EAB308';
        default: return '#22C55E';
    }
};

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
    uploadCard: {
        backgroundColor: '#F1F5F9',
        borderWidth: 2,
        borderColor: '#E2E8F0',
        borderStyle: 'dashed',
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
        marginBottom: 12,
        height: 140,
        justifyContent: 'center',
    },
    previewImage: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
    },
    uploadText: {
        color: '#64748B',
        fontSize: 14,
        fontWeight: '600',
    },
    locationBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E0F2FE',
        padding: 8,
        borderRadius: 8,
        marginBottom: 20,
        justifyContent: 'center',
        gap: 8,
    },
    locationText: {
        color: '#0369A1',
        fontWeight: '600',
        fontSize: 12,
    },
    label: {
        fontSize: 15,
        fontWeight: '700',
        color: '#334155',
        marginBottom: 10,
    },
    inputContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#CBD5E1',
        marginBottom: 8,
        minHeight: 120,
        elevation: 1,
        flexDirection: 'row',
    },
    textArea: {
        flex: 1,
        padding: 16,
        fontSize: 16,
        color: '#0F172A',
        minHeight: 120,
    },
    micButton: {
        padding: 16,
        justifyContent: 'flex-start',
    },
    listeningText: {
        color: '#EF4444',
        fontStyle: 'italic',
        fontSize: 12,
        marginBottom: 20,
        textAlign: 'right',
    },
    aiAnalyzing: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
    },
    analyzingText: {
        marginLeft: 8,
        color: '#64748B',
        fontStyle: 'italic',
    },
    aiResultCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderLeftWidth: 4,
        marginBottom: 24,
        elevation: 2,
    },
    aiHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    aiTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1E293B',
    },
    aiRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    aiLabel: {
        color: '#64748B',
        fontSize: 14,
    },
    aiValue: {
        color: '#0F172A',
        fontWeight: '600',
        fontSize: 14,
    },
    submitButton: {
        backgroundColor: '#003366',
        borderRadius: 14,
        paddingVertical: 18,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        shadowColor: '#003366',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    disabledButton: {
        backgroundColor: '#94A3B8',
        elevation: 0,
    },
    submitText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 24,
        width: '80%',
        elevation: 5,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 8,
    },
    modalMessage: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 24,
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 12,
    },
    modalButtonCancel: {
        paddingVertical: 10,
        paddingHorizontal: 16,
    },
    modalButtonCancelText: {
        color: '#64748B',
        fontWeight: '600',
    },
    modalButtonConfirm: {
        backgroundColor: '#003366',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    modalButtonConfirmText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
});
