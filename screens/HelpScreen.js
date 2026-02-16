import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, StatusBar, Platform, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppHeader from '../components/AppHeader';

export default function HelpScreen({ navigation }) {
    const handleCall = () => {
        Linking.openURL('tel:1100');
    };

    const handleEmail = () => {
        Linking.openURL('mailto:cmhelpline@tn.gov.in');
    };

    return (
        <SafeAreaView style={styles.container}>
            <AppHeader
                title="Help & Support"
                subtitle="Assistance & FAQs"
                showBack={true}
            />
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                <View style={styles.card}>
                    <Text style={styles.sectionHeader}>Contact Us</Text>

                    <View style={styles.infoRow}>
                        <Text style={styles.label}>Helpline Number:</Text>
                        <TouchableOpacity onPress={handleCall} activeOpacity={0.8}>
                            <Text style={styles.highlightText}>1100</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Text style={styles.label}>Support Email:</Text>
                        <TouchableOpacity onPress={handleEmail} activeOpacity={0.8}>
                            <Text style={styles.linkText}>support@tn.gov.in</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Text style={styles.label}>Working Hours:</Text>
                        <View>
                            <Text style={styles.valueText}>Monday – Friday</Text>
                            <Text style={styles.valueText}>9:00 AM – 5:00 PM</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionHeader}>Frequently Asked Questions</Text>

                    <View style={styles.faqItem}>
                        <Text style={styles.question}>Q: How to file a complaint?</Text>
                        <Text style={styles.tamilQuestion}>கே: குறைதீர் மனு பதிவு செய்வது எப்படி?</Text>
                        <Text style={styles.answer}>A: Register with your mobile number, login, and click on "New Complaint". Fill in the details and submit.</Text>
                        <Text style={styles.tamilAnswer}>பதில்: உங்கள் மொபைல் எண்ணைப் பயன்படுத்தி பதிவு செய்து, உள்நுழைந்து "புதிய குறைதீர்" என்பதைத் தேர்வு செய்து விவரங்களை நிரப்பி சமர்ப்பிக்கவும்.</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.faqItem}>
                        <Text style={styles.question}>Q: How to track a complaint?</Text>
                        <Text style={styles.tamilQuestion}>கே: குறைதீர் மனுவின் நிலையை எவ்வாறு பார்க்கலாம்?</Text>
                        <Text style={styles.answer}>A: Login to your dashboard and view the status of your submitted grievances.</Text>
                        <Text style={styles.tamilAnswer}>பதில்: உங்கள் டாஷ்போர்டில் உள்நுழைந்து, சமர்ப்பிக்கப்பட்ட குறைகளின் நிலையைப் பார்க்கவும்.</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.faqItem}>
                        <Text style={styles.question}>Q: How long does resolution take?</Text>
                        <Text style={styles.tamilQuestion}>கே: குறைதீர் தீர்விற்கு எவ்வளவு நாட்கள் ஆகும்?</Text>
                        <Text style={styles.answer}>A: Most complaints are resolved within 15-30 days depending on the department.</Text>
                        <Text style={styles.tamilAnswer}>பதில்: பெரும்பாலான குறைதீர் மனுக்கள் துறைப்பொறுத்து 15-30 நாட்களுக்குள் தீர்க்கப்படும்.</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.8}
                >
                    <Text style={styles.backButtonText}>Go Back</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F1F5F9',
    },
    scrollContent: {
        paddingBottom: 40,
        paddingTop: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#003366',
        textAlign: 'center',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#800000',
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        padding: 20,
        marginHorizontal: 20,
        marginBottom: 20,
    },
    sectionHeader: {
        fontSize: 18,
        fontWeight: '700',
        color: '#003366',
        marginBottom: 16,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#64748B',
        flex: 1,
    },
    highlightText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#003366',
    },
    linkText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#003366',
        textDecorationLine: 'underline',
    },
    valueText: {
        fontSize: 14,
        color: '#0F172A',
        textAlign: 'right',
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#E2E8F0',
        marginVertical: 12,
    },
    faqItem: {
        marginBottom: 4,
    },
    question: {
        fontSize: 15,
        fontWeight: '700',
        color: '#334155',
        marginBottom: 4,
    },
    tamilQuestion: {
        fontSize: 15,
        fontWeight: '600',
        color: '#800000',
        marginTop: 4,
    },
    answer: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 20,
    },
    tamilAnswer: {
        fontSize: 15,
        color: '#475569',
        marginTop: 4,
        lineHeight: 20,
    },
    backButton: {
        marginHorizontal: 20,
        backgroundColor: '#003366',
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
    },
    backButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    }
});
