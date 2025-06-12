// src/views/PendingView.tsx
import React from 'react'
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
} from 'react-native'
import type { Offre } from '../services/pendingService'

type Props = {
  offres: Offre[]
  expandedId: number | null
  toggleExpand: (id: number) => void
  onRefresh: () => void
}

export function PendingView({ offres, expandedId, toggleExpand, onRefresh }: Props) {
  const renderItem = ({ item }: { item: Offre }) => {
    const isExpanded = item.id === expandedId
    return (
      <TouchableOpacity style={styles.card} onPress={() => toggleExpand(item.id)}>
        <View style={styles.headerRow}>
          <Text style={styles.orderId}>{item.title}</Text>
          <View style={styles.routeContainer}>
            <Text style={styles.city}>{item.departure}</Text>
            <Text style={styles.arrow}>▼</Text>
            <Text style={styles.city}>{item.arrival}</Text>
          </View>
          <Text style={styles.statusBadge}>{item.status || 'Pending'}</Text>
        </View>
        {isExpanded && (
          <View style={styles.detailsGrid}>
            {/* …les détails comme dans le composant original… */}
          </View>
        )}
      </TouchableOpacity>
    )
  }

  return (
    <FlatList
      data={offres}
      keyExtractor={item => item.id.toString()}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
      refreshControl={<RefreshControl refreshing={false} onRefresh={onRefresh} />}
      ListEmptyComponent={<Text style={styles.emptyText}>Aucune offre disponible</Text>}
    />
  )
}

const styles = StyleSheet.create({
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
  headerRow: { flexDirection: 'row', alignItems: 'center' },
  orderId: { color: '#0077cc', fontWeight: 'bold', fontSize: 16, flex: 1 },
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
  detailsGrid: { marginTop: 10 },
  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
})
