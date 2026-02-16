import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, Animated, StatusBar, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function AppHeader({
    title = "TN Smart Governance",
    subtitle,
    showBack = false,
    showNotification = false,
    userName
}) {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    // Animation for text fade-in
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 350,
            useNativeDriver: true,
        }).start();
    }, [title]); // Re-animate if title changes

    const isHome = !showBack;
    const headerHeight = isHome ? (Platform.OS === 'ios' ? 160 : 140) : (Platform.OS === 'ios' ? 130 : 110);

    return (
        <View style={styles.headerWrapper}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent={true} />
            <LinearGradient
                colors={['#003366', '#0055A4']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.gradientContainer, { height: headerHeight, paddingTop: insets.top + (isHome ? 10 : 0) }]}
            >
                <View style={[styles.contentRow, !isHome && { alignItems: 'center' }]}>

                    {/* Left Section: Titles & Greeting */}
                    <View style={styles.leftSection}>
                        {showBack ? (
                            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                                <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
                            </TouchableOpacity>
                        ) : (
                            <Text style={styles.topLabel}>TAMIL NADU GOVERNMENT</Text>
                        )}

                        <Animated.View style={{ opacity: fadeAnim }}>
                            <Text style={[styles.mainTitle, !isHome && { fontSize: 20 }]}>{title}</Text>
                            {/* Logic for Subtitle: Preference for explicit subtitle, then fallback to userName if Home */}
                            {subtitle ? (
                                <Text style={styles.subtitleText}>{subtitle}</Text>
                            ) : userName ? (
                                <Text style={styles.greetingText}>Welcome back, {userName}</Text>
                            ) : null}
                        </Animated.View>
                    </View>

                    {/* Right Section: Logo & Actions */}
                    <View style={styles.rightSection}>
                        <View style={styles.actionsContainer}>
                            {showNotification && (
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('Alerts')}
                                    style={styles.iconButton}
                                >
                                    <Ionicons name="notifications-outline" size={24} color="#FFFFFF" />
                                    {/* Optional Badge Logic could be passed as prop if needed */}
                                </TouchableOpacity>
                            )}

                            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                                <View style={styles.logoContainer}>
                                    <Image
                                        source={require('../assets/tn_logo.png')}
                                        style={styles.logo}
                                        resizeMode="contain"
                                    />
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    headerWrapper: {
        marginBottom: 16,
        backgroundColor: '#F8FAFC', // Match screen background behind corners
        zIndex: 100,
        elevation: 8,
        shadowColor: '#003366',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
    },
    gradientContainer: {
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
        paddingHorizontal: 20,
        paddingBottom: 24,
        justifyContent: 'flex-end',
    },
    contentRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    leftSection: {
        flex: 1,
        paddingRight: 16,
        justifyContent: 'flex-end',
    },
    backButton: {
        marginBottom: 8,
        width: 32,
    },
    topLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: 'rgba(255, 255, 255, 0.8)',
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    mainTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#FFFFFF',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    greetingText: {
        fontSize: 14,
        fontWeight: '500',
        color: 'rgba(255, 255, 255, 0.9)',
    },
    subtitleText: {
        fontSize: 13,
        fontWeight: '500',
        color: 'rgba(255, 255, 255, 0.85)',
    },
    rightSection: {
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginBottom: 4,
    },
    actionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconButton: {
        padding: 6,
    },
    logoContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    logo: {
        width: 24,
        height: 24,
    },
});
