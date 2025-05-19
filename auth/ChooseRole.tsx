// ChooseRole.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';


export default function ChooseRole() {
  const [selectedRole, setSelectedRole] = useState<'agent' | 'client' | null>(null);
  const navigation = useNavigation<any>();

  const handleNext = () => {
    if (selectedRole) {
      navigation.navigate('register', { role: selectedRole });
    } else {
      Alert.alert('Erreur', 'Veuillez choisir votre rôle avant de continuer');
    }
  };

  return (
    <View style={styles.wrapper}>

      {/* Flèche de retour */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#1E3A8A" />
      </TouchableOpacity>

      {/* Logo Handshake */}
      <Text style={styles.logo}>Handshake</Text>

      <View style={styles.container}>
        <Text style={styles.title}>Are you a</Text>

        {/* Bouton Agent */}
        <TouchableOpacity
          style={[
            styles.roleButton,
            selectedRole === 'agent' ? styles.selectedButton : styles.unselectedButton
          ]}
          onPress={() => setSelectedRole('agent')}
        >
          <Text style={styles.roleButtonText}>Agent</Text>
        </TouchableOpacity>

        {/* Bouton Armateur (Client) */}
        <TouchableOpacity
          style={[
            styles.roleButton,
            selectedRole === 'client' ? styles.selectedButton : styles.unselectedButton
          ]}
          onPress={() => setSelectedRole('client')}
        >
          <Text style={styles.roleButtonText}>Armateur</Text>
        </TouchableOpacity>

        {/* Bouton Next */}
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          By continuing, you accept the User agreement and Privacy Policy
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#F9FAFF',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#005fa3',
    textAlign: 'center',
    marginBottom: 60,
  },
  container: {
    alignItems: 'center',
    marginTop: 300,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 20,
  },
  roleButton: {
    width: '90%',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    marginVertical: 10,
    borderWidth: 1,
  },
  selectedButton: {
    backgroundColor: '#4DA7DB',
    borderColor: '#4DA7DB',
  },
  unselectedButton: {
    backgroundColor: '#F0F9FF',
    borderColor: '#C0DFFD',
  },
  roleButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  nextButton: {
    backgroundColor: '#0B63CE',
    width: '90%',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 30,
  },
  nextButtonText: {
    color: '#fff',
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
