import { useState } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login } from '../services/AuthService';
import { useNavigation } from '@react-navigation/native';
import type { Country } from 'react-native-country-picker-modal';

export const useLoginViewModel = () => {
  const navigation = useNavigation<any>();


  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [countryCode, setCountryCode] = useState<Country['cca2']>('TN');
  const [callingCode, setCallingCode] = useState('216');
  const [pickerVisible, setPickerVisible] = useState(false);

  
  const onSelectCountry = (country: Country) => {
    setCountryCode(country.cca2);
    setCallingCode(country.callingCode[0]);
  };

  
  const togglePasswordVisibility = () => {
    setShowPassword(v => !v);
    if (!showPassword) setTimeout(() => setShowPassword(false), 5000);
  };

const handleLogin = async () => {
  if (!phone || !password) {
    return Alert.alert('Erreur', 'Veuillez remplir tous les champs');
  }
  setLoading(true);
  try {
    const { token, user } = await login(phone, password);
    await AsyncStorage.multiSet([
      ['token', token],
      ['user_id', user.id.toString()],
      ['role', user.role],
      ['username', user.username],
      ['phone', user.phone],
    ]);

   
      navigation.replace('MainTabs');
    
  } catch (err: any) {
    Alert.alert('Erreur', err.message || "Impossible de se connecter au serveur");
  } finally {
    setLoading(false);
  }
};


  return {
    phone, setPhone,
    password, setPassword,
    showPassword, togglePasswordVisibility,
    loading,
    countryCode, callingCode,
    pickerVisible, setPickerVisible,
    onSelectCountry,
    handleLogin,
    goToForgot: () => navigation.navigate('ForgotPasswordScreen'),
    goToRegister: () => navigation.navigate('ChooseRoleScreen'),
  };
};
