import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, Alert, ScrollView, StatusBar, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen({ navigation }) {
    const [mobileNumber, setMobileNumber] = useState('');

    const handleSendOTP = () => {
        if (mobileNumber.length !== 10) {
            Alert.alert('Error', 'Enter valid 10-digit mobile number');
            return;
        }
        // Navigate to OTP Screen
        navigation.navigate('OTP', { mobileNumber });
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F2F4F7" translucent={true} />
            <View style={styles.keyboardView}>
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Logo Section */}
                    <View style={styles.headerSection}>
                        <Image
                            source={require('../assets/tn_logo.png')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                        <Text style={styles.englishTitle}>
                            Tamil Nadu Public Grievance Portal
                        </Text>
                        <Text style={styles.tamilTitle}>
                            தமிழ்நாடு பொதுமக்கள் குறைதீர் மையம்
                        </Text>
                        <Text style={styles.tagline}>
                            Your Voice. Our Responsibility.
                        </Text>
                    </View>

                    {/* Login Card */}
                    <View style={styles.card}>
                        <TextInput
                            style={styles.input}
                            placeholder="Mobile Number"
                            placeholderTextColor="#999999"
                            keyboardType="numeric"
                            maxLength={10}
                            value={mobileNumber}
                            onChangeText={setMobileNumber}
                        />

                        <TouchableOpacity
                            style={styles.button}
                            onPress={handleSendOTP}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.buttonText}>Send OTP</Text>
                        </TouchableOpacity>

                        <View style={styles.divider} />

                        <View style={styles.linksContainer}>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => navigation.navigate('Register')}
                            >
                                <Text style={styles.linkText}>New User? Register</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => navigation.navigate('Help')}
                            >
                                <Text style={styles.linkText}>Help & Support</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Helpline Section */}
                    <View style={styles.helplineSection}>
                        <Text style={styles.helplineLabel}>HELPLINE NUMBER</Text>
                        <Text style={styles.helplineNumber}>1100</Text>
                    </View>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <Text style={styles.footerText}>© 2024 Tamil Nadu Government</Text>
                        <Text style={styles.footerLinkText}>Privacy Policy | Terms of Use</Text>
                    </View>

                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F4F7',
    },
    keyboardView: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
        paddingBottom: 40,
    },
    headerSection: {
        alignItems: 'center',
        paddingTop: 30,
        paddingHorizontal: 20,
    },
    logo: {
        width: 120,
        height: 120,
        marginBottom: 10,
    },
    englishTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#003366',
        textAlign: 'center',
        marginBottom: 8,
    },
    tamilTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#800000',
        textAlign: 'center',
        marginBottom: 8,
    },
    tagline: {
        fontSize: 14,
        color: '#555555',
        textAlign: 'center',
        fontStyle: 'italic',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        marginHorizontal: 20,
        marginTop: 20,
        padding: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: '#000000',
        backgroundColor: '#FFFFFF',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#003366',
        borderRadius: 14,
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    divider: {
        height: 1,
        backgroundColor: '#E5E5E5',
        marginVertical: 20,
    },
    linksContainer: {
        alignItems: 'center',
        gap: 16,
    },
    linkText: {
        fontSize: 15,
        color: '#003366',
        fontWeight: '500',
        textDecorationLine: 'underline',
    },
    helplineSection: {
        alignItems: 'center',
        marginTop: 40,
        marginBottom: 30,
    },
    helplineLabel: {
        fontSize: 14,
        color: '#666666',
        fontWeight: '600',
        marginBottom: 4,
        letterSpacing: 1,
    },
    helplineNumber: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#003366',
    },
    footer: {
        alignItems: 'center',
        marginTop: 'auto',
        paddingBottom: 20,
        gap: 8,
    },
    footerText: {
        fontSize: 12,
        color: '#888888',
    },
    footerLinkText: {
        fontSize: 12,
        color: '#003366',
        fontWeight: '500',
    },
});
