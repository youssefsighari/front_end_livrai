// agent/Activities1/ModifyOffer.tsx
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform, Alert
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';

type Params = {
  AgentModifyOffer: {
    id: number;
    price: number;
    from: string;
  };
};

export default function ModifyOffer() {
  const navigation = useNavigation();
  const { id, price, from } = useRoute<RouteProp<Params,'AgentModifyOffer'>>().params;
  const [editablePrice, setEditablePrice] = useState(price.toString());

  const sendCounterOffer = async () => {
  try {
    const armateur_id = await AsyncStorage.getItem('user_id');

    if (!armateur_id) {
      Alert.alert("Utilisateur non identifié");
      return;
    }

    // ⚠️ Ici la correction pour éviter l'erreur 'string | null'
    const armateur_id_num = parseInt(armateur_id, 10);

    // ⚠️ Pas besoin de parseInt pour "id" car c'est déjà un nombre
    const offre_id_num = id;

    // Conversion explicite du prix
    const modified_price_num = parseFloat(editablePrice);

    if (isNaN(armateur_id_num) || isNaN(offre_id_num) || isNaN(modified_price_num)) {
      Alert.alert("Erreur de validation", "Vérifiez les champs saisis !");
      return;
    }

    const response = await axios.post('http://192.168.1.14:3000/api/contre-offres', {
      armateur_id: armateur_id_num,
      offre_id: offre_id_num,
      modified_price: modified_price_num,
    });

    Alert.alert("✅ Contre-offre envoyée !", response.data.message);
    navigation.goBack();

  } catch (e: any) {
    console.error("Erreur envoi contre-offre :", e.response?.data || e.message);
    Alert.alert("❌ Échec de l'envoi", e.response?.data?.message || e.message);
  }
};
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS==='ios'?'padding':undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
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
            onChangeText={setEditablePrice}
            placeholder="Entrez le prix"
            placeholderTextColor="#aaa"
          />
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={sendCounterOffer}
        >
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
