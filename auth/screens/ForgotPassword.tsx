// screens/ForgotPasswordScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CountryPicker, { Country } from 'react-native-country-picker-modal';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function ForgotPasswordScreen() {
  const navigation = useNavigation<any>();
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState<Country['cca2']>('TN');
  const [callingCode, setCallingCode] = useState('216');
  const [pickerVisible, setPickerVisible] = useState(false);

  const onSelectCountry = (c: Country) => {
    setCountryCode(c.cca2);
    setCallingCode(c.callingCode[0]);
  };

  const handleSendOtp = async () => {
    if (!phone) {
      Alert.alert('Erreur', 'Veuillez entrer votre numéro de téléphone');
      return;
    }

    // Construire le numéro complet au format E.164
    const fullPhone = `+${callingCode}${phone}`;

    try {
      const resp = await fetch('http://192.168.1.14:5000/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: fullPhone }),
      });
      const data = await resp.json();

      if (resp.ok) {
        Alert.alert('Succès', 'Un code OTP a été généré et envoyé par SMS');
        navigation.navigate('OtpVerification', { phone: fullPhone });
      } else {
        Alert.alert('Erreur', data.message || "Échec de l'envoi de l'OTP");
      }
    } catch {
      Alert.alert('Erreur', 'Impossible de contacter le serveur');
    }
  };

  return (
    <View style={styles.container}>
      {/* ← Bouton retour */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#1E3A8A" />
      </TouchableOpacity>

      {/* Contenu aligné en bas */}
      <View style={styles.content}>
        <Text style={styles.title}>Forgot Password ?</Text>
        <Text style={styles.subtitle}>
          Don’t worry! It happens, please enter your phone number linked with your account.
        </Text>

        <Text style={styles.label}>Phone</Text>
        <View style={styles.phoneInputWrapper}>
          <TouchableOpacity
            style={styles.prefix}
            onPress={() => setPickerVisible(true)}
          >
            <CountryPicker
              countryCode={countryCode}
              withCallingCode
              visible={pickerVisible}
              renderFlagButton={() => null}
              onSelect={onSelectCountry}
              onClose={() => setPickerVisible(false)}
            />
            <Text style={styles.callingCode}>+{callingCode}</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.phoneInput}
            placeholder="Enter your Phone number"
            placeholderTextColor="#6B7280"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSendOtp}
        >
          <Text style={styles.sendText}>Send code</Text>
        </TouchableOpacity>
      </View>

      {/* CGU tout en bas */}
      <Text style={styles.terms}>
        By continuing, you accept the User agreement and Privacy Policy
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: 60,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 8,
    marginLeft: 5,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 30,
    marginLeft: 5,
    width: '90%',
  },
  label: {
    fontSize: 14,
    color: '#1E3A8A',
    fontWeight: 'bold',
    marginBottom: 8,
    marginLeft: 5,
  },
  phoneInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    borderColor: '#2563EB',
    borderWidth: 1,
    borderRadius: 50,
    height: 50,
    paddingHorizontal: 15,
    marginBottom: 30,
  },
  prefix: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  callingCode: {
    fontSize: 16,
    color: '#111827',
  },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  sendButton: {
    backgroundColor: '#0B63CE',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    width: '100%',
  },
  sendText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  terms: {
    position: 'absolute',
    bottom: 15,
    left: 20,
    right: 20,
    textAlign: 'center',
    fontSize: 9,
    color: '#999',
  },
});
