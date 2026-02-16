import React, { useContext } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { AppContext } from '../context/AppContext';

export default function Header({ title, subtitle, showLogo = false, showBack = false, rightIcon }) {
    const navigation = useNavigation();

    return (
        <View style={styles.headerContainer}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
            <View style={styles.headerContent}>
                {/* Left Section */}
                <View style={styles.leftSection}>
                    {showBack ? (
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <Ionicons name="arrow-back" size={24} color="#0F172A" />
                        </TouchableOpacity>
                    ) : showLogo ? (
                        <Image
                            source={require('../assets/tn_logo.png')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    ) : null}
                </View>

                {/* Center Section */}
                <View style={styles.centerSection}>
                    <Text style={styles.title}>{title}</Text>
                    {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
                </View>

                {/* Right Section */}
                <View style={styles.rightSection}>
                    {rightIcon ? rightIcon : <View style={{ width: 32 }} />}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    headerContainer: {
        backgroundColor: '#FFFFFF',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 50,
        paddingBottom: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        zIndex: 100,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 44,
    },
    leftSection: {
        zIndex: 1,
    },
    centerSection: {
        position: 'absolute',
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    rightSection: {
        zIndex: 1,
    },
    logo: {
        width: 36,
        height: 36,
        borderRadius: 18,
    },
    backButton: {
        padding: 4,
    },
    title: {
        fontSize: 14,
        fontWeight: '700',
        color: '#0F172A',
        textTransform: 'uppercase',
        letterSpacing: 1.2,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 11,
        color: '#64748B',
        fontWeight: '500',
        marginTop: 2,
        textAlign: 'center',
    },
});
