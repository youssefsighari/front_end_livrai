// client/Activities/contreoffre.tsx

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// On cast en `any` pour éviter l’erreur TS sur `navigate(...)`
import { useNavigation } from '@react-navigation/native';

type Produit = { libelle: string; quantite: number };

type CounterOffer = {
  id: number;
  title: string;
  offre_id: number;
  modified_price: number;
  departure: string;
  arrival: string;
  delivery_date: string;
  total_distance: string;
  label: string;
  quantity: number;
  status: string;
  produits?: Produit[];
};

export default function CounterOffers() {
  const [counterOffers, setCounterOffers] = useState<CounterOffer[]>([]);
  const [selectedFilter, setSelectedFilter] =
    useState<'Offers' | 'Pending' | 'Handshake'>('Offers');
  const filters = ['Offers', 'Pending', 'Handshake'] as const;

  // ⬇️ On force `any` pour que `navigation.navigate('ChatScreen', {...})` accepte un object
  const navigation = useNavigation<any>();

  // 1) fetchCounterOffers déclaré en premier pour éviter "used before its declaration"
  const fetchCounterOffers = useCallback(async () => {
    try {
      const storedId = await AsyncStorage.getItem('user_id');
      if (!storedId) {
        console.warn('fetchCounterOffers: aucun user_id en AsyncStorage');
        return;
      }
      // stocké en chaîne de caractères, l’API attend seulement une string dans l’URL
      const userId = storedId;
      const response = await axios.get<CounterOffer[]>(
        `http://192.168.1.14:3000/api/contre-offres/pending/${userId}`
      );
      setCounterOffers(response.data);
    } catch (error) {
      console.error('Erreur récupération contre-offres :', error);
    }
  }, []);

  // 2) handleHandshake placé après fetchCounterOffers
  const handleHandshake = useCallback(
    async (counterOfferId: number) => {
      try {
        const storedId = await AsyncStorage.getItem('user_id');
        const userId = storedId ? Number(storedId) : NaN;

        const response = await axios.post(
          `http://192.168.1.14:3000/api/contre-offres/${counterOfferId}/accept`
        );

        if (response.status === 200 && response.data.conversationId) {
          Alert.alert('✅ Offre acceptée avec succès !');

          navigation.navigate('ChatScreen', {
            conversationId: response.data.conversationId,
            senderId: userId,
          } as any);

          // Raffraîchit la liste des contre‐offres
          fetchCounterOffers();
        } else {
          Alert.alert('❌ Une erreur est survenue lors de l’acceptation.');
        }
      } catch (error) {
        console.error('Erreur Handshake :', error);
        Alert.alert('❌ Une erreur est survenue lors de l’acceptation.');
      }
    },
    [navigation, fetchCounterOffers]
  );

  // 3) handleDecline placé après fetchCounterOffers + ajouter fetchCounterOffers en dépendance
  const handleDecline = useCallback(
    async (counterOfferId: number) => {
      try {
        const response = await axios.delete(
          `http://192.168.1.14:3000/api/contre-offres/${counterOfferId}`
        );
        if (response.status === 200) {
          Alert.alert('❌ Contre-offre déclinée avec succès');
          fetchCounterOffers();
        } else {
          Alert.alert('❌ Erreur lors de la suppression');
        }
      } catch (error) {
        console.error('Erreur Decline Offer :', error);
        Alert.alert('❌ Une erreur est survenue lors de la suppression');
      }
    },
    [fetchCounterOffers]
  );

  // On refait le fetch à chaque focus de l’écran
  useFocusEffect(
    useCallback(() => {
      fetchCounterOffers();
    }, [fetchCounterOffers])
  );

  const renderItem = ({ item }: { item: CounterOffer }) => (
    <View style={styles.card}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={styles.orderId}>{item.title}</Text>
        <View style={styles.routeContainer}>
          <Text style={styles.city}>{item.departure}</Text>
          <Text style={styles.arrow}>▼</Text>
          <Text style={styles.city}>{item.arrival}</Text>
        </View>
        <View style={styles.statusContainer}>
          <Text style={styles.statusBadge}>{item.status || 'Pending'}</Text>
        </View>
      </View>

      <View style={styles.detailsGrid}>
        <View style={styles.row}>
          <View style={styles.detailCard}>
            <Text style={styles.label}>Livraison</Text>
            <Text style={styles.value}>
              {item.delivery_date.split('T')[0]}
            </Text>
          </View>
          <View style={styles.detailCard}>
            <Text style={styles.label}>Distance</Text>
            <Text style={styles.value}>{item.total_distance} km</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.detailCard}>
            <Text style={styles.label}>Libellé</Text>
            <Text style={styles.value}>{item.label}</Text>
          </View>
          <View style={styles.detailCard}>
            <Text style={styles.label}>Quantité</Text>
            <Text style={styles.value}>{item.quantity} Unités</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.priceCard}>
            <Text style={styles.label}>Prix proposé</Text>
            <Text style={styles.value}>{item.modified_price} €</Text>
          </View>
        </View>

        {item.produits && item.produits.length > 0 && (
          <View style={{ marginTop: 10 }}>
            <Text style={styles.productsTitle}>Produits :</Text>
            {item.produits.map((prod, index) => (
              <View key={index} style={styles.productCard}>
                <Text style={styles.productText}>
                  • {prod.libelle} ({prod.quantite} unités)
                </Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.handshakeButton}
            onPress={() => handleHandshake(item.id)}
          >
            <Text style={styles.handshakeText}>Handshake</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.declineButton}
            onPress={() => handleDecline(item.id)}
          >
            <Text style={styles.declineText}>Decline Offer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={counterOffers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucune contre-offre reçue</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  productsTitle: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#0077b6',
    marginBottom: 8,
  },
  productCard: {
    backgroundColor: '#eaf4f8',
    borderRadius: 8,
    padding: 8,
    marginBottom: 6,
  },
  productText: {
    fontSize: 13,
    color: '#333',
  },
  container: { flex: 1, backgroundColor: '#fff' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  orderId: { color: '#0077cc', fontWeight: 'bold', fontSize: 16, flex: 1 },
  routeContainer: { flex: 2.5, alignItems: 'center', justifyContent: 'center' },
  city: { fontWeight: 'bold', fontSize: 14, color: '#000' },
  arrow: { fontSize: 12, color: '#777', marginVertical: 4 },
  statusContainer: { marginLeft: 8 },
  statusBadge: {
    backgroundColor: '#FFA500',
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  detailsGrid: { marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  detailCard: {
    flex: 1,
    backgroundColor: '#e7f7ed',
    padding: 10,
    marginRight: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  priceCard: {
    flex: 1,
    backgroundColor: '#fff0e0',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  label: { fontWeight: 'bold', color: '#555', marginBottom: 4 },
  value: { color: '#000' },
  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  handshakeButton: {
    flex: 1,
    backgroundColor: '#d1fae5',
    paddingVertical: 10,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    alignItems: 'center',
    marginRight: 4,
  },
  declineButton: {
    flex: 1,
    backgroundColor: '#fee2e2',
    paddingVertical: 10,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    alignItems: 'center',
    marginLeft: 4,
  },
  handshakeText: { color: '#059669', fontWeight: 'bold' },
  declineText: { color: '#dc2626', fontWeight: 'bold' },
});
