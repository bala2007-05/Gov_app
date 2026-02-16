import React, { useContext, useEffect, useState, useRef } from 'react';
import { StyleSheet, Text, View, Dimensions, TouchableOpacity, Alert, Platform, ScrollView } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';
import { ComplaintContext } from '../context/ComplaintContext';
import { translations } from '../utils/translations';
import * as Location from 'expo-location';
import { useIsFocused } from '@react-navigation/native';
import AppHeader from '../components/AppHeader';

export default function HeatmapScreen() {
    const { language } = useContext(AppContext);
    const { complaints } = useContext(ComplaintContext);
    const t = translations[language];
    const isFocused = useIsFocused();
    const mapRef = useRef(null);

    // State
    const [userLocation, setUserLocation] = useState(null);
    const [permissionGranted, setPermissionGranted] = useState(false);
    const [isTracking, setIsTracking] = useState(false);

    // Filter State
    const [selectedDepartment, setSelectedDepartment] = useState("All");
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const departments = [
        "All",
        "Water Supply",
        "Sanitation",
        "Roads",
        "Electrical",
        "Drainage",
        "Health",
        "Traffic"
    ];

    useEffect(() => {
        let subscription = null;

        const startLocationTracking = async () => {
            try {
                // 1. Request Permission
                let { status } = await Location.requestForegroundPermissionsAsync();

                if (status !== 'granted') {
                    setPermissionGranted(false);
                    return;
                }

                setPermissionGranted(true);

                // 2. Get Initial Position
                let location = await Location.getCurrentPositionAsync({});
                setUserLocation({
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude
                });

                // Center map initial only if we don't have a location yet
                if (mapRef.current && !userLocation) {
                    mapRef.current.animateToRegion({
                        latitude: location.coords.latitude,
                        longitude: location.coords.longitude,
                        latitudeDelta: 0.05,
                        longitudeDelta: 0.05,
                    }, 1000);
                }

                // 3. Start Watching Position
                subscription = await Location.watchPositionAsync(
                    {
                        accuracy: Location.Accuracy.High,
                        timeInterval: 5000,
                        distanceInterval: 5,
                    },
                    (newLocation) => {
                        const { latitude, longitude } = newLocation.coords;
                        setUserLocation({ latitude, longitude });
                        setIsTracking(true);
                    }
                );

            } catch (error) {
                console.log("Location Error:", error);
            }
        };

        if (isFocused) {
            startLocationTracking();
        }

        // Cleanup
        return () => {
            if (subscription) {
                subscription.remove();
            }
        };
    }, [isFocused]);

    // Auto refresh simulation
    useEffect(() => {
        const interval = setInterval(() => {
            setRefreshTrigger(prev => prev + 1);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleRecenter = () => {
        if (userLocation && mapRef.current) {
            mapRef.current.animateToRegion({
                latitude: userLocation.latitude,
                longitude: userLocation.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
            }, 800);
        } else {
            Alert.alert("Location Unavailable", "Please enable location services.");
        }
    };

    const handleFilterSelect = (dept) => {
        setSelectedDepartment(dept);
    };

    const filteredComplaints = selectedDepartment === "All"
        ? complaints
        : complaints.filter(c => c.department === selectedDepartment);

    return (
        <SafeAreaView style={styles.container} edges={['right', 'left']}>
            <AppHeader
                title={t.risk_heatmap || "City Risk Map"}
                subtitle="Live Monitoring"
                showBack={true}
            />

            <View style={styles.mapContainer}>
                <MapView
                    ref={mapRef}
                    provider={PROVIDER_GOOGLE}
                    style={styles.map}
                    initialRegion={{
                        latitude: 11.1271,
                        longitude: 78.6569,
                        latitudeDelta: 4.5,
                        longitudeDelta: 4.5,
                    }}
                >
                    {/* User Marker */}
                    {userLocation && (
                        <Marker
                            coordinate={userLocation}
                            title="You are here"
                            zIndex={999}
                        >
                            <View style={styles.userMarkerContainer}>
                                <View style={styles.userMarkerDot} />
                                <View style={styles.userMarkerPulse} />
                            </View>
                        </Marker>
                    )}

                    {/* Complaint Markers */}
                    {filteredComplaints.filter(c => c.location).map((complaint) => (
                        <Marker
                            key={complaint.id}
                            coordinate={{
                                latitude: complaint.location.latitude,
                                longitude: complaint.location.longitude
                            }}
                            title={complaint.department}
                            description={complaint.description}
                        >
                            <View style={[styles.markerBase,
                            complaint.severity === 'High' || complaint.severity === 'Critical' ? styles.markerRed :
                                complaint.severity === 'Medium' ? styles.markerOrange : styles.markerGreen
                            ]}>
                                <MaterialCommunityIcons
                                    name={complaint.severity === 'High' || complaint.severity === 'Critical' ? "fire" : "alert"}
                                    size={14}
                                    color="#FFF"
                                />
                            </View>
                        </Marker>
                    ))}
                </MapView>

                {/* Interactive Filter Scroll */}
                <View style={styles.filterWrapper}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.filterContainer}
                    >
                        {departments.map((dept) => (
                            <TouchableOpacity
                                key={dept}
                                style={[
                                    styles.filterChip,
                                    selectedDepartment === dept && styles.filterChipActive
                                ]}
                                onPress={() => handleFilterSelect(dept)}
                                activeOpacity={0.8}
                            >
                                <Text style={[
                                    styles.filterText,
                                    selectedDepartment === dept && styles.filterTextActive
                                ]}>{dept}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Reset Button (only if filtered) */}
                {selectedDepartment !== "All" && (
                    <TouchableOpacity
                        style={styles.resetButton}
                        onPress={() => setSelectedDepartment("All")}
                    >
                        <MaterialCommunityIcons name="refresh" size={16} color="#FFF" />
                        <Text style={styles.resetText}>Reset</Text>
                    </TouchableOpacity>
                )}

                {/* Professional Legend Overlay (Top Left) */}
                <View style={styles.legendOverlay}>
                    <Text style={styles.legendTitle}>SEVERITY</Text>
                    <View style={styles.legendRow}>
                        <View style={[styles.legendDot, styles.bgRed]} />
                        <Text style={styles.legendLabel}>{t.critical}</Text>
                    </View>
                    <View style={styles.legendRow}>
                        <View style={[styles.legendDot, styles.bgOrange]} />
                        <Text style={styles.legendLabel}>High</Text>
                    </View>
                    <View style={styles.legendRow}>
                        <View style={[styles.legendDot, styles.bgGreen]} />
                        <Text style={styles.legendLabel}>Normal</Text>
                    </View>
                    <View style={[styles.legendRow, { marginTop: 4, paddingTop: 4, borderTopWidth: 1, borderColor: '#E2E8F0' }]}>
                        <View style={[styles.legendDot, { backgroundColor: '#3B82F6', borderRadius: 4 }]} />
                        <Text style={styles.legendLabel}>You</Text>
                    </View>
                </View>

                {/* My Location Floating Button */}
                <TouchableOpacity
                    style={styles.myLocationButton}
                    onPress={handleRecenter}
                    activeOpacity={0.9}
                >
                    <Ionicons name="location" size={24} color="#FFFFFF" />
                </TouchableOpacity>

            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F1F5F9',
    },
    liveBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        backgroundColor: '#F0FDF4',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#BBF7D0',
    },
    liveBadgeError: {
        backgroundColor: '#FEF2F2',
        borderColor: '#FECACA',
    },
    liveDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#22C55E',
        marginRight: 6,
    },
    liveText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#15803D',
        letterSpacing: 0.5,
    },
    mapContainer: {
        flex: 1,
        position: 'relative',
    },
    map: {
        width: Dimensions.get('window').width,
        height: '100%',
    },
    userMarkerContainer: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
    userMarkerDot: {
        width: 16,
        height: 16,
        backgroundColor: '#3B82F6',
        borderRadius: 8,
        borderWidth: 3,
        borderColor: '#FFFFFF',
        zIndex: 2,
    },
    userMarkerPulse: {
        position: 'absolute',
        width: 48,
        height: 48,
        backgroundColor: 'rgba(59, 130, 246, 0.3)',
        borderRadius: 24,
        zIndex: 1,
    },
    filterWrapper: {
        position: 'absolute',
        top: 16,
        left: 0,
        right: 0,
        height: 50,
    },
    filterContainer: {
        paddingHorizontal: 16,
        gap: 8,
        alignItems: 'center',
    },
    filterChip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 2,
    },
    filterChipActive: {
        backgroundColor: '#003366',
        borderColor: '#003366',
    },
    filterText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#475569',
    },
    filterTextActive: {
        color: '#FFFFFF',
    },
    resetButton: {
        position: 'absolute',
        top: 70,
        right: 16,
        backgroundColor: '#64748B',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        elevation: 3,
        gap: 4,
    },
    resetText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '600',
    },
    legendOverlay: {
        position: 'absolute',
        top: 80,
        left: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        padding: 12,
        borderRadius: 12,
        elevation: 4,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        minWidth: 110,
    },
    legendTitle: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
        marginBottom: 8,
        letterSpacing: 1,
    },
    legendRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    legendDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 8,
    },
    legendLabel: {
        fontSize: 11,
        fontWeight: '600',
        color: '#334155',
    },
    bgRed: { backgroundColor: '#EF4444' },
    bgOrange: { backgroundColor: '#F97316' },
    bgGreen: { backgroundColor: '#22C55E' },

    myLocationButton: {
        position: 'absolute',
        bottom: 30,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#003366',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 6,
        shadowColor: '#003366',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        zIndex: 20,
    },
    markerBase: {
        width: 30,
        height: 30,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#FFF',
        elevation: 4,
    },
    markerRed: { backgroundColor: '#EF4444' },
    markerOrange: { backgroundColor: '#F97316' },
    markerGreen: { backgroundColor: '#22C55E' },
});
