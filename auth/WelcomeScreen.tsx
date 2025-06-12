import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

// Définition des écrans du stack
export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  ChooseRole: undefined;
  // autres écrans...
};

type WelcomeScreenProp = StackNavigationProp<RootStackParamList, 'Welcome'>;

export default function WelcomeScreen() {
  const navigation = useNavigation<WelcomeScreenProp>();

  return (
    <ImageBackground
      source={require('../assets/shipContainer.png')}
      style={styles.background}
      blurRadius={5}
    >
      <View style={styles.overlay}>
        <Text style={styles.logo}>Handshake</Text>

        <Text style={styles.title}>Where the hands shake</Text>
        <Text style={styles.description}>
          Easily find the fastest and most convenient{''}
          transportation method for your shipments
        </Text>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.registerButton}
          //onPress={() => navigation.navigate('ChooseRole')}
        >
          <Text style={styles.registerText}>Register</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footerText}>
        By continuing, you accept the User agreement and Privacy Policy
      </Text>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  overlay: {
    width: '100%',
    alignItems: 'center',
    padding: 30,
    paddingBottom: 50,
    gap: 20,
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    alignSelf: 'flex-start',
  },
  description: {
    fontSize: 14,
    color: '#E0E0E0',
    marginTop: 5,
    marginBottom: 20,
    textAlign: 'left',
    alignSelf: 'flex-start',
  },
  loginButton: {
    backgroundColor: '#93C5FD',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  loginText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  registerButton: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  registerText: {
    color: '#1E3A8A',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footerText: {
    fontSize: 10,
    color: '#C0C0C0',
    marginTop: 20,
    textAlign: 'center',
  },
});
