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
import AsyncStorage from '@react-native-async-storage/async-storage';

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

  const handleRegister = async () => {
    if (!username || !phone || !password || !confirmPassword) {
      return Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
    }
    if (password !== confirmPassword) {
      return Alert.alert('Erreur', 'Les mots de passe ne correspondent pas.');
    }

    try {
      // 1) Appel au backend
      const resp = await axios.post(
        'http://192.168.1.25:3000/api/auth/register', 
        { username, phone, password, role }
      );

      // 2) On récupère le token et l'userId
      const { token, userId } = resp.data;

      // 3) Stockage sécurisé du token et de l'ID utilisateur
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('userId', userId.toString());

      // 4) Navigation vers l'app principale
      navigation.replace('Login');
    } catch (error: any) {
      console.log('[Front][Register] error →', {
      status: error.response?.status,
      data:   error.response?.data,
      message: error.message
    });
    const msg = error.response?.data?.message || error.message || 'Erreur serveur';
    Alert.alert('Erreur', msg);
    }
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
  /* ton style inchangé */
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
    top: 80,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 5,
  },
  handshake: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#005fa3',
    fontFamily: 'System',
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
  phoneInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 25,
    width: '100%',
    height: 50,
    paddingHorizontal: 15,
    marginBottom: 20,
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
  separator: {
    width: 1,
    height: '60%',
    backgroundColor: '#D1D5DB',
    marginHorizontal: 10,
  },
  phoneField: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    borderRadius: 25,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#ddd',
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
  terms: {
    marginTop: 30,
    fontSize: 9,
    color: '#888',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});
