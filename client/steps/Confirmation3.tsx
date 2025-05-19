// Confirmation3.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../../types';

// 1) Déclarez le type de votre prop navigation pour Confirmation3
type Confirmation3NavProp = StackNavigationProp<RootStackParamList, 'Confirmation3'>;

export default function Confirmation3() {
  // 2) Utilisez le type dans le hook
  const navigation = useNavigation<Confirmation3NavProp>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 Paiement réussi !</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Step1')}
      >
        <Text style={styles.buttonText}>Retour à l’accueil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent:'center', alignItems:'center' },
  title: { fontSize:20, marginBottom:20 },
  button: {
    backgroundColor: '#0077b6',
    padding:12,
    borderRadius:8,
  },
  buttonText: { color:'#fff', fontWeight:'bold' },
});
