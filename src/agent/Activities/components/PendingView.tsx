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
import Ionicons from 'react-native-vector-icons/Ionicons'

type Props = {
  offres: Offre[]
  expandedId: number | null
  toggleExpand: (id: number) => void
  onRefresh: () => void
}

// utilitaire – renvoie la 1ʳᵉ clé définie
const pick = (obj: any, ...keys: string[]) => {
  for (const k of keys) {
    const v = obj?.[k]
    if (v !== undefined && v !== null) return v
  }
  return undefined
}

export function PendingView({ offres, expandedId, toggleExpand, onRefresh }: Props) {
  const renderItem = ({ item }: { item: Offre }) => {
    const anyItem: any = item

    // normalisations (camelCase & snake_case)
    const id: number = Number(pick(anyItem, 'id')) ?? 0
    const title: string = String(pick(anyItem, 'title', 'label') ?? '—')
    const departure: string = String(pick(anyItem, 'departure') ?? '—')
    const arrival: string = String(pick(anyItem, 'arrival') ?? '—')
    const delivery = pick(anyItem, 'deliveryDate', 'delivery_date')
    const totalDist = pick(anyItem, 'totalDistance', 'total_distance')
    const quantity = pick(anyItem, 'quantity', 'quantite')
    const produits: Array<{ libelle?: string; quantite?: number }> =
      Array.isArray(anyItem?.produits) ? anyItem.produits : []

    const isExpanded = id === expandedId

    // formatage sûr
    const deliveryText = delivery ? new Date(delivery).toISOString().split('T')[0] : '-'
    const totalDistanceText =
      totalDist !== undefined && totalDist !== null
        ? `${String(totalDist).replace(/\s*km$/i, '')} km`
        : '-'

    return (
      <TouchableOpacity style={styles.card} onPress={() => toggleExpand(id)}>
        <View style={styles.headerRow}>
          <Text style={styles.orderId}>{title}</Text>
          <View style={styles.routeContainer}>
            <Text style={styles.city}>{departure}</Text>
            <Text style={styles.arrow}>➜</Text>
            <Text style={styles.city}>{arrival}</Text>
          </View>
          <Text style={[styles.statusBadge, styles.pendingBadge]}>
            {String(pick(anyItem, 'status') ?? 'Pending')}
          </Text>
        </View>

        {isExpanded && (
          <View style={styles.detailsGrid}>
            {/* Ligne 1 */}
            <View style={styles.row}>
              <View style={styles.detailCard}>
                <View style={styles.leftPane}>
                  <Ionicons name="basket-outline" size={18} style={styles.icon} />
                </View>
                <View style={styles.rightPane}>
                  <Text style={styles.label}>Departure</Text>
                  <Text style={styles.value}>{departure}</Text>
                </View>
              </View>

              <View style={[styles.detailCard, { marginRight: 0 }]}>
                <View style={styles.leftPane}>
                  <Ionicons name="navigate-outline" size={18} style={styles.icon} />
                </View>
                <View style={styles.rightPane}>
                  <Text style={styles.label}>Destination</Text>
                  <Text style={styles.value}>{arrival}</Text>
                </View>
              </View>
            </View>

            {/* Ligne 2 */}
            <View style={styles.row}>
              <View style={styles.detailCard}>
                <View style={styles.leftPane}>
                  <Ionicons name="calendar-outline" size={18} style={styles.icon} />
                </View>
                <View style={styles.rightPane}>
                  <Text style={styles.label}>Livraison</Text>
                  <Text style={styles.value}>{deliveryText}</Text>
                </View>
              </View>

              <View style={[styles.detailCard, { marginRight: 0 }]}>
                <View style={styles.leftPane}>
                  <Ionicons name="trending-down-outline" size={18} style={styles.icon} />
                </View>
                <View style={styles.rightPane}>
                  <Text style={styles.label}>Total Distance</Text>
                  <Text style={styles.value}>{totalDistanceText}</Text>
                </View>
              </View>
            </View>

            {/* Ligne 3 */}
            <View style={styles.row}>
              <View style={styles.detailCard}>
                <View style={styles.leftPane}>
                  <Ionicons name="car-outline" size={18} style={styles.icon} />
                </View>
                <View style={styles.rightPane}>
                  <Text style={styles.label}>Libellé</Text>
                  <Text style={styles.value}>{title}</Text>
                </View>
              </View>

              <View style={[styles.detailCard, { marginRight: 0 }]}>
                <View style={styles.leftPane}>
                  <Ionicons name="add-outline" size={18} style={styles.icon} />
                </View>
                <View style={styles.rightPane}>
                  <Text style={styles.label}>Quantité</Text>
                  <Text style={styles.value}>
                    {quantity !== undefined && quantity !== null ? `${quantity} Unités` : '-'}
                  </Text>
                </View>
              </View>
            </View>

            {/* Produits */}
            {produits.length > 0 && (
              <View style={{ marginTop: 8 }}>
                <Text style={styles.productsTitle}>Produits :</Text>
                {produits.map((p, i) => (
                  <View key={i} style={styles.productCard}>
                    <Text style={styles.productText}>
                      • {p?.libelle ?? 'N/A'} ({p?.quantite ?? 0} unités)
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </TouchableOpacity>
    )
  }

  return (
    <FlatList
      data={offres}
      keyExtractor={(item) => String((item as any).id)}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 16, paddingBottom: 80 }} // inchangé
      refreshControl={<RefreshControl refreshing={false} onRefresh={onRefresh} />}
      ListEmptyComponent={<Text style={styles.emptyText}>Aucune offre disponible</Text>}
    />
  )
}

/** Palette */
const COLOR_CARD_BG = '#EAFBF1'
const COLOR_LEFT_BG = '#D7F6E6'
const COLOR_BORDER  = '#BFEED8'
const COLOR_ICON    = '#26334D'
const COLOR_LABEL   = '#111827'
const COLOR_VALUE   = '#6B7280'

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  /** ⚠️ CARD INCHANGÉE */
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
  orderId: { color: '#1D4ED8', fontWeight: 'bold', fontSize: 14, flex: 1 },
  routeContainer: { flex: 2, alignItems: 'center', justifyContent: 'center' },
  city: { fontWeight: 'bold', fontSize: 13, color: '#000' },
  arrow: { fontSize: 14, color: '#777', marginHorizontal: 4 },

  statusBadge: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pendingBadge: { backgroundColor: '#F59E0B' },

  detailsGrid: { marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },

  /** ----- Cases internes (légèrement agrandies) ----- */
  detailCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'stretch',
    backgroundColor: COLOR_CARD_BG,
    borderRadius: 12,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLOR_BORDER,
    overflow: 'hidden',
    minHeight: 50,            // 44 -> 50
  },

  leftPane: {
    width: 46,                // 40 -> 46
    backgroundColor: COLOR_LEFT_BG,
    borderRightWidth: 1,
    borderRightColor: COLOR_BORDER,
    alignItems: 'center',
    justifyContent: 'center',
  },

  rightPane: {
    flex: 1,
    paddingVertical: 8,       // 6 -> 8
    paddingHorizontal: 10,    // 8 -> 10
    justifyContent: 'center',
  },

  icon: { color: COLOR_ICON },

  label: {
    fontWeight: '800',
    color: COLOR_LABEL,
    fontSize: 13,             // 12 -> 13
    lineHeight: 18,
  },
  value: {
    marginTop: 1,
    color: COLOR_VALUE,
    fontSize: 12,             // 11 -> 12
  },

  productsTitle: { fontWeight: 'bold', fontSize: 14, color: '#0077b6', marginBottom: 8 },
  productCard: { backgroundColor: '#eaf4f8', borderRadius: 8, padding: 8, marginBottom: 6 },
  productText: { fontSize: 13, color: '#333' },

  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
})
