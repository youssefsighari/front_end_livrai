// agent/Activities/new.tsx
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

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

export default function AgentNew() {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const currentRoute = route.name; // "AgentNew"
  const rootNav = navigation.getParent();


  const [offres, setOffres]         = useState<Offre[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const fetchOffres = async () => {
    try {
      const userId = await AsyncStorage.getItem('user_id');
      if (!userId) return;
      const url = `http://192.168.1.14:3000/api/offres/offres-agent/${userId}`;
      const response = await axios.get<Offre[]>(url);
      setOffres(response.data);
    } catch (error) {
      console.error('Erreur lors de la récupération des offres :', error);
    }
  }; 
  
  useEffect(() => { 
    fetchOffres();
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchOffres();
    }, [])
  );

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
            <Text style={styles.arrow}>▼</Text>
            <Text style={styles.city}>{item.arrival}</Text>
          </View>
          <View style={styles.statusContainer}>
            <Text
              style={[
                styles.statusBadge,
                item.view_status === 'new' ? styles.newBadge : styles.pendingBadge
              ]}
            >
              {item.view_status === 'new' ? 'New' : 'Pending'}
            </Text>
          </View>
        </View>

        {isExpanded && (
          <View style={styles.detailsGrid}>
            {/* Informations générales */}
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
            {/* Bouton Modifier */}
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.modifyButton}
                onPress={() =>
                  navigation.navigate('AgentModifyOffer', {
                    id: item.id,
                    price: item.price ?? 0,
                    departure: item.departure,
                    arrival: item.arrival,
                    delivery_date: item.delivery_date,
                    total_distance: item.total_distance,
                    from: 'AgentNew',
                  })
                }
                
                
              >
                <Text style={styles.modifyText}>Modify offer</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Liste */}
      <FlatList
        data={offres.filter(o => o.view_status === 'new')}
        keyExtractor={i => i.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucune offre disponible</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label:           { fontWeight: 'bold', color: '#555', marginBottom: 4 },
  value:           { color: '#000' },
  container:       { flex: 1, backgroundColor: '#fff' },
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
                     color: 'white',
                     fontSize: 14,
                     fontWeight: 'bold',
                     paddingHorizontal: 8,
                     paddingVertical: 4,
                     borderRadius: 8,
                   },
  newBadge:        { backgroundColor: '#D946EF' },
  pendingBadge:    { backgroundColor: '#FFA500' },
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
  productsTitle:   { fontWeight: 'bold', fontSize: 14, color: '#0077b6', marginBottom: 8 },
  productCard:     { backgroundColor: '#eaf4f8', borderRadius: 8, padding: 8, marginBottom: 6 },
  productText:     { fontSize: 13, color: '#333' },
  buttonRow:       { flexDirection: 'row', marginTop: 12, borderRadius: 8, overflow: 'hidden' },
  modifyButton:    {
                     flex: 1,
                     backgroundColor: '#d0e8f9',
                     paddingVertical: 12,
                     alignItems: 'center',
                     justifyContent: 'center',
                     borderLeftWidth: 1,
                     borderLeftColor: '#ccc',
                   },
  modifyText:      { color: '#3498db', fontWeight: 'bold', fontSize: 14 },
  emptyText:       { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
});
