

import { useEffect, useCallback } from 'react';
import { Alert, Linking } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createPayPalOrder,
  createOffre,
  createProduits,
  OffrePayload,
  ProduitItem as ServiceProduitItem
} from '../services/paymentService';
import type { RootStackParamList } from '../../../../types';

type Confirmation2NavProp = StackNavigationProp<RootStackParamList, 'Confirmation2'>;
type Confirmation2RouteProp = RouteProp<RootStackParamList, 'Confirmation2'>;


type ParamProduit = {
  label: string;
  quantity: number;
};


const formatDateToMySQL = (dateString: string): string => {
  const [day, month, year] = dateString.split('/');
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
};

export function useConfirmation2ViewModel() {
  const navigation = useNavigation<Confirmation2NavProp>();
  const route = useRoute<Confirmation2RouteProp>();
  const { departure, arrival, distance, products, title, category, deliveryDate } = route.params;


  const parsedProducts: ParamProduit[] =
    typeof products === 'string'
      ? JSON.parse(products) as ParamProduit[]
      : products;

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

  const handlePay = useCallback(async () => {
    try {
      // 0) Récupérer l'userId
      const stored = await AsyncStorage.getItem('user_id');
      if (!stored) {
        Alert.alert('Erreur', 'Utilisateur non connecté.');
        return;
      }
      const user_id = parseInt(stored, 10);

      // 1) Créer l'ordre PayPal
      const orderId = await createPayPalOrder();
      const paypalUrl = `https://www.sandbox.paypal.com/checkoutnow?token=${orderId}`;
      await Linking.openURL(paypalUrl);

      // 2) Préparer le payload de l'offre
      const defaultDate = (() => {
        // si la date a été choisie en Step3/Step4, on l’utilise
        const src = deliveryDate ? new Date(deliveryDate) : new Date();
        // normalisation en date locale -> YYYY-MM-DD
        const local = new Date(src.getTime() - src.getTimezoneOffset() * 60000);
        return local.toISOString().slice(0, 10);
      })();

      const offrePayload: OffrePayload = {
        user_id,
        departure,
        arrival,
        delivery_date: defaultDate,
        title,
        category,
        price: null,
        total_distance: parseFloat(distance),
      };

      // 3) Créer l'offre dans la base et récupérer son ID
      const offreId = await createOffre(offrePayload);

      // 4) Insérer les produits associés
      const items: ServiceProduitItem[] = parsedProducts.map(p => ({
        libelle: p.label,
        quantite: p.quantity,
      }));
      await createProduits(offreId, items);
    } catch (err: any) {
      console.error('Confirmation2 error:', err);
      Alert.alert('Erreur', err.message || 'Erreur inconnue');
    }
  }, [
    departure,
    arrival,
    distance,
    parsedProducts,
    title,
    category,
    navigation,
  ]);

  return { handlePay };
}
