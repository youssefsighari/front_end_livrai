// src/views/HandshakeView.tsx
import React from 'react'
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'
import type { Offre } from '../services/handshakeService'
import Ionicons from 'react-native-vector-icons/Ionicons'

type Props = {
  offers: Offre[]
  expandedId: number | null
  toggleExpand: (id: number) => void
}

export function HandshakeView({ offers, expandedId, toggleExpand }: Props) {
  const renderItem = ({ item }: { item: Offre }) => {
    const isExpanded = item.id === expandedId
    return (
      <TouchableOpacity style={styles.card} onPress={() => toggleExpand(item.id)}>
        <View style={styles.headerRow}>
          <Text style={styles.orderId}>{item.title}</Text>
          <View style={styles.routeContainer}>
            <Text style={styles.city}>{item.departure}</Text>
            <Text style={styles.arrow}>➜</Text>
            <Text style={styles.city}>{item.arrival}</Text>
          </View>
          <Text style={styles.statusBadge}>Confirmed</Text>
        </View>

        {isExpanded && (
          <View style={styles.detailsGrid}>
            {/* …les détails avec Ionicons et styles depuis le composant original… */}
          </View>
        )}
      </TouchableOpacity>
    )
  }

  return (
    <FlatList
      data={offers}
      keyExtractor={item => item.id.toString()}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
      ListEmptyComponent={<Text style={styles.emptyText}>Aucune offre acceptée</Text>}
    />
  )
}

const styles = StyleSheet.create({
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
  orderId: { color: '#1D4ED8', fontWeight: 'bold', fontSize: 16, flex: 1 },
  routeContainer: { flex: 2, alignItems: 'center', justifyContent: 'center' },
  city: { fontWeight: 'bold', fontSize: 13, color: '#000' },
  arrow: { fontSize: 14, color: '#777', marginHorizontal: 4 },
  statusBadge: {
    backgroundColor: '#10B981',
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  detailsGrid: { marginTop: 10 },
  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
})
