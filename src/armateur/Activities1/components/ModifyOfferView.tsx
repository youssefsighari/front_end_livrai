// src/views/ModifyOfferView.tsx
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

type Props = {
  editablePrice: string;
  onChangePrice: (text: string) => void;
  onSubmit: () => void;
  onBack: () => void;
};

export function ModifyOfferView({ editablePrice, onChangePrice, onSubmit, onBack }: Props) {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Modifier l'Offre</Text>
        </View>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Proposez un prix :</Text>
        <View style={styles.inputWrapper}>
          <Ionicons name="pricetag-outline" size={24} color="#64748b" />
          <TextInput
            style={styles.textInput}
            keyboardType="numeric"
            value={editablePrice}
            onChangeText={onChangePrice}
            placeholder="Entrez le prix"
            placeholderTextColor="#aaa"
          />
        </View>
        <TouchableOpacity style={styles.button} onPress={onSubmit}>
          <Text style={styles.buttonText}>Envoyer l'offre</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:       { flex: 1, backgroundColor: '#f9fafb' },
  header:          {
                     backgroundColor: '#005fa3',
                     paddingTop: 25,
                     paddingBottom: 20,
                     paddingHorizontal: 20,
                     flexDirection: 'row',
                     alignItems: 'center',
                     borderBottomLeftRadius: 20,
                     borderBottomRightRadius: 20,
                   },
  backButton:      { marginRight: 10 },
  headerContent:   { flex: 1, alignItems: 'center' },
  headerTitle:     { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  formContainer:   { flex: 1, padding: 20, justifyContent: 'center' },
  label:           { fontSize: 16, fontWeight: '600', color: '#1e293b', marginBottom: 8 },
  inputWrapper:    {
                     flexDirection: 'row',
                     alignItems: 'center',
                     backgroundColor: '#f1f5f9',
                     paddingHorizontal: 15,
                     paddingVertical: 12,
                     borderRadius: 10,
                     marginBottom: 20,
                   },
  textInput:       { flex: 1, marginLeft: 10, fontSize: 16, color: '#0f172a' },
  button:          { backgroundColor: '#1D4ED8', paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  buttonText:      { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
