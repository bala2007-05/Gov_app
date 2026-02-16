import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ScrollView, StatusBar, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TAMIL_NADU_DISTRICTS = [
    "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode",
    "Kallakurichi", "Kancheepuram", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam",
    "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga",
    "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur",
    "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"
];

const MOCK_ADDRESSES = [
    "12, Gandhi Road, Anna Nagar, Chennai",
    "45, North Car Street, Madurai",
    "88, Cross Cut Road, Gandhipuram, Coimbatore",
    "10, Usman Road, T. Nagar, Chennai",
    "23, Omalur Main Road, Salem",
    "5, High Road, Tirunelveli Town",
    "101, Cantonment, Trichy",
    "7, East Coast Road, Thiruvanmiyur, Chennai"
];

export default function RegisterScreen({ navigation }) {
    const [fullName, setFullName] = useState('');
    const [mobile, setMobile] = useState('');

    // District Autocomplete State
    const [district, setDistrict] = useState('');
    const [showDistrictDropdown, setShowDistrictDropdown] = useState(false);
    const [filteredDistricts, setFilteredDistricts] = useState([]);

    // Address Autocomplete State
    const [address, setAddress] = useState('');
    const [showAddressDropdown, setShowAddressDropdown] = useState(false);
    const [filteredAddresses, setFilteredAddresses] = useState([]);

    // Password State
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleDistrictChange = (text) => {
        setDistrict(text);
        if (text.length > 0) {
            const matches = TAMIL_NADU_DISTRICTS.filter(item =>
                item.toLowerCase().includes(text.toLowerCase())
            );
            setFilteredDistricts(matches);
            setShowDistrictDropdown(true);
        } else {
            setShowDistrictDropdown(false);
        }
    };

    const handleDistrictSelect = (item) => {
        setDistrict(item);
        setShowDistrictDropdown(false);
    };

    const handleAddressChange = (text) => {
        setAddress(text);
        if (text.length > 0) {
            const matches = MOCK_ADDRESSES.filter(item =>
                item.toLowerCase().includes(text.toLowerCase())
            );
            setFilteredAddresses(matches);
            setShowAddressDropdown(true);
        } else {
            setShowAddressDropdown(false);
        }
    };

    const handleAddressSelect = (item) => {
        setAddress(item);
        setShowAddressDropdown(false);
    };

    const handleRegister = () => {
        if (!fullName.trim()) return Alert.alert('Missing Field', 'Please enter your Full Name.');
        if (!mobile.trim() || mobile.length !== 10) return Alert.alert('Invalid Mobile', 'Mobile number must be 10 digits.');
        if (!district.trim()) return Alert.alert('Missing Field', 'Please enter your District.');
        if (!address.trim()) return Alert.alert('Missing Field', 'Please enter your Address.');
        if (!password) return Alert.alert('Missing Field', 'Please create a password.');
        if (password !== confirmPassword) return Alert.alert('Password Mismatch', 'Passwords do not match.');

        Alert.alert(
            'Registration Successful',
            'Your account has been created. Please login with your mobile number.',
            [
                { text: 'OK', onPress: () => navigation && navigation.goBack() }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.header}>
                    <Text style={styles.title}>Citizen Registration</Text>
                    <Text style={styles.subtitle}>பொதுமக்கள் பதிவு</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionHeader}>Personal Information</Text>

                    <Text style={styles.label}>Full Name <Text style={styles.required}>*</Text></Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter full name"
                        value={fullName}
                        onChangeText={setFullName}
                    />

                    <Text style={styles.label}>Mobile Number <Text style={styles.required}>*</Text></Text>
                    <TextInput
                        style={styles.input}
                        placeholder="10-digit number"
                        keyboardType="number-pad"
                        maxLength={10}
                        value={mobile}
                        onChangeText={setMobile}
                    />

                    <View style={styles.divider} />

                    <Text style={styles.sectionHeader}>Location Details</Text>

                    {/* District Dropdown Section */}
                    <View style={styles.autocompleteContainer}>
                        <Text style={styles.label}>District <Text style={styles.required}>*</Text></Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Type to search District"
                            value={district}
                            onChangeText={handleDistrictChange}
                            onFocus={() => district.length > 0 && setShowDistrictDropdown(true)}
                        />
                        {showDistrictDropdown && filteredDistricts.length > 0 && (
                            <View style={styles.dropdown}>
                                <ScrollView nestedScrollEnabled={true} keyboardShouldPersistTaps="handled">
                                    {filteredDistricts.map((item) => (
                                        <TouchableOpacity
                                            key={item}
                                            style={styles.dropdownItem}
                                            activeOpacity={0.8}
                                            onPress={() => handleDistrictSelect(item)}
                                        >
                                            <Text style={styles.dropdownText}>{item}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            </View>
                        )}
                    </View>

                    {/* Address Dropdown Section */}
                    <View style={styles.autocompleteContainerAddress}>
                        <Text style={styles.label}>Full Address <Text style={styles.required}>*</Text></Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Door No, Street Name, Landmark"
                            multiline={true}
                            numberOfLines={3}
                            value={address}
                            onChangeText={handleAddressChange}
                        />
                        {showAddressDropdown && filteredAddresses.length > 0 && (
                            <View style={styles.dropdownAddress}>
                                <ScrollView nestedScrollEnabled={true} keyboardShouldPersistTaps="handled">
                                    {filteredAddresses.map((item) => (
                                        <TouchableOpacity
                                            key={item}
                                            style={styles.dropdownItem}
                                            activeOpacity={0.8}
                                            onPress={() => handleAddressSelect(item)}
                                        >
                                            <Text style={styles.dropdownText}>{item}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            </View>
                        )}
                    </View>

                    <View style={styles.divider} />

                    <Text style={styles.sectionHeader}>Account Security</Text>

                    {/* Password Field */}
                    <Text style={styles.label}>Create Password <Text style={styles.required}>*</Text></Text>
                    <View style={styles.passwordContainer}>
                        <TextInput
                            style={styles.passwordInput}
                            placeholder="Enter password"
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={setPassword}
                        />
                        <TouchableOpacity
                            style={styles.eyeIcon}
                            activeOpacity={0.8}
                            onPress={() => setShowPassword(!showPassword)}
                        >
                            <Text style={styles.eyeText}>{showPassword ? "Hide" : "Show"}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Confirm Password Field */}
                    <Text style={styles.label}>Confirm Password <Text style={styles.required}>*</Text></Text>
                    <View style={styles.passwordContainer}>
                        <TextInput
                            style={styles.passwordInput}
                            placeholder="Re-enter password"
                            secureTextEntry={!showConfirmPassword}
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                        />
                        <TouchableOpacity
                            style={styles.eyeIcon}
                            activeOpacity={0.8}
                            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                            <Text style={styles.eyeText}>{showConfirmPassword ? "Hide" : "Show"}</Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={styles.button}
                        activeOpacity={0.8}
                        onPress={handleRegister}
                    >
                        <Text style={styles.buttonText}>Register Now</Text>
                    </TouchableOpacity>
                </View>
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
    },
    header: {
        alignItems: 'center',
        marginTop: 20,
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
        padding: 24,
        width: '90%',
        maxWidth: 500,
        alignSelf: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    sectionHeader: {
        fontSize: 18,
        fontWeight: '700',
        color: '#003366',
        marginBottom: 16,
        marginTop: 8,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#334155',
        marginBottom: 6,
        marginLeft: 2,
    },
    required: {
        color: '#DC2626',
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        color: '#0F172A',
        marginBottom: 16,
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    divider: {
        height: 1,
        backgroundColor: '#E2E8F0',
        marginVertical: 10,
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#003366',
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 10,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    // Autocomplete Styles
    autocompleteContainer: {
        zIndex: 20,
        position: 'relative',
    },
    autocompleteContainerAddress: {
        zIndex: 10,
        position: 'relative',
    },
    dropdown: {
        position: 'absolute',
        top: 75,
        left: 0,
        right: 0,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        maxHeight: 150,
        zIndex: 1000,
        elevation: Platform.OS === 'android' ? 5 : 0,
    },
    dropdownAddress: {
        position: 'absolute',
        top: 135,
        left: 0,
        right: 0,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        maxHeight: 150,
        zIndex: 1000,
        elevation: Platform.OS === 'android' ? 5 : 0,
    },
    dropdownItem: {
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    dropdownText: {
        fontSize: 14,
        color: '#334155',
    },
    // Password Box Styles
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        marginBottom: 16,
        paddingHorizontal: 12,
    },
    passwordInput: {
        flex: 1,
        paddingVertical: 12,
        fontSize: 16,
        color: '#0F172A',
    },
    eyeIcon: {
        padding: 5,
    },
    eyeText: {
        color: '#003366',
        fontSize: 12,
        fontWeight: '600',
    }
});
