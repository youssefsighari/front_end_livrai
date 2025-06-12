import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CountryPicker, { Country } from 'react-native-country-picker-modal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';


export default function LoginScreen() {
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
      // 1) Appel à l’API login
      const resp = await fetch('http://192.168.1.25:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password }),
      });
      const data = await resp.json();

      // 2) Si échec, on affiche l’erreur
      if (!resp.ok) {
        return Alert.alert('Erreur', data.message || 'Échec de connexion');
      }

      // 3) On récupère le token et l’utilisateur
      const { token, user } = data;

      // 4) On stocke le token, l’ID et le rôle pour MainTabs
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user_id', user.id.toString());
      await AsyncStorage.setItem('role', user.role);
      await AsyncStorage.setItem('username', user.username);
      await AsyncStorage.setItem('phone', user.phone);





      // 5) On remplace la stack par MainTabs, qui lira le rôle
      navigation.replace('MainTabs');
    } catch (err) {
      console.error(err);
      Alert.alert('Erreur', "Impossible de se connecter au serveur");
    } finally {
      setLoading(false);
    }
  };


  const signInWithGoogle = async () => {
    try {
      // Vérifie les Google Play Services
      await GoogleSignin.hasPlayServices();
      // Lance le flux de connexion
      await GoogleSignin.signIn();

      const { idToken } = await GoogleSignin.getTokens();


      // Envoi du idToken à ton back-end
      const resp = await fetch('http://192.168.1.14:5000/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      const data = await resp.json();

      if (!resp.ok) {
        return Alert.alert('Erreur', data.message || 'Échec login Google');
      }

      // Récupération du token JWT et de l'utilisateur
      const { token, user } = data;
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user_id', user.id.toString());
      await AsyncStorage.setItem('role', user.role);
      await AsyncStorage.setItem('username', user.username || '');
      await AsyncStorage.setItem('phone', user.phone || '');

      // Navigation vers l'app principale
      navigation.replace('MainTabs');

    } catch (error: any) {
      // Gestion des erreurs
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        // l'utilisateur a annulé
      } else if (error.code === statusCodes.IN_PROGRESS) {
        // opération déjà en cours
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Alert.alert('Erreur', 'Google Play Services non disponible');
      } else {
        console.error(error);
        Alert.alert('Erreur', "Impossible de se connecter avec Google");
      }
    }
  };


  return (
    <View style={styles.container}>
      <Text style={styles.brandTitle}>Handshake</Text>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Login to continue using this app</Text>
      </View>

      <Text style={styles.label}>Phone</Text>
      <View style={styles.phoneInputWrapper}>
        <TouchableOpacity
          style={styles.phonePrefix}
          onPress={() => setPickerVisible(true)}
        >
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

      <TouchableOpacity
        style={styles.forgotPassword}
        onPress={() => navigation.navigate('ForgotPassword')}
      >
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

      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.dividerText}>Or login with</Text>
        <View style={styles.line} />
      </View>

      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButton} onPress={signInWithGoogle}>
          <Image
            source={require('../assets/google_logo.png')}
            style={{ width: 24, height: 24 }}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>Don’t have an account ? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('ChooseRole')}>
          <Text style={styles.registerLink}>Register</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footerText}>
        By continuing, you accept the User agreement and Privacy Policy
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  /* aucun changement dans tes styles */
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
  forgotText: {
    color: '#6B7280',
    fontSize: 14,
  },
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
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
    alignSelf: 'center',
    marginVertical: 10,
  },
  line: { flex: 1, height: 1, backgroundColor: '#CCC' },
  dividerText: { marginHorizontal: 10, color: '#6B7280' },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '60%',
    marginVertical: 10,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  registerContainer: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  registerText: { color: '#6B7280' },
  registerLink: { color: '#2563EB', fontWeight: 'bold' },
  footerText: {
    fontSize: 12,
    color: '#AAA',
    textAlign: 'center',
    marginTop: 20,
  },
});
