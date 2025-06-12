// agent/Activities/handshake.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

type Produit = {
  libelle: string;
  quantite: number;
};

type Offre = {
  id: number;
  title: string;
  departure: string;
  arrival: string;
  delivery_date: string;
  total_distance: string;
  label: string;
  quantity: number;
  price: number;
  produits?: Produit[];
};

export default function AgentHandshake() {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const currentRoute = route.name; // "AgentHandshake"

  const filters = [
    { label: 'New',       screen: 'AgentNew'      },
    { label: 'Pending',   screen: 'AgentPending'  },
    { label: 'Handshake', screen: 'AgentHandshake'},
  ];

  const [offers, setOffers]         = useState<Offre[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      const userId = await AsyncStorage.getItem('user_id');
      if (!userId) return;

      try {
        const url = `http://192.168.100.180:3000/api/offres/mes-offres-acceptees/armateur/${userId}`;
        const response = await axios.get<Offre[]>(url);
        setOffers(response.data);
      } catch (error) {
        console.error('Erreur chargement des offres acceptées :', error);
      }
    })();
  }, []);

  const handleToggleExpand = (id: number) =>
    setExpandedId(prev => (prev === id ? null : id));

  const renderItem = ({ item }: { item: Offre }) => {
    const isExpanded = item.id === expandedId;
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => handleToggleExpand(item.id)}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.orderId}>{item.title}</Text>
          <View style={styles.routeContainer}>
            <Text style={styles.city}>{item.departure}</Text>
            <Text style={styles.arrow}>➜</Text>
            <Text style={styles.city}>{item.arrival}</Text>
          </View>
          <View style={styles.statusContainer}>
            <Text style={styles.statusBadge}>Confirmed</Text>
          </View>
        </View>

        {isExpanded && (
          <View style={styles.detailsGrid}>
            {/* Ligne 1 */}
            <View style={styles.row}>
              <View style={styles.detailCard}>
                <Ionicons name="basket-outline" size={20} color="#059669" />
                <Text style={styles.label}>Departure</Text>
                <Text style={styles.value}>{item.departure}</Text>
              </View>
              <View style={styles.detailCard}>
                <Ionicons name="navigate-outline" size={20} color="#059669" />
                <Text style={styles.label}>Destination</Text>
                <Text style={styles.value}>{item.arrival}</Text>
              </View>
            </View>
            {/* Ligne 2 */}
            <View style={styles.row}>
              <View style={styles.detailCard}>
                <Ionicons name="calendar-outline" size={20} color="#059669" />
                <Text style={styles.label}>Livraison</Text>
                <Text style={styles.value}>
                  {item.delivery_date.split('T')[0]}
                </Text>
              </View>
              <View style={styles.detailCard}>
                <Ionicons name="navigate-outline" size={20} color="#059669" />
                <Text style={styles.label}>Total Distance</Text>
                <Text style={styles.value}>{item.total_distance} km</Text>
              </View>
            </View>
            {/* Ligne 3 */}
            <View style={styles.row}>
              <View style={styles.detailCard}>
                <Ionicons name="car-outline" size={20} color="#059669" />
                <Text style={styles.label}>Libellé</Text>
                <Text style={styles.value}>{item.label}</Text>
              </View>
              <View style={styles.detailCard}>
                <Ionicons name="cube-outline" size={20} color="#059669" />
                <Text style={styles.label}>Quantité</Text>
                <Text style={styles.value}>{item.quantity} Unités</Text>
              </View>
            </View>
            {/* Prix */}
            <View style={styles.row}>
              <View style={styles.priceCard}>
                <Ionicons name="cash-outline" size={20} color="#059669" />
                <Text style={styles.label}>Prix</Text>
                <Text style={styles.priceValue}>{item.price} €</Text>
              </View>
            </View>
            {/* Produits */}
            {item.produits && item.produits.length > 0 && (
              <View style={{ marginTop: 10 }}>
                <Text style={styles.productsTitle}>Produits :</Text>
                {item.produits.map((prod, idx) => (
                  <View key={idx} style={styles.productCard}>
                    <Text style={styles.productText}>
                      • {prod.libelle || 'N/A'} ({prod.quantite || 0} unités)
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      
      {/* Liste */}
      <FlatList
        data={offers}
        keyExtractor={i => i.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucune offre acceptée</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:       { flex: 1, backgroundColor: '#fff' },
  header:          {
                     backgroundColor: '#005fa3',
                     paddingTop: 50,
                     paddingBottom: 20,
                     alignItems: 'center',
                     borderBottomLeftRadius: 20,
                     borderBottomRightRadius: 20,
                   },
  headerTitle:     { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  filterWrapper:   {
                     backgroundColor: '#eaf1f9',
                     borderRadius: 20,
                     marginHorizontal: 16,
                     marginTop: 14,
                     marginBottom: 10,
                     padding: 4,
                     flexDirection: 'row',
                     justifyContent: 'center',
                   },
  filterContainer: {
                     flexDirection: 'row',
                     backgroundColor: '#eaf1f9',
                     borderRadius: 20,
                   },
  filterButton:    {
                     paddingVertical: 8,
                     paddingHorizontal: 16,
                     borderRadius: 20,
                   },
  filterButtonActive: { backgroundColor: '#1D4ED8' },
  filterText:      { color: '#000', fontWeight: '600' },
  filterTextActive:{ color: 'white' },

  card:            {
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
  orderId:         { color: '#1D4ED8', fontWeight: 'bold', fontSize: 14, flex: 1 },
  routeContainer:  { flex: 2, alignItems: 'center', justifyContent: 'center' },
  city:            { fontWeight: 'bold', fontSize: 13, color: '#000' },
  arrow:           { fontSize: 14, color: '#777', marginHorizontal: 4 },
  statusContainer: { marginLeft: 8 },
  statusBadge:     {
                     backgroundColor: '#10B981',
                     color: 'white',
                     fontSize: 14,
                     fontWeight: 'bold',
                     paddingHorizontal: 8,
                     paddingVertical: 4,
                     borderRadius: 8,
                   },

  detailsGrid:     { marginTop: 10 },
  row:             {
                     flexDirection: 'row',
                     justifyContent: 'space-between',
                     marginBottom: 10,
                   },
  detailCard:      {
                     flex: 1,
                     backgroundColor: '#d1fae5',
                     padding: 10,
                     marginRight: 8,
                     borderRadius: 8,
                     alignItems: 'center',
                   },
  priceCard:       {
                     flex: 1,
                     backgroundColor: '#fff7ed',
                     padding: 10,
                     borderRadius: 8,
                     alignItems: 'center',
                   },
  label:           { fontWeight: 'bold', color: '#374151', marginTop: 6 },
  value:           { color: '#111827' },
  priceValue:      { color: '#16a34a', fontWeight: 'bold' },
  emptyText:       { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },

  productsTitle:   { fontWeight: 'bold', fontSize: 14, color: '#0077b6', marginBottom: 8 },
  productCard:     { backgroundColor: '#eaf4f8', borderRadius: 8, padding: 8, marginBottom: 6 },
  productText:     { fontSize: 13, color: '#333' },
});
