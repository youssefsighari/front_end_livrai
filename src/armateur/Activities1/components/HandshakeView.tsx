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

// petit utilitaire pour prendre la 1ère clé définie
const pick = (obj: any, ...keys: string[]) => {
  for (const k of keys) {
    const v = obj?.[k];
    if (v !== undefined && v !== null) return v;
  }
  return undefined;
};

export function HandshakeComponent({ offers, expandedId, handleToggleExpand }: Props) {
  const renderItem = ({ item }: { item: Offre }) => {
    const anyItem: any = item;

    // normalisations (gèrent camelCase ET snake_case)
    const id: number = Number(pick(anyItem, 'id')) ?? 0;
    const title: string = String(pick(anyItem, 'title', 'label') ?? '—');
    const departure: string = String(pick(anyItem, 'departure') ?? '—');
    const arrival: string = String(pick(anyItem, 'arrival') ?? '—');
    const delivery = pick(anyItem, 'deliveryDate', 'delivery_date'); // Date | string | undefined
    const totalDist = pick(anyItem, 'totalDistance', 'total_distance'); // string | number | undefined
    const quantity = pick(anyItem, 'quantity') ?? pick(anyItem, 'quantite');
    const price = pick(anyItem, 'price', 'modified_price');
    const produits: Array<{ libelle?: string; quantite?: number }> = anyItem?.produits ?? [];

    const isExpanded = id === expandedId;

    // formatages sûrs
    const deliveryText =
      delivery ? new Date(delivery).toISOString().split('T')[0] : '-';

    const totalDistanceText =
      totalDist !== undefined && totalDist !== null
        ? `${String(totalDist).replace(/\s*km$/i, '')} km`
        : '-';

    return (
      <TouchableOpacity style={styles.card} onPress={() => handleToggleExpand(id)}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.orderId}>{title}</Text>
          <View style={styles.routeContainer}>
            <Text style={styles.city}>{departure}</Text>
            <Text style={styles.arrow}>➜</Text>
            <Text style={styles.city}>{arrival}</Text>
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
                  <Ionicons name="swap-horizontal-outline" size={18} style={styles.icon} />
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
            {Array.isArray(produits) && produits.length > 0 && (
              <View style={{ marginTop: 10 }}>
                <Text style={styles.productsTitle}>Produits :</Text>
                {produits.map((prod, idx) => (
                  <View key={idx} style={styles.productCard}>
                    <Text style={styles.productText}>
                      • {prod?.libelle ?? 'N/A'} ({prod?.quantite ?? 0} unités)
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
        keyExtractor={(i: any) => String(i?.id ?? Math.random())}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
        ListEmptyComponent={<Text style={styles.emptyText}>Aucune offre acceptée</Text>}
      />
    </View>
  );
}

/** Palette bleu & blanc (comme demandé) */
const COLOR_CARD_BG = '#F0F7FF';   // fond case
const COLOR_LEFT_BG = '#E6F0FF';   // bande gauche
const COLOR_BORDER  = '#D1E4FF';   // bordure
const COLOR_ICON    = '#1D4ED8';   // icône

const COLOR_LABEL   = '#0F172A';
const COLOR_VALUE   = '#475569';

const styles = StyleSheet.create({
  /* carte + header: inchangés */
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
  orderId: { color: '#1D4ED8', fontWeight: 'bold', fontSize: 14, flex: 1 },
  routeContainer: { flex: 2, alignItems: 'center', justifyContent: 'center' },
  city: { fontWeight: 'bold', fontSize: 13, color: '#000' },
  arrow: { fontSize: 14, color: '#777', marginHorizontal: 4 },
  statusContainer: { marginLeft: 8 },
  statusBadge: {
    backgroundColor: '#10B981',
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  detailsGrid: { marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },

  /** ----- Cases internes (bleu & blanc, deux parties + icônes) ----- */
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
    backgroundColor: COLOR_CARD_BG,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLOR_BORDER,
    overflow: 'hidden',
    minHeight: 50,
  },
  leftPanePrice: {
    width: 46,
    backgroundColor: COLOR_LEFT_BG,
    borderRightWidth: 1,
    borderRightColor: COLOR_BORDER,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightPanePrice: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  iconPrice: { color: COLOR_ICON },

  /** textes */
  label: { fontWeight: '800', color: COLOR_LABEL, marginBottom: 2, fontSize: 13 },
  value: { color: COLOR_VALUE, fontSize: 12 },
  priceValue: { color: COLOR_LABEL, fontWeight: 'bold', fontSize: 13 },

  /** liste produits */
  productsTitle: { fontWeight: 'bold', fontSize: 14, color: '#0077b6', marginBottom: 8 },
  productCard: { backgroundColor: '#EAF4F8', borderRadius: 8, padding: 8, marginBottom: 6 },
  productText: { fontSize: 13, color: '#333' },

  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
});
