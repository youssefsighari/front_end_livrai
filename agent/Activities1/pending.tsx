// agent/Activities1/pending.tsx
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
  status: string;
  view_status: string;
  produits?: { libelle?: string; quantite?: number }[];
};

export default function Pending() {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const currentRoute = route.name; // ex: "AgentPending"

  const filters = [
    { label: 'New',       screen: 'AgentNew'      },
    { label: 'Pending',   screen: 'AgentPending'  },
    { label: 'Handshake', screen: 'AgentHandshake'},
  ];

  const [offres, setOffres]       = useState<Offre[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      const userId = await AsyncStorage.getItem('user_id');
      if (!userId) return;

      try {
       const url = `http://192.168.100.180:3000/api/offres/offres-agent/${userId}`;
        const response = await axios.get<Offre[]>(url);
        setOffres(response.data);
      } catch (error) {
        console.error('Erreur lors de la récupération des offres :', error);
      }
    })();
  }, []);

  const handleToggleExpand = (id: number) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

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
            <Text style={styles.arrow}>▼</Text>
            <Text style={styles.city}>{item.arrival}</Text>
          </View>
          <View style={styles.statusContainer}>
            <Text style={styles.statusBadge}>
              {item.status || 'Pending'}
            </Text>
          </View>
        </View>

        {isExpanded && (
          <View style={styles.detailsGrid}>
            {/* Ligne 1 */}
            <View style={styles.row}>
              <View style={styles.detailCard}>
                <Text style={styles.label}>Departure</Text>
                <Text style={styles.value}>{item.departure}</Text>
              </View>
              <View style={styles.detailCard}>
                <Text style={styles.label}>Destination</Text>
                <Text style={styles.value}>{item.arrival}</Text>
              </View>
            </View>
            {/* Ligne 2 */}
            <View style={styles.row}>
              <View style={styles.detailCard}>
                <Text style={styles.label}>Livraison</Text>
                <Text style={styles.value}>{item.delivery_date}</Text>
              </View>
              <View style={styles.detailCard}>
                <Text style={styles.label}>Total Distance</Text>
                <Text style={styles.value}>{item.total_distance} Km</Text>
              </View>
            </View>
            {/* Ligne 3 : Price */}
            <View style={styles.row}>
              <View style={styles.detailCard}>
                <View style={styles.priceContent}>
                  <Text style={styles.priceIcon}>💰</Text>
                  <View style={{ marginLeft: 8 }}>
                    <Text style={styles.label}>Price</Text>
                    <Text style={styles.value}>
                      {item.view_status === 'pending' && (item as any).modified_price
                        ? `${(item as any).modified_price} €`
                        : `${item.price} €`}
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.detailCardInvisible} />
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
        data={offres.filter(o => o.view_status === 'pending')}
        keyExtractor={i => i.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Aucune offre disponible
          </Text>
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
                     paddingHorizontal: 20,
                     borderBottomLeftRadius: 20,
                     borderBottomRightRadius: 20,
                     alignItems: 'center',
                   },
  headerTitle:     { color: '#fff', fontSize: 22, fontWeight: 'bold' },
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
  orderId:         { color: '#0077cc', fontWeight: 'bold', fontSize: 14, flex: 1 },
  routeContainer:  { flex: 2.5, alignItems: 'center', justifyContent: 'center' },
  city:            { fontWeight: 'bold', fontSize: 14, color: '#000' },
  arrow:           { fontSize: 12, color: '#777', marginVertical: 4 },
  statusContainer: { marginLeft: 8 },
  statusBadge:     {
                     backgroundColor: '#FFA500',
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
                     backgroundColor: '#e7f7ed',
                     padding: 10,
                     marginRight: 8,
                     borderRadius: 8,
                     alignItems: 'center',
                   },
  detailCardInvisible: { flex: 1 },

  label:           { fontWeight: 'bold', color: '#555', marginBottom: 4 },
  value:           { color: '#000' },

  productsTitle:   { fontWeight: 'bold', fontSize: 14, color: '#0077b6', marginBottom: 8 },
  productCard:     { backgroundColor: '#eaf4f8', borderRadius: 8, padding: 8, marginBottom: 6 },
  productText:     { fontSize: 13, color: '#333' },

  priceContent:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  priceIcon:       { fontSize: 24 },

  emptyText:       { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
});
