import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import type { Offre } from '../services/pendingService';

type Props = {
  offres: Offre[];
  expandedId: number | null;
  handleToggleExpand: (id: number) => void;
};

// --- helper: retourne "YYYY-MM-DD" quel que soit le format reçu ---
const toYMD = (value: any): string => {
  if (!value) return '-';
  if (typeof value === 'string') {
    const m = value.match(/^\d{4}-\d{2}-\d{2}/);
    if (m) return m[0]; // déjà OK
    const d = new Date(value);
    if (!isNaN(d.getTime())) {
      const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
      return local.toISOString().slice(0, 10);
    }
    return value;
  }
  const d = new Date(value);
  if (!isNaN(d.getTime())) {
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }
  return String(value);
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
                <View style={styles.leftPane}>
                  <Ionicons name="basket-outline" size={18} style={styles.icon} />
                </View>
                <View style={styles.rightPane}>
                  <Text style={styles.label}>Departure</Text>
                  <Text style={styles.value}>{item.departure}</Text>
                </View>
              </View>

              <View style={[styles.detailCard, { marginRight: 0 }]}>
                <View style={styles.leftPane}>
                  <Ionicons name="navigate-outline" size={18} style={styles.icon} />
                </View>
                <View style={styles.rightPane}>
                  <Text style={styles.label}>Destination</Text>
                  <Text style={styles.value}>{item.arrival}</Text>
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
                  <Text style={styles.value}>{toYMD(item.delivery_date)}</Text>
                </View>
              </View>

              <View style={[styles.detailCard, { marginRight: 0 }]}>
                <View style={styles.leftPane}>
                  <Ionicons name="swap-horizontal-outline" size={18} style={styles.icon} />
                </View>
                <View style={styles.rightPane}>
                  <Text style={styles.label}>Total Distance</Text>
                  <Text style={styles.value}>{item.total_distance} Km</Text>
                </View>
              </View>
            </View>

            {/* Ligne 3 : Price */}
            <View style={styles.row}>
              <View style={styles.priceCard}>
                <View style={styles.leftPanePrice}>
                  <Ionicons name="cash-outline" size={18} style={styles.iconPrice} />
                </View>
                <View style={styles.rightPanePrice}>
                  <Text style={styles.label}>Price</Text>
                  <Text style={styles.value}>
                    {item.view_status === 'pending' && (item as any).modified_price
                      ? `${(item as any).modified_price} €`
                      : `${item.price} €`}
                  </Text>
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

/** Palette VERTE (verte & blanche) */
const COLOR_CARD_BG = '#ECFDF5';   // vert 50 – fond de case
const COLOR_LEFT_BG = '#D1FAE5';   // vert 100 – bande gauche
const COLOR_BORDER  = '#A7F3D0';   // vert 200 – bordure
const COLOR_ICON    = '#059669';   // vert 600 – icône

const COLOR_LABEL   = '#111827';
const COLOR_VALUE   = '#6B7280';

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
  orderId: { color: '#0077cc', fontWeight: 'bold', fontSize: 14, flex: 1 },
  routeContainer: { flex: 2.5, alignItems: 'center', justifyContent: 'center' },
  city: { fontWeight: 'bold', fontSize: 14, color: '#000' },
  arrow: { fontSize: 12, color: '#777', marginVertical: 4 },
  statusContainer: { marginLeft: 8 },
  statusBadge: {
    backgroundColor: '#FFA500',
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  detailsGrid: { marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },

  /** ----- Cases internes (vertes, deux parties + icônes) ----- */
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

  /** divers */
  detailCardInvisible: { flex: 1 },
  label: { fontWeight: '800', color: COLOR_LABEL, fontSize: 13, marginBottom: 2 },
  value: { color: COLOR_VALUE, fontSize: 12 },
  productsTitle: { fontWeight: 'bold', fontSize: 14, color: '#059669', marginBottom: 8 },
  productCard: { backgroundColor: '#ECFDF5', borderRadius: 8, padding: 8, marginBottom: 6 },
  productText: { fontSize: 13, color: '#333' },

  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
});
