import React, { useContext, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Alert, TouchableOpacity, Modal, TextInput, Switch, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';
import { ComplaintContext } from '../context/ComplaintContext';
import { ToastContext } from '../context/ToastContext';
import { translations } from '../utils/translations';
import AppHeader from '../components/AppHeader';

const { width } = Dimensions.get('window');

export default function ProfileScreen({ navigation }) {
    const { language, toggleLanguage } = useContext(AppContext);
    const { stats } = useContext(ComplaintContext);
    const { showToast } = useContext(ToastContext);
    const t = translations[language];

    // ... (rest of state)

    return (
        <SafeAreaView style={styles.container} edges={['right', 'left']}>
            <AppHeader
                title={t.profile || "My Profile"}
                subtitle="Account & Preferences"
                showBack={true}
            />

            <ScrollView contentContainerStyle={styles.content}>

                {/* Profile Header */}
                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        <Text style={styles.avatarText}>{userData.name.charAt(0)}</Text>
                        <View style={styles.verifiedBadge}>
                            <MaterialCommunityIcons name="check-decagram" size={16} color="#FFF" />
                        </View>
                    </View>
                    <Text style={styles.userName}>{userData.name}</Text>
                    <Text style={styles.userMobile}>{userData.mobile}</Text>
                    <View style={[styles.badgePill, { backgroundColor: badgeColor + '15', borderColor: badgeColor }]}>
                        <MaterialCommunityIcons name="shield-star" size={14} color={badgeColor} style={{ marginRight: 6 }} />
                        <Text style={[styles.badgeText, { color: badgeColor }]}>{badge}</Text>
                    </View>
                </View>

                {/* Stats Row */}
                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{stats.filed}</Text>
                        <Text style={styles.statLabel}>{t.total_complaints}</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{stats.active}</Text>
                        <Text style={styles.statLabel}>{t.active}</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{stats.resolved}</Text>
                        <Text style={styles.statLabel}>{t.resolved}</Text>
                    </View>
                </View>

                {/* Settings Menu */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionHeader}>{t.account_settings}</Text>
                    <View style={styles.menuGroup}>
                        <MenuItem
                            icon="account-edit-outline"
                            label={t.edit_profile}
                            onPress={() => setEditProfileVisible(true)}
                        />
                        <View style={styles.menuDivider} />
                        <MenuItem
                            icon="translate"
                            label={t.change_lang}
                            value={language === 'en' ? 'English' : 'தமிழ்'}
                            onPress={() => setLanguageModalVisible(true)}
                        />
                        <View style={styles.menuDivider} />
                        <View style={styles.menuItem}>
                            <View style={styles.menuLeft}>
                                <View style={styles.menuIconBox}>
                                    <MaterialCommunityIcons name="bell-outline" size={20} color="#003366" />
                                </View>
                                <Text style={styles.menuLabel}>{t.notifications}</Text>
                            </View>
                            <Switch
                                value={notificationsEnabled}
                                onValueChange={setNotificationsEnabled}
                                trackColor={{ false: "#CBD5E1", true: "#003366" }}
                                thumbColor={"#FFFFFF"}
                            />
                        </View>
                    </View>
                </View>

                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionHeader}>SUPPORT & LEGAL</Text>
                    <View style={styles.menuGroup}>
                        <MenuItem
                            icon="shield-check-outline"
                            label={t.privacy}
                            onPress={() => setPrivacyVisible(true)}
                        />
                        <View style={styles.menuDivider} />
                        <MenuItem
                            icon="file-document-outline"
                            label={t.terms}
                            onPress={() => setTermsVisible(true)}
                        />
                    </View>
                </View>

                <TouchableOpacity style={styles.logoutButton} onPress={() => setLogoutModalVisible(true)}>
                    <MaterialCommunityIcons name="logout" size={20} color="#EF4444" />
                    <Text style={styles.logoutText}>{t.logout}</Text>
                </TouchableOpacity>

                <Text style={styles.versionText}>TN Civic App v2.5.0</Text>

            </ScrollView>

            {/* --- MODALS --- */}

            {/* Logout Modal */}
            <ConfirmationModal
                visible={logoutModalVisible}
                title={t.logout}
                message="Are you sure you want to securely logout?"
                onCancel={() => setLogoutModalVisible(false)}
                onConfirm={handleLogout}
                confirmText={t.logout}
                isDestructive
            />

            {/* Edit Profile Modal */}
            <Modal animationType="slide" transparent={true} visible={editProfileVisible} onRequestClose={() => setEditProfileVisible(false)}>
                <View style={styles.modalContainer}>
                    <View style={styles.bottomSheetContent}>
                        <View style={styles.modalHeaderRow}>
                            <Text style={styles.modalSheetTitle}>{t.edit_profile}</Text>
                            <TouchableOpacity onPress={() => setEditProfileVisible(false)}>
                                <Ionicons name="close" size={24} color="#64748B" />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>Full Name</Text>
                            <TextInput
                                style={styles.input}
                                value={userData.name}
                                onChangeText={(t) => setUserData({ ...userData, name: t })}
                            />
                        </View>
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>Mobile Number</Text>
                            <TextInput
                                style={styles.input}
                                value={userData.mobile}
                                onChangeText={(t) => setUserData({ ...userData, mobile: t })}
                                keyboardType="phone-pad"
                            />
                        </View>
                        <TouchableOpacity style={styles.primaryButton} onPress={saveProfile}>
                            <Text style={styles.primaryButtonText}>Save Changes</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Language Modal (Bottom Sheet Style) */}
            <Modal animationType="slide" transparent={true} visible={languageModalVisible} onRequestClose={() => setLanguageModalVisible(false)}>
                <View style={styles.modalContainer}>
                    <View style={styles.bottomSheetContent}>
                        <Text style={styles.modalSheetTitle}>{t.change_lang}</Text>
                        <TouchableOpacity style={styles.langOption} onPress={() => { toggleLanguage('en'); setLanguageModalVisible(false); }}>
                            <Text style={[styles.langText, language === 'en' && styles.selectedLang]}>English</Text>
                            {language === 'en' && <Ionicons name="checkmark" size={20} color="#003366" />}
                        </TouchableOpacity>
                        <View style={styles.divider} />
                        <TouchableOpacity style={styles.langOption} onPress={() => { toggleLanguage('ta'); setLanguageModalVisible(false); }}>
                            <Text style={[styles.langText, language === 'ta' && styles.selectedLang]}>தமிழ் (Tamil)</Text>
                            {language === 'ta' && <Ionicons name="checkmark" size={20} color="#003366" />}
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.cancelButton, { marginTop: 20 }]} onPress={() => setLanguageModalVisible(false)}>
                            <Text style={styles.cancelButtonText}>{t.cancel}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Privacy Policy Modal */}
            <InfoModal
                visible={privacyVisible}
                onClose={() => setPrivacyVisible(false)}
                title={t.privacy}
                content="This privacy policy outlines how the Tamil Nadu Smart Governance App collects, uses, and protects your information. We are committed to ensuring your privacy is protected. [Full legal text placeholder...]"
            />

            {/* Terms Modal */}
            <InfoModal
                visible={termsVisible}
                onClose={() => setTermsVisible(false)}
                title={t.terms}
                content="By using this application, you agree to comply with and be bound by the following terms and conditions of use. [Full legal text placeholder...]"
            />

        </SafeAreaView>
    );
}

// Sub-components
const MenuItem = ({ icon, label, value, onPress }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
        <View style={styles.menuLeft}>
            <View style={styles.menuIconBox}>
                <MaterialCommunityIcons name={icon} size={20} color="#003366" />
            </View>
            <Text style={styles.menuLabel}>{label}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {value && <Text style={styles.menuValue}>{value}</Text>}
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
        </View>
    </TouchableOpacity>
);

const ConfirmationModal = ({ visible, title, message, onCancel, onConfirm, confirmText, isDestructive }) => (
    <Modal visible={visible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
            <View style={styles.alertBox}>
                <Text style={styles.alertTitle}>{title}</Text>
                <Text style={styles.alertMessage}>{message}</Text>
                <View style={styles.alertActions}>
                    <TouchableOpacity onPress={onCancel} style={styles.alertBtn}>
                        <Text style={styles.alertBtnText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onConfirm} style={[styles.alertBtn, isDestructive && styles.destructiveBtn]}>
                        <Text style={[styles.alertBtnText, isDestructive && styles.destructiveText]}>{confirmText}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    </Modal>
);

const InfoModal = ({ visible, onClose, title, content }) => (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.fullScreenModal}>
            <View style={styles.fsHeader}>
                <Text style={styles.fsTitle}>{title}</Text>
                <TouchableOpacity onPress={onClose}>
                    <Ionicons name="close" size={28} color="#000" />
                </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={{ padding: 24 }}>
                <Text style={styles.legalText}>{content}</Text>
            </ScrollView>
        </View>
    </Modal>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    content: {
        paddingBottom: 40,
    },
    profileHeader: {
        alignItems: 'center',
        paddingVertical: 32,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderColor: '#E2E8F0',
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatarText: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: '#F1F5F9',
        textAlign: 'center',
        lineHeight: 88,
        fontSize: 36,
        fontWeight: '700',
        color: '#003366',
        borderWidth: 4,
        borderColor: '#FFFFFF',
        overflow: 'hidden',
    },
    verifiedBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#22C55E',
        borderRadius: 12,
        padding: 4,
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    userName: {
        fontSize: 22,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 4,
    },
    userMobile: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 12,
    },
    badgePill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '700',
    },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        marginTop: -20,
        borderRadius: 16,
        paddingVertical: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        zIndex: 10,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 10,
        color: '#64748B',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    statDivider: {
        width: 1,
        backgroundColor: '#E2E8F0',
        height: '60%',
        marginTop: 10,
    },
    sectionContainer: {
        marginTop: 24,
        marginHorizontal: 20,
    },
    sectionHeader: {
        fontSize: 12,
        fontWeight: '700',
        color: '#64748B',
        marginBottom: 12,
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    menuGroup: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        overflow: 'hidden',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    menuDivider: {
        height: 1,
        backgroundColor: '#F1F5F9',
        marginLeft: 56,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuIconBox: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: '#F8FAFC',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    menuLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1E293B',
    },
    menuValue: {
        fontSize: 13,
        color: '#64748B',
        marginRight: 8,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 32,
        marginBottom: 20,
        padding: 16,
    },
    logoutText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#EF4444',
        marginLeft: 8,
    },
    versionText: {
        textAlign: 'center',
        fontSize: 12,
        color: '#94A3B8',
        marginBottom: 40,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    alertBox: {
        width: '80%',
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 24,
        elevation: 5,
    },
    alertTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 8,
    },
    alertMessage: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 24,
    },
    alertActions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 16,
    },
    alertBtnText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#64748B',
    },
    destructiveBtn: {
        // 
    },
    destructiveText: {
        color: '#EF4444',
    },
    // Bottom Sheet Like Modal
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    bottomSheetContent: {
        backgroundColor: '#FFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        paddingBottom: 40,
    },
    modalSheetTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
    },
    modalHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    inputGroup: {
        marginBottom: 16,
    },
    inputLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#64748B',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        padding: 12,
        fontSize: 16,
        color: '#0F172A',
        backgroundColor: '#F8FAFC',
    },
    primaryButton: {
        backgroundColor: '#003366',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 8,
    },
    primaryButtonText: {
        color: '#FFF',
        fontWeight: '700',
        fontSize: 16,
    },
    langOption: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 16,
    },
    langText: {
        fontSize: 16,
        color: '#1E293B',
    },
    selectedLang: {
        color: '#003366',
        fontWeight: '700',
    },
    divider: {
        height: 1,
        backgroundColor: '#E2E8F0',
    },
    cancelButton: {
        alignItems: 'center',
        padding: 12,
    },
    cancelButtonText: {
        color: '#64748B',
        fontWeight: '600',
    },
    // Full Screen Modal
    fullScreenModal: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    fsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderColor: '#E2E8F0',
    },
    fsTitle: {
        fontSize: 18,
        fontWeight: '700',
    },
    legalText: {
        fontSize: 14,
        lineHeight: 22,
        color: '#334155',
    },
});
