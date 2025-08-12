import React from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet
} from 'react-native';
import CountryPicker, { CountryCode, Country } from 'react-native-country-picker-modal';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface Props {
  phone: string;
  setPhone: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  showPassword: boolean;
  togglePasswordVisibility: () => void;
  loading: boolean;
  handleLogin: () => void;
  countryCode: CountryCode;
  callingCode: string;
  pickerVisible: boolean;
  setPickerVisible: (v: boolean) => void;
  onSelectCountry: (country: Country) => void;
  goToForgot: () => void;
  goToRegister: () => void;
}

export default function LoginView(props: Props) {
  const {
    phone, setPhone,
    password, setPassword,
    showPassword, togglePasswordVisibility,
    loading, handleLogin,
    countryCode, callingCode,
    pickerVisible, setPickerVisible,
    onSelectCountry,
    goToForgot, goToRegister
  } = props;

  return (
    <View style={styles.container}>
      <Text style={styles.brandTitle}>Handshake</Text>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Login to continue using this app</Text>
      </View>

      <Text style={styles.label}>Phone</Text>
      <View style={styles.phoneInputWrapper}>
        <TouchableOpacity style={styles.phonePrefix} onPress={() => setPickerVisible(true)}>
          <Text style={styles.callingCode}>+{callingCode}</Text>
        </TouchableOpacity>
        <CountryPicker
          countryCode={countryCode}
          withCallingCode
          withFilter
          withFlag={false}
          withFlagButton={false}
          renderFlagButton={() => null}
          withCloseButton
          visible={pickerVisible}
          onSelect={onSelectCountry}
          onClose={() => setPickerVisible(false)}
        />
        <View style={styles.separator} />
        <TextInput
          style={styles.input}
          placeholder="Enter your Phone number"
          placeholderTextColor="#6B7280"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      <Text style={styles.label}>Password</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Enter password"
          placeholderTextColor="#6B7280"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={togglePasswordVisibility}>
          <Ionicons
            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
            size={24}
            color="#1E3A8A"
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.forgotPassword} onPress={goToForgot}>
        <Text style={styles.forgotText}>Forgot password ?</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.loginText}>
          {loading ? 'Connexion...' : 'Login'}
        </Text>
      </TouchableOpacity>

      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>Don’t have an account ? </Text>
        <TouchableOpacity onPress={goToRegister}>
          <Text style={styles.registerLink}>Register</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footerWrapper}>
        <Text style={styles.footerText}>
          By continuing, you accept the User agreement and Privacy Policy
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  brandTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 35,
    alignSelf: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    padding: 20,
    justifyContent: 'center',
    paddingTop: 50,
  },
  headerContainer: {
    width: '90%',
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1E3A8A' },
  subtitle: { fontSize: 14, color: '#6B7280', marginVertical: 10 },
  label: {
    width: '90%',
    alignSelf: 'center',
    textAlign: 'left',
    fontSize: 14,
    color: '#1E3A8A',
    fontWeight: 'bold',
    marginTop: 10,
  },
  phoneInputWrapper: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F0FE',
    borderColor: '#2563EB',
    borderWidth: 1,
    borderRadius: 50,
    height: 50,
    paddingHorizontal: 15,
    marginVertical: 10,
  },
  phonePrefix: { justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  callingCode: { fontSize: 16, fontWeight: '500', color: '#111827' },
  separator: { width: 1, height: '60%', backgroundColor: '#D1D5DB', marginHorizontal: 10 },
  input: { flex: 1, fontSize: 16, color: '#111827' },
  passwordContainer: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F0FE',
    borderColor: '#2563EB',
    borderWidth: 1,
    borderRadius: 50,
    height: 50,
    paddingHorizontal: 15,
    marginVertical: 10,
  },
  passwordInput: { flex: 1, fontSize: 16, color: '#111827' },
  forgotPassword: {
    width: '90%',
    alignSelf: 'center',
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  forgotText: { color: '#6B7280', fontSize: 14 },
  loginButton: {
    width: '90%',
    alignSelf: 'center',
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 20,
  },
  loginText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  registerContainer: { flexDirection: 'row', marginVertical: 10 },
  registerText: { color: '#6B7280' },
  registerLink: { color: '#2563EB', fontWeight: 'bold' },
  footerWrapper: {
    position: 'absolute',
    bottom: 20,
    width: '100%',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#AAA',
    textAlign: 'center',
  },

});
