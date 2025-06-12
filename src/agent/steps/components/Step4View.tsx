// Step4View.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useStep4ViewModel } from '../viewmodels/useStep4ViewModel';

export default function Step4View() {
  const vm = useStep4ViewModel();
  const { height } = Dimensions.get('window');

  return (
    <View style={styles.container}>
      <View style={styles.headerBackground} />
      <Text style={styles.pageTitle}>Planifiez votre offre</Text>

      <View style={[styles.card, { height: height * 0.55 }]}>
        <Text style={styles.cardTitle}>Titre : {vm.title}</Text>

        <View style={styles.grid}>
          <View style={styles.gridItem}>
            <Ionicons name="cart-outline" size={24} color="#0077b6" />
            <Text style={styles.gridLabel}>Departure</Text>
            <Text style={styles.gridValue}>{vm.departure}</Text>
          </View>

          <View style={styles.gridItem}>
            <Ionicons name="navigate-outline" size={24} color="#0077b6" />
            <Text style={styles.gridLabel}>Destination</Text>
            <Text style={styles.gridValue}>{vm.arrival}</Text>
          </View>

          <View style={styles.gridItem}>
            <Ionicons name="map-outline" size={24} color="#0077b6" />
            <Text style={styles.gridLabel}>Total Distance</Text>
            <Text style={styles.gridValue}>{vm.distance}</Text>
          </View>

          <View style={styles.gridItem}>
            <Ionicons name="calendar-outline" size={24} color="#0077b6" />
            <Text style={styles.gridLabel}>Livraison le</Text>
            <Text style={styles.gridValue}>
              {vm.displayDate.toLocaleDateString('fr-FR')}
            </Text>
          </View>
        </View>

        {vm.parsedProducts.length > 0 && (
          <View style={styles.productsContainer}>
            <Text style={styles.productsTitle}>Liste des produits :</Text>
            <FlatList
              data={vm.parsedProducts}
              keyExtractor={(_, idx) => String(idx)}
              renderItem={({ item }) => (
                <View style={styles.productCard}>
                  <View style={styles.productRow}>
                    <Ionicons name="cube-outline" size={18} color="#0077b6" />
                    <Text style={styles.productText}>
                      Libellé : {item.label}
                    </Text>
                  </View>
                  <View style={styles.productRow}>
                    <Ionicons name="layers-outline" size={18} color="#0077b6" />
                    <Text style={styles.productText}>
                      Quantité : {item.quantity} Unités
                    </Text>
                  </View>
                </View>
              )}
            />
          </View>
        )}

        <View style={styles.offerFooter}>
          <Text style={styles.offerLabel}>Offer post fee :</Text>
          <Text style={styles.offerValue}>3 €</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.sendButton} onPress={vm.goToConfirmation}>
        <Text style={styles.sendButtonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerBackground: {
    height: 60,
    backgroundColor: '#0077b6',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  container: {
    flex: 1,
    backgroundColor: '#f7f8fa',
    paddingHorizontal: 20,
    paddingTop: 100,
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0077b6',
    textAlign: 'center',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 15,
    elevation: 5,
    shadowColor: '#ccc',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0077b6',
    marginBottom: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 8,
    marginBottom: 8,
    alignItems: 'center',
  },
  gridLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginTop: 4,
  },
  gridValue: {
    fontSize: 12,
    color: '#555',
    marginTop: 2,
    textAlign: 'center',
  },
  productsContainer: {
    marginTop: 20,
  },
  productsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0077b6',
    marginBottom: 10,
  },
  productCard: {
    backgroundColor: '#eaf4f8',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  productText: {
    marginLeft: 8,
    fontSize: 13,
    color: '#333',
  },
  offerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
    marginTop: 10,
  },
  offerLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
  offerValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#6f42c1',
  },
  sendButton: {
    backgroundColor: '#0077b6',
    paddingVertical: 15,
    borderRadius: 10,
    marginHorizontal: 20,
    position: 'absolute',
    bottom: 80,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
