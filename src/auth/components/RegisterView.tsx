import React from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView
} from 'react-native';
import CountryPicker, { Country, CountryCode } from 'react-native-country-picker-modal';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface Props {
    username: string;
    phone: string;
    password: string;
    confirmPassword: string;
    countryCode: CountryCode;
    callingCode: string;
    countryPickerVisible: boolean;
    showPassword: boolean;
    showConfirmPassword: boolean;

    setUsername: (v: string) => void;
    setPhone: (v: string) => void;
    setPassword: (v: string) => void;
    setConfirmPassword: (v: string) => void;
    onSelectCountry: (c: Country) => void;
    setCountryPickerVisible: (v: boolean) => void;
    togglePasswordVisibility: (target: 'main' | 'confirm') => void;
    handleRegister: () => void;
    goBack: () => void;
}

export default function RegisterView({
    username, phone, password, confirmPassword,
    countryCode, callingCode, countryPickerVisible,
    showPassword, showConfirmPassword,

    setUsername, setPhone, setPassword, setConfirmPassword,
    onSelectCountry, setCountryPickerVisible,
    togglePasswordVisibility, handleRegister, goBack
}: Props) {
    return (
        <ScrollView style={styles.wrapper} contentContainerStyle={{ paddingBottom: 40 }}>
            <TouchableOpacity style={styles.back} onPress={goBack}>
                <Ionicons name="arrow-back" size={24} color="#1E3A8A" />
            </TouchableOpacity>
            <Text style={styles.titleHeader}>Handshake</Text>
            <Text style={styles.title}>Register</Text>
            <Text style={styles.subtitle}>Enter Your Personal Information</Text>

            <Text style={styles.label}>Username</Text>
            <View style={styles.inputWrapper}>
                <TextInput
                    placeholder="Enter your name"
                    placeholderTextColor="#888"
                    style={styles.input}
                    value={username}
                    onChangeText={setUsername}
                />
            </View>

            <Text style={styles.label}>Phone</Text>
            {/* Champ Phone */}
            <View style={styles.inputWrapper}>
                <TouchableOpacity
                    style={styles.phonePrefix}
                    onPress={() => setCountryPickerVisible(true)}
                >
                    <Text style={styles.callingCode}>+{callingCode}</Text>
                </TouchableOpacity>

                <TextInput
                    placeholder="Enter your phone number"
                    placeholderTextColor="#888"
                    style={[styles.input, { flex: 1 }]}
                    keyboardType="phone-pad"
                    value={phone}
                    onChangeText={setPhone}
                />
            </View>

            {}
            <CountryPicker
                countryCode={countryCode}
                withCallingCode
                withFilter
                withFlag={false}         
                withFlagButton={false}  
                renderFlagButton={() => null}
                visible={countryPickerVisible}
                onSelect={onSelectCountry}
                onClose={() => setCountryPickerVisible(false)}
            />

            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrapper}>
                <TextInput
                    placeholder="Enter your password"
                    placeholderTextColor="#888"
                    secureTextEntry={!showPassword}
                    style={[styles.input, { flex: 1 }]}
                    value={password}
                    onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => togglePasswordVisibility('main')}>
                    <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={24} color="#1E3A8A" />
                </TouchableOpacity>
            </View>

            <Text style={styles.label}>Confirm Password</Text>
            <View style={styles.inputWrapper}>
                <TextInput
                    placeholder="Enter confirm password"
                    placeholderTextColor="#888"
                    secureTextEntry={!showConfirmPassword}
                    style={[styles.input, { flex: 1 }]}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                />
                <TouchableOpacity onPress={() => togglePasswordVisibility('confirm')}>
                    <Ionicons name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'} size={24} color="#1E3A8A" />
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.button} onPress={handleRegister}>
                <Text style={styles.buttonText}>Register</Text>
            </TouchableOpacity>

            <Text style={styles.terms}>
                By continuing, you accept the User agreement and Privacy Policy
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingTop: 50
    },
    back: {
        marginBottom: 20,
        alignSelf: 'flex-start'
    },
    titleHeader: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#005fa3',
        alignSelf: 'center',
        marginBottom: 30
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 4
    },
    subtitle: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 20
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 6
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0F9FF',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 25,
        paddingHorizontal: 15,
        height: 50,
        marginBottom: 20
    },
    input: {
        height: 50,
        fontSize: 16,
        color: '#111827'
    },
    phonePrefix: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 10
    },
    callingCode: {
        fontSize: 16,
        fontWeight: '500',
        color: '#111827',
        marginRight: 5
    },
    button: {
        backgroundColor: '#2563EB',
        borderRadius: 25,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10
    },
    buttonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold'
    },
    terms: {
        fontSize: 9,
        color: '#888',
        textAlign: 'center',
        marginTop: 30
    }
});
