// src/screens/OtpVerificationScreen.tsx
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

type RootStackParamList = {
  ForgotPassword: undefined;
  OtpVerification: { phone: string };
  ResetPassword: { phone: string };
};

export default function OtpVerificationScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<RootStackParamList, 'OtpVerification'>>();
  const { phone } = route.params;

  const [otp, setOtp] = useState(['', '', '', '']);
  const inputsRef = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    if (/^\d$/.test(text)) {
      const next = [...otp];
      next[index] = text;
      setOtp(next);
      if (index < 3) inputsRef.current[index + 1]?.focus();
    } else if (text === '') {
      const next = [...otp];
      next[index] = '';
      setOtp(next);
    }
  };

  const handleVerifyOtp = async () => {
    const code = otp.join('');
    if (code.length !== 4) {
      Alert.alert('Erreur', 'Veuillez entrer les 4 chiffres de l’OTP');
      return;
    }

    try {
      const resp = await fetch('http://192.168.100.184:3000/api/otp/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp: code }),
      });

      if (resp.ok) {
        Alert.alert('Succès', 'OTP valide !');
        navigation.navigate('ResetPassword', { phone });
      } else {
        Alert.alert('Erreur', 'OTP incorrect');
      }
    } catch {
      Alert.alert('Erreur', 'Problème de connexion');
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        {/* ← Bouton Retour */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#1E3A8A" />
        </TouchableOpacity>

        {/* Contenu aligné en bas */}
        <View style={styles.bottomSection}>
          <Text style={styles.title}>OTP Verification</Text>
          <Text style={styles.subtitle}>
            Enter the verification code we just sent on your Phone
          </Text>

          <Text style={styles.label}>Enter the code received</Text>
          <View style={styles.otpContainer}>
            {otp.map((digit, idx) => (
              <TextInput
                key={idx}
                ref={(el) => (inputsRef.current[idx] = el)}
                style={styles.otpInput}
                keyboardType="number-pad"
                maxLength={1}
                value={digit}
                onChangeText={(txt) => handleChange(txt, idx)}
                textAlign="center"
              />
            ))}
          </View>

          <TouchableOpacity style={styles.button} onPress={handleVerifyOtp}>
            <Text style={styles.buttonText}>Verify</Text>
          </TouchableOpacity>

          <Text style={styles.terms}>
            By continuing, you accept the User agreement and Privacy Policy
          </Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 33,
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
  },
  bottomSection: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 25,
    width: '90%',
  },
  label: {
    fontSize: 14,
    color: '#1E3A8A',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    alignSelf: 'center',
    marginBottom: 30,
  },
  otpInput: {
    width: 55,
    height: 55,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#cfd8dc',
    backgroundColor: '#f0f9ff',
    fontSize: 24,
    color: '#111827',
  },
  button: {
    backgroundColor: '#0B63CE',
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
    width: '100%',
    marginBottom: 60,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  terms: {
    position: 'absolute',
    bottom: 15,
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: 9,
    color: '#999',
  },
});
