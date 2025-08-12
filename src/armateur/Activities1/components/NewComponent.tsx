import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import type { Offre } from '../services/newService';

type Props = {
  offres: Offre[];
  expandedId: number | null;
  handleToggleExpand: (id: number) => void;
};

// --- helper: retourne "YYYY-MM-DD" quel que soit le format en entrée ---
const toYMD = (value: any): string => {
  if (!value) return '-';
  if (typeof value === 'string') {
    const m = value.match(/^\d{4}-\d{2}-\d{2}/);
    if (m) return m[0];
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

export function NewComponent({ offres, expandedId, handleToggleExpand }: Props) {
  const navigation = useNavigation<any>();

  const renderItem = ({ item }: { item: Offre }) => {
    const isExpanded = item.id === expandedId;
    return (
      <TouchableOpacity style={styles.card} onPress={() => handleToggleExpand(item.id)}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.orderId}>{item.title}</Text>
          <View style={styles.routeContainer}>
            <Text style={styles.city}>{item.departure}</Text>
            <Text style={styles.arrow}>▼</Text>
            <Text style={styles.city}>{item.arrival}</Text>
          </View>
          <View style={styles.statusContainer}>
            <Text
              style={[
                styles.statusBadge,
                item.view_status === 'new' ? styles.newBadge : styles.pendingBadge,
              ]}
            >
              {item.view_status === 'new' ? 'New' : 'Pending'}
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

            {/* Bouton */}
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.modifyButton}
                onPress={() =>
                  navigation.navigate('ModifyOfferScreen', {
                    id: item.id,
                    price: item.price ?? 0,
                    departure: item.departure,
                    arrival: item.arrival,
                    delivery_date: toYMD(item.delivery_date),
                    total_distance: item.total_distance,
                    from: 'AgentNew',
                  })
                }
              >
                <Text style={styles.modifyText}>Modify offer</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={offres.filter(o => o.view_status === 'new')}
        keyExtractor={i => i.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
        ListEmptyComponent={<Text style={styles.emptyText}>Aucune offre disponible</Text>}
      />
    </View>
  );
}

/** Palette violette (lavande) */
const COLOR_CARD_BG = '#F5F3FF';   // fond de case
const COLOR_LEFT_BG = '#EDE9FE';   // bande gauche
const COLOR_BORDER  = '#DDD6FE';   // bordure
const COLOR_ICON    = '#6D28D9';   // icône

const styles = StyleSheet.create({
  /* header et carte: inchangés */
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
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  newBadge: { backgroundColor: '#D946EF' },
  pendingBadge: { backgroundColor: '#FFA500' },

  detailsGrid: { marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },

  /** --- CASES en 2 parties (icône + texte) --- */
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

  /* produits + bouton (inchangés) */
  label: { fontWeight: 'bold', color: '#111827', marginBottom: 4, fontSize: 13 },
  value: { color: '#6B7280', fontSize: 12 },
  productsTitle: { fontWeight: 'bold', fontSize: 14, color: '#7C3AED', marginBottom: 8 },
  productCard: { backgroundColor: '#EEF2FF', borderRadius: 8, padding: 8, marginBottom: 6 },
  productText: { fontSize: 13, color: '#333' },

  buttonRow: { flexDirection: 'row', marginTop: 12, borderRadius: 8, overflow: 'hidden' },
  modifyButton: {
    flex: 1,
    backgroundColor: '#EDE9FE',
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 1,
    borderLeftColor: '#DDD6FE',
  },
  modifyText: { color: '#6D28D9', fontWeight: 'bold', fontSize: 14 },

  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
});
