// src/viewmodels/useModifyOfferViewModel.ts
import { useState } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { postCounterOffer, CounterOfferParams } from '../services/modifyOfferService';

export function useModifyOfferViewModel(initialPrice: number, goBack: () => void) {
  const [editablePrice, setEditablePrice] = useState(initialPrice.toString());

  const sendCounterOffer = async (offre_id: number) => {
    try {
      const raw = await AsyncStorage.getItem('user_id');
      if (!raw) {
        Alert.alert('Utilisateur non identifié');
        return;
      }
      const armateur_id = parseInt(raw, 10);
      const modified_price = parseFloat(editablePrice);
      if (isNaN(armateur_id) || isNaN(modified_price)) {
        Alert.alert('Erreur de validation', 'Vérifiez les champs saisis !');
        return;
      }

      await postCounterOffer({ armateur_id, offre_id, modified_price } as CounterOfferParams);
      Alert.alert('✅ Contre-offre envoyée !');
      goBack();
    } catch (e: any) {
      console.error('Erreur envoi contre-offre :', e.response?.data || e.message);
      Alert.alert('❌ Échec de l’envoi', e.response?.data?.message || e.message);
    }
  };

  return { editablePrice, setEditablePrice, sendCounterOffer };
}
