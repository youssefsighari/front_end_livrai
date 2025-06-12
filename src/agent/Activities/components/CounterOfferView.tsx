// src/views/CounterOfferView.tsx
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
  expandedId: number | null
  toggleExpand: (id: number) => void
  onAccept: (id: number) => void
  onDecline: (id: number) => void
}

export function CounterOfferView({
  counterOffers,
  expandedId,
  toggleExpand,
  onAccept,
  onDecline,
}: Props) {
  const renderItem = ({ item }: { item: CounterOffer }) => {
    const isExpanded = item.id === expandedId
    return (
      <View style={styles.card}>
        <TouchableOpacity onPress={() => toggleExpand(item.id)}>
          <View style={styles.headerRow}>
            <Text style={styles.orderId}>{item.title}</Text>
            <View style={styles.routeContainer}>
              <Text style={styles.city}>{item.departure}</Text>
              <Text style={styles.arrow}>▼</Text>
              <Text style={styles.city}>{item.arrival}</Text>
            </View>
            <Text style={styles.statusBadge}>{item.status}</Text>
          </View>
        </TouchableOpacity>

        {isExpanded && (
          <View style={styles.detailsGrid}>
            {/* …détails (date, distance, label, quantité, prix) */}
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
                <Text style={styles.declineText}>Decline</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    )
  }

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
  card: { /* …copier tes styles existants… */ },
  headerRow: { flexDirection: 'row', alignItems: 'center' },
  orderId: { flex: 1, fontWeight: 'bold', fontSize: 16, color: '#0077cc' },
  routeContainer: { flex: 2.5, alignItems: 'center' },
  city: { fontSize: 14, fontWeight: 'bold' },
  arrow: { fontSize: 12, color: '#777' },
  statusBadge: {
    backgroundColor: '#FFA500', color: '#fff', padding: 4, borderRadius: 6,
  },
  detailsGrid: { marginTop: 10 /* …etc. */ },
  buttonRow: { flexDirection: 'row', marginTop: 12 },
  acceptButton: {
    flex: 1, backgroundColor: '#d1fae5', padding: 10, borderRadius: 8, marginRight: 4,
  },
  declineButton: {
    flex: 1, backgroundColor: '#fee2e2', padding: 10, borderRadius: 8, marginLeft: 4,
  },
  acceptText: { color: '#059669', fontWeight: 'bold' },
  declineText: { color: '#dc2626', fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 40, color: '#999' },
})
