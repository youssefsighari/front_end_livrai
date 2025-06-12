// agent/Activities1/PendingComponent.tsx
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import type { Offre } from '../services/pendingService';

type Props = {
  offres: Offre[];
  expandedId: number | null;
  handleToggleExpand: (id: number) => void;
};

export function PendingComponent({ offres, expandedId, handleToggleExpand }: Props) {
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
