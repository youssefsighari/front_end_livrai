import React from 'react'
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'
import type { CounterOffer } from '../services/counterOfferService'
import Ionicons from 'react-native-vector-icons/Ionicons'

type Props = {
  counterOffers: CounterOffer[]
  onAccept: (id: number) => void
  onDecline: (id: number) => void
}

export function CounterOfferView({
  counterOffers,
  onAccept,
  onDecline,
}: Props) {
  const renderItem = ({ item }: { item: CounterOffer }) => (
    <View style={styles.card}>
      {/* En-tête */}
      <View style={styles.headerRow}>
        <Text style={styles.orderId}>{item.title}</Text>
        <View style={styles.routeContainer}>
          <Text style={styles.city}>{item.departure}</Text>
          <Text style={styles.arrow}>▼</Text>
          <Text style={styles.city}>{item.arrival}</Text>
        </View>
        <Text style={styles.statusBadge}>{item.status}</Text>
      </View>

      {/* Détails */}
      <View style={styles.detailsGrid}>
        <View style={styles.row}>
          <View style={styles.detailCard}>
            <Text style={styles.label}>Livraison</Text>
            <Text style={styles.value}>{item.delivery_date.split('T')[0]}</Text>
          </View>
          <View style={styles.detailCard}>
            <Text style={styles.label}>Distance</Text>
            <Text style={styles.value}>{item.total_distance} km</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.priceCard}>
            <Text style={styles.label}>Prix proposé</Text>
            <Text style={styles.value}>{item.modified_price} €</Text>
          </View>
        </View>

        {item.produits && item.produits.length > 0 && (
          <View style={{ marginTop: 8 }}>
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
            style={styles.acceptButton}
            onPress={() => onAccept(item.id)}
          >
            <Text style={styles.acceptText}>Handshake</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.declineButton}
            onPress={() => onDecline(item.id)}
          >
            <Text style={styles.declineText}>Decline Offer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )

  return (
    <FlatList
      data={counterOffers}
      keyExtractor={i => i.id.toString()}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
      ListEmptyComponent={<Text style={styles.empty}>Aucune contre-offre</Text>}
    />
  )
}

const styles = StyleSheet.create({
  /* ⚠️ Carte + header INCHANGÉS */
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
  headerRow: { flexDirection: 'row', alignItems: 'center' },
  orderId: { flex: 1, fontWeight: 'bold', fontSize: 16, color: '#0077cc' },
  routeContainer: { flex: 2.5, alignItems: 'center', justifyContent: 'center' },
  city: { fontWeight: 'bold', fontSize: 14, color: '#000' },
  arrow: { fontSize: 12, color: '#777', marginVertical: 4 },
  statusBadge: {
    backgroundColor: '#FFA500',
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  /* ↓ Juste un petit shrink sur les cases internes */
  detailsGrid: { marginTop: 8 }, // 10 -> 8
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }, // 10 -> 8

  detailCard: {
    flex: 1,
    backgroundColor: '#e7f7ed',
    padding: 8,          // 10 -> 8
    marginRight: 6,      // 8 -> 6
    borderRadius: 8,
    alignItems: 'center',
  },
  priceCard: {
    flex: 1,
    backgroundColor: '#fff0e0',
    padding: 8,          // 10 -> 8
    borderRadius: 8,
    alignItems: 'center',
  },

  label: {
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 3,     // 4 -> 3
    fontSize: 13,        // (ajout) texte un peu plus petit
  },
  value: { color: '#000', fontSize: 13 }, // (ajout) un poil plus petit

  productsTitle: {
    fontWeight: 'bold',
    fontSize: 13,        // 14 -> 13
    color: '#0077b6',
    marginBottom: 6,     // 8 -> 6
  },
  productCard: {
    backgroundColor: '#eaf4f8',
    borderRadius: 8,
    padding: 6,          // 8 -> 6
    marginBottom: 4,     // 6 -> 4
  },
  productText: { fontSize: 12, color: '#333' }, // 13 -> 12

  buttonRow: { flexDirection: 'row', marginTop: 10 }, // 12 -> 10
  acceptButton: {
    flex: 1,
    backgroundColor: '#d1fae5',
    padding: 8,          // 10 -> 8
    borderRadius: 8,
    marginRight: 4,
  },
  declineButton: {
    flex: 1,
    backgroundColor: '#fee2e2',
    padding: 8,          // 10 -> 8
    borderRadius: 8,
    marginLeft: 4,
  },
  acceptText: { color: '#059669', fontWeight: 'bold', fontSize: 13 },
  declineText: { color: '#dc2626', fontWeight: 'bold', fontSize: 13 },

  empty: { textAlign: 'center', marginTop: 40, color: '#999' },
})
