// Confirmation2.tsx
import React, { useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Linking,
} from 'react-native';
import {
  useNavigation,
  useRoute,
  RouteProp,
} from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import type { RootStackParamList } from '../../types';

type Confirmation2NavProp   =
  StackNavigationProp<RootStackParamList, 'Confirmation2'>;
type Confirmation2RouteProp =
  RouteProp<RootStackParamList,      'Confirmation2'>;

/** Convertit "DD/MM/YYYY" en "YYYY-MM-DD" */
const formatDateToMySQL = (dateString: string): string => {
  const [day, month, year] = dateString.split('/');
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
};

export default function Confirmation2() {
  const navigation = useNavigation<Confirmation2NavProp>();
  const route      = useRoute<Confirmation2RouteProp>();
  const {
    departure,
    departureCoord,
    arrival,
    arrivalCoord,
    title,
    category,
    distance,
    products,
  } = route.params;

  // Si products a été passé en JSON, on le parse
  const parsedProducts: { label: string; quantity: number }[] =
    typeof products === 'string' ? JSON.parse(products) : products;

  useEffect(() => {
    const onUrl = ({ url }: { url: string }) => {
      if (url.startsWith('myapp://success')) {
        navigation.navigate('Confirmation3');
      } else if (url.startsWith('myapp://cancel')) {
        Alert.alert('Paiement annulé');
      }
    };

    const sub = Linking.addEventListener('url', onUrl);
    Linking.getInitialURL().then(u => u && onUrl({ url: u }));
    return () => sub.remove();
  }, [navigation]);

  const handlePayPalPayment = useCallback(async () => {
    try {
      // ─── 0) Récupérer dynamiquement l'userId ───
      const storedUserId = await AsyncStorage.getItem('user_id');
      if (!storedUserId) {
        Alert.alert('Erreur', "Utilisateur non connecté.");
        return;
      }
      const userId = parseInt(storedUserId, 10);

      // ─── 1) Créer l'ordre PayPal via votre backend ───
      const { data } = await axios.post(
        'http://192.168.1.14:3000/api/payments/create-payment'
      );
      const paypalOrderId = data.id;

      // ─── 2) Ouvrir la page PayPal ───
      const paypalUrl = `https://www.sandbox.paypal.com/checkoutnow?token=${paypalOrderId}`;
      try {
        await Linking.openURL(paypalUrl);
      } catch {
        Alert.alert('Erreur', 'Impossible d’ouvrir la page PayPal.');
        return;
      }

      // ─── 3) Date de livraison par défaut ───
      const defaultDeliveryDate = formatDateToMySQL("10/05/2025");

      // ─── 4) Créer l’offre dans la base de données ───
      const offreRes = await axios.post(
        'http://192.168.1.14:3000/api/offres',
        {
          user_id:        userId,
          departure,
          arrival,
          delivery_date:  defaultDeliveryDate,
          title,
          category,
          price:          null,
          total_distance: parseFloat(distance),
        }
      );
      const offreId = offreRes.data.offreId;

      // ─── 5) Insérer les produits associés ───
      await axios.post(
        'http://192.168.1.14:3000/api/produits',
        {
          offre_id: offreId,
          produits: parsedProducts.map(p => ({
            libelle:  p.label,
            quantite: p.quantity,
          })),
        }
      );

      // ─── 6) (optionnel) navigation vers l’écran de succès ───
      // navigation.navigate('Confirmation3');

    } catch (err: any) {
       console.error('❌ Confirmation2 error status:', err.response?.status);
    console.error('❌ Confirmation2 error data:',   err.response?.data);
    console.error('❌ Confirmation2 error message:', err.message);
    // =======================
    Alert.alert(
      'Erreur',
      err.response?.data?.message || err.message || 'Erreur inconnue'
    );
    }
  }, [
    departure,
    arrival,
    distance,
    parsedProducts,
    navigation,
  ]);

  return (
    <View style={styles.container}>
      <View style={styles.headerBackground} />

      <TouchableOpacity style={styles.paymentOption}>
        <FontAwesome5 name="paypal" size={24} color="#003087" />
        <Text style={styles.paymentText}>PayPal</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={handlePayPalPayment}
      >
        <Text style={styles.buttonText}>
          Valider et Payer avec PayPal
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerBackground: {
    height: 60,
    backgroundColor: '#0077b6',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    position: 'absolute',
    top: 0, left: 0, right: 0,
    zIndex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 60,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  paymentText: {
    marginLeft: 10,
    fontSize: 20,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#0066A2',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
