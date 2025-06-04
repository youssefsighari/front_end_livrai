// client/Activities/pending.tsx
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Produit = {
  libelle: string;
  quantite: number;
};

type Offre = {
  id: number;
  departure: string;
  arrival: string;
  title: string;
  status?: string;
  deliveryDate?: string;     // camelCase, tel que renvoyé par l’API
  category?: string;
  totalDistance?: string;    // camelCase, tel que renvoyé par l’API ("505" dans l’exemple)
  produits: Produit[];
};

export default function Pending() {
  const [offres, setOffres] = useState<Offre[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const fetchOffres = useCallback(async () => {
    try {
      const storedId = await AsyncStorage.getItem('user_id');
      if (!storedId) {
        console.warn('fetchOffres: aucun user_id en AsyncStorage');
        return;
      }
      const userId = storedId;

      // Appel GET vers l’API “offres-pending”
      const resp = await axios.get<Offre[]>(
        `http://192.168.1.14:3000/api/offres/offres-pending/${userId}`
      );
      console.log('→ payload API :', resp.data);

      // Si “produits” peut être absent, on le remplace par un tableau vide
      const data = resp.data.map(o => ({
        ...o,
        produits: o.produits || [],
      }));

      setOffres(data);
    } catch (e) {
      console.error('Erreur récupération offres pending :', e);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchOffres();
    }, [fetchOffres])
  );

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
        {/* Ligne principale : titre, trajet et statut */}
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

        {/* Détails dépliables */}
        {isExpanded && (
          <View style={styles.detailsGrid}>
            <View style={styles.row}>
              <View style={styles.detailCard}>
                <Text style={styles.label}>Departure</Text>
                <Text style={styles.value}>{item.departure}</Text>
              </View>
              <View style={styles.detailCard}>
                <Text style={styles.label}>Arrival</Text>
                <Text style={styles.value}>{item.arrival}</Text>
              </View>
            </View>

            <View style={styles.row}>
              <View style={styles.detailCard}>
                <Text style={styles.label}>Delivery Date</Text>
                <Text style={styles.value}>
                  {item.deliveryDate
                    ? item.deliveryDate.split('T')[0]
                    : 'N/A'}
                </Text>
              </View>
              <View style={styles.detailCard}>
                <Text style={styles.label}>Category</Text>
                <Text style={styles.value}>
                  {item.category || 'N/A'}
                </Text>
              </View>
            </View>

            <View style={styles.row}>
              <View style={styles.detailCard}>
                <Text style={styles.label}>Total Distance</Text>
                <Text style={styles.value}>
                  {item.totalDistance != null
                    ? item.totalDistance
                    : 'N/A'}
                </Text>
              </View>
            </View>

            {item.produits.length > 0 && (
              <>
                <Text style={styles.productsTitle}>Produits :</Text>
                {item.produits.map((p, i) => (
                  <View key={i} style={styles.productCard}>
                    <Text style={styles.productText}>
                      • {p.libelle} ({p.quantite} unités)
                    </Text>
                  </View>
                ))}
              </>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Liste des offres « pending » */}
      <FlatList
        data={offres}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 80,
        }}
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
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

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
  orderId: {
    color: '#0077cc',
    fontWeight: 'bold',
    fontSize: 16,
    flex: 1,
  },
  routeContainer: {
    flex: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  city: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#000',
  },
  arrow: {
    fontSize: 12,
    color: '#777',
    marginVertical: 4,
  },
  statusContainer: {
    marginLeft: 8,
  },
  statusBadge: {
    backgroundColor: '#FFA500',
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  detailsGrid: {
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  detailCard: {
    flex: 1,
    backgroundColor: '#e7f7ed',
    padding: 10,
    marginRight: 8,
    borderRadius: 8,
    alignItems: 'center',
  },

  productsTitle: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#0077b6',
    marginTop: 10,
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

  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#999',
  },

  label: {
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 4,
  },
  value: {
    color: '#000',
  },
});
