import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';
import axios from 'axios';

// on remplace expo-router par react-navigation
import { useNavigation, useRoute } from '@react-navigation/native';

import CountryPicker, { Country, CountryCode } from 'react-native-country-picker-modal';
import Ionicons from 'react-native-vector-icons/Ionicons';



export default function Register() {
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [countryCode, setCountryCode] = useState<CountryCode>('TN');
  const [callingCode, setCallingCode] = useState('216');
  const [countryPickerVisible, setCountryPickerVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ← ici, on récupère role et router
  const navigation = useNavigation<any>();
  const route = useRoute();
  const { role } = (route.params as any) || {};

  const onSelectCountry = (country: Country) => {
    setCountryCode(country.cca2);
    setCallingCode(country.callingCode[0]);
  };

  const togglePasswordVisibility = (target: 'main' | 'confirm') => {
    if (target === 'main') {
      setShowPassword(true);
      setTimeout(() => setShowPassword(false), 5000);
    } else {
      setShowConfirmPassword(true);
      setTimeout(() => setShowConfirmPassword(false), 5000);
    }
  };

  const handleRegister = () => {
    if (!username || !phone || !password || !confirmPassword) {
      return Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
    }
    if (password !== confirmPassword) {
      return Alert.alert('Erreur', 'Les mots de passe ne correspondent pas.');
    }

    axios
      .post('http://192.168.1.32:5000/register', { username, phone, password, role })
      .then(() => {
        Alert.alert('Succès', 'Inscription réussie !');
        navigation.navigate('Login');
      })
      .catch(error => {
        const msg = error.response?.data?.message || 'Erreur serveur';
        Alert.alert('Erreur', msg);
      });
  };

  return (
    <ScrollView style={styles.wrapper} contentContainerStyle={{ paddingBottom: 40 }}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.replace('WelcomeScreen')}>
        <Ionicons name="arrow-back" size={24} color="#1E3A8A" />
      </TouchableOpacity>
      <View style={styles.handshakeWrapper}>
        <Text style={styles.handshake}>Handshake</Text>
      </View>

      <View style={styles.container}>
        <Text style={styles.title}>Register</Text>
        <Text style={styles.subtitle}>Enter Your Personal Information</Text>

        <Text style={styles.label}>Username</Text>
        <TextInput
          placeholder="Enter your name"
          placeholderTextColor="#888"
          style={styles.input}
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Phone</Text>
        <View style={styles.phoneInputWrapper}>
          <TouchableOpacity style={styles.phonePrefix} onPress={() => setCountryPickerVisible(true)}>
            <CountryPicker
              countryCode={countryCode}
              withFlag={false}
              withCallingCode
              renderFlagButton={() => null}
              visible={countryPickerVisible}
              onSelect={onSelectCountry}
              onClose={() => setCountryPickerVisible(false)}
            />
            <Text style={styles.callingCode}>+{callingCode}</Text>
          </TouchableOpacity>
          <View style={styles.separator} />
          <TextInput
            placeholder="Enter your phone number"
            placeholderTextColor="#6B7280"
            style={styles.phoneField}
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter your password"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => togglePasswordVisibility('main')}>
            <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={24} color="#1E3A8A" />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Confirm Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter confirm password"
            secureTextEntry={!showConfirmPassword}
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
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  backButton: {
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  
  handshakeWrapper: {
    position: 'absolute',
    top: 80, // ajuste ici la distance du haut (déplacement vertical)
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 5,
  },
  
  handshake: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#005fa3', // ✅ bleu identique à l’image
    fontFamily: 'System', // Ou 'Poppins-Bold' si tu l’as
  },
  
  container: {
    marginTop: 135,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
    marginLeft: 5,
  },
  subtitle: {
    color: '#6B7280',
    marginBottom: 25,
    marginLeft: 5,
  },
  label: {
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
    marginLeft: 5,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 25,
    paddingHorizontal: 20,
    marginBottom: 15,
    backgroundColor: '#F0F9FF',
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 50,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  callingCodeText: {
    fontSize: 16,
    color: '#111827',
  },
  phoneInput: {
    flex: 1,
    backgroundColor: '#F0F9FF',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 50,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    borderRadius: 25,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#ddd',              // ✅ comme username
    height: 50,
    marginBottom: 20,
  },
  
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  button: {
    backgroundColor: '#1E3A8A',
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  phoneInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    borderColor: '#ddd',              // ✅ comme username
    borderWidth: 1,
    borderRadius: 25,                 // ✅ comme username
    width: '100%',
    height: 50,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  
  
  separator: {
    width: 1,
    height: '60%',
    backgroundColor: '#D1D5DB',
    marginHorizontal: 10,
  },
  
  phonePrefix: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  
  callingCode: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  
  phoneField: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  terms: {
    marginTop: 30,
    fontSize: 9,
    color: '#888',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  
});
