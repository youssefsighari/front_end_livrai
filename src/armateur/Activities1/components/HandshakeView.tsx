// agent/Activities/HandshakeComponent.tsx
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import type { Offre } from '../services/handshakeService';

type Props = {
  offers: Offre[];
  expandedId: number | null;
  handleToggleExpand: (id: number) => void;
};

export function HandshakeComponent({ offers, expandedId, handleToggleExpand }: Props) {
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
