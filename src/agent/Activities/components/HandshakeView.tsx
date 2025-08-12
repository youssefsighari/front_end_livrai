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

// utilitaire – 1ère clé définie
const pick = (obj: any, ...keys: string[]) => {
  for (const k of keys) {
    const v = obj?.[k]
    if (v !== undefined && v !== null) return v
  }
  return undefined
}

export function HandshakeView({ offers, expandedId, toggleExpand }: Props) {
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
    const price = pick(anyItem, 'price', 'modified_price')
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
          <Text style={styles.statusBadge}>Confirmed</Text>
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
                  <Ionicons name="cube-outline" size={18} style={styles.icon} />
                </View>
                <View style={styles.rightPane}>
                  <Text style={styles.label}>Quantité</Text>
                  <Text style={styles.value}>
                    {quantity !== undefined && quantity !== null ? `${quantity} Unités` : '-'}
                  </Text>
                </View>
              </View>
            </View>

            {/* Prix */}
            <View style={styles.row}>
              <View style={[styles.priceCard, { marginRight: 0 }]}>
                <View style={styles.leftPanePrice}>
                  <Ionicons name="cash-outline" size={18} style={styles.iconPrice} />
                </View>
                <View style={styles.rightPanePrice}>
                  <Text style={styles.label}>Prix</Text>
                  <Text style={styles.priceValue}>
                    {price !== undefined && price !== null ? `${price} €` : '-'}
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
      data={offers}
      keyExtractor={(item) => String((item as any).id)}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
      ListEmptyComponent={<Text style={styles.emptyText}>Aucune offre acceptée</Text>}
    />
  )
}

/** Palette bleu & blanc */
const COLOR_CARD_BG = '#F0F7FF'   // bleu très clair (fond case)
const COLOR_LEFT_BG = '#E6F0FF'   // bande gauche légèrement plus bleue
const COLOR_BORDER  = '#D1E4FF'   // bordure douce bleue
const COLOR_ICON    = '#1D4ED8'   // bleu 600 pour les icônes

// Le bloc "Prix" adopte la même palette bleu & blanc
const PRICE_CARD_BG  = COLOR_CARD_BG
const PRICE_LEFT_BG  = COLOR_LEFT_BG
const PRICE_BORDER   = COLOR_BORDER
const PRICE_ICON     = COLOR_ICON

const COLOR_LABEL   = '#0F172A'   // presque noir (lisible sur blanc/bleu clair)
const COLOR_VALUE   = '#475569'   // slate 600 (sous-texte)

const styles = StyleSheet.create({
  /** card + header INCHANGÉS */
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
    backgroundColor: '#10B981', // inchangé (vert confirmé). Dis-moi si tu veux en bleu.
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  /** contenu */
  detailsGrid: { marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },

  /** ----- Cases internes (bleu & blanc, deux parties) ----- */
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
    minHeight: 50,
  },
  leftPane: {
    width: 46,
    backgroundColor: COLOR_LEFT_BG,
    borderRightWidth: 1,
    borderRightColor: COLOR_BORDER,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightPane: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  icon: { color: COLOR_ICON },

  /** ----- Case prix (même palette) ----- */
  priceCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'stretch',
    backgroundColor: PRICE_CARD_BG,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: PRICE_BORDER,
    overflow: 'hidden',
    minHeight: 50,
  },
  leftPanePrice: {
    width: 46,
    backgroundColor: PRICE_LEFT_BG,
    borderRightWidth: 1,
    borderRightColor: PRICE_BORDER,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightPanePrice: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  iconPrice: { color: PRICE_ICON },

  /** textes */
  label: {
    fontWeight: '800',
    color: COLOR_LABEL,
    fontSize: 13,
    lineHeight: 18,
  },
  value: {
    marginTop: 1,
    color: COLOR_VALUE,
    fontSize: 12,
  },
  priceValue: { color: COLOR_LABEL, fontWeight: 'bold', fontSize: 13 },

  /** divers */
  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
  productsTitle: { fontWeight: 'bold', fontSize: 14, color: '#0077b6', marginBottom: 8 },
  productCard: { backgroundColor: '#EAF4F8', borderRadius: 8, padding: 8, marginBottom: 6 },
  productText: { fontSize: 13, color: '#333' },
})
