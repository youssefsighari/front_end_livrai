// Confirmation3View.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useConfirmation3ViewModel } from '../viewmodels/useConfirmation3ViewModel';

export function Confirmation3View() {
  const { goHome } = useConfirmation3ViewModel();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 Paiement réussi !</Text>
      <TouchableOpacity style={styles.button} onPress={goHome}>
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
