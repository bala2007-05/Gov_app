import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, SafeAreaView, StatusBar, Platform } from 'react-native';

const MOCK_OTP = "1234";

export default function OTPScreen({ route, navigation }) {
    const { mobileNumber } = route.params;
    const [otp, setOtp] = useState('');

    const handleVerify = () => {
        if (otp === MOCK_OTP) {
            navigation.replace('Dashboard');
        } else {
            Alert.alert('Invalid OTP', 'Please enter correct OTP (1234)');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F1F5F9" />
            <View style={styles.content}>
                <Text style={styles.title}>OTP Verification</Text>
                <Text style={styles.subtitle}>Enter the code sent to +91 {mobileNumber}</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Enter 4-digit OTP"
                    placeholderTextColor="#94A3B8"
                    keyboardType="number-pad"
                    maxLength={4}
                    value={otp}
                    onChangeText={setOtp}
                    autoFocus={true}
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleVerify}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>Verify & Proceed</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.8}
                    style={styles.resendLink}
                >
                    <Text style={styles.linkText}>Change Mobile Number</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F1F5F9',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    content: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#003366',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#64748B',
        textAlign: 'center',
        marginBottom: 32,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        padding: 16,
        fontSize: 18,
        color: '#0F172A',
        textAlign: 'center',
        letterSpacing: 8,
        marginBottom: 24,
    },
    button: {
        backgroundColor: '#003366',
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        marginBottom: 16,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    resendLink: {
        alignItems: 'center',
    },
    linkText: {
        color: '#003366',
        fontSize: 14,
        fontWeight: '600',
        textDecorationLine: 'underline',
    }
});
