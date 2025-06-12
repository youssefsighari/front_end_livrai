// agent/Home.tsx
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

type Offre = {
  id: number;
  title: string;
  departure: string;
  arrival: string;
  delivery_date: string;
  total_distance: string;
  label: string;
  quantity: number;
  price: number;
  status: string;
  view_status: string;
};

export default function Home() {
  const [offres, setOffres] = useState<Offre[]>([]);
  const [confirmedOffers, setConfirmedOffers] = useState<Offre[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [showAllNew, setShowAllNew] = useState(false);
  const [showAllPropositions, setShowAllPropositions] = useState(false);

 const fetchAllOffers = useCallback(async () => {
  try {
    const userId = await AsyncStorage.getItem('user_id');
    if (!userId) return;
    const [offresRes, confirmedRes] = await Promise.all([
      axios.get<Offre[]>(`http://192.168.100.180:3000/api/offres/offres-agent/${userId}`),
      axios.get<Offre[]>(`http://192.168.100.180:3000/api/offres/mes-offres-acceptees/armateur/${userId}`),
    ]);
    setOffres(offresRes.data);
    setConfirmedOffers(confirmedRes.data);
  } catch (error) {
    console.error('❌ Erreur lors du chargement des offres :', error);
  }
}, []);


  useEffect(() => {
    fetchAllOffers();
  }, [fetchAllOffers]);

  useFocusEffect(
    useCallback(() => {
      fetchAllOffers();
    }, [fetchAllOffers])
  );

  const handleToggleExpand = (id: number) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const renderItem = ({ item }: { item: Offre }) => {
    const isExpanded = item.id === expandedId;
    const badgeStyle =
      item.view_status === 'new'
        ? styles.newBadge
        : item.view_status === 'pending'
        ? styles.pendingBadge
        : styles.handshakeBadge;
    const badgeText =
      item.view_status === 'new'
        ? 'New'
        : item.view_status === 'pending'
        ? 'Pending'
        : 'Confirmed';

    return (
      <TouchableOpacity style={styles.card} onPress={() => handleToggleExpand(item.id)}>
        <View style={styles.cardHeader}>
          <Text style={styles.orderId}>{item.title}</Text>
          <View style={styles.routeContainer}>
            <Text style={styles.city}>{item.departure}</Text>
            <Text style={styles.arrow}>▼</Text>
            <Text style={styles.city}>{item.arrival}</Text>
          </View>
          <View style={styles.statusContainer}>
            <Text style={[styles.statusBadge, badgeStyle]}>
              {badgeText}
            </Text>
          </View>
        </View>

        {isExpanded && <View style={styles.detailsGrid}>{/* Détails ici */}</View>}
      </TouchableOpacity>
    );
  };

  const newOffers = offres.filter(o => o.view_status === 'new');
  const pendingOffers = offres.filter(o => o.view_status === 'pending');
  const handshakeOffers = confirmedOffers.map(o => ({ ...o, view_status: 'handshake' }));
  const propositions = [...pendingOffers, ...handshakeOffers];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Home</Text>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* New Offers */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Requests recently posted</Text>
          <FlatList
            data={showAllNew ? newOffers : newOffers.slice(0, 2)}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            scrollEnabled={false}
            ListEmptyComponent={<Text style={styles.emptyText}>Aucune nouvelle offre</Text>}
          />
          <TouchableOpacity
            style={styles.checkButton}
            onPress={() => setShowAllNew(prev => !prev)}
          >
            <Text style={styles.checkButtonText}>
              {showAllNew ? 'Show less' : 'Check all requests'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Your Propositions */}
        <View style={[styles.section, { marginTop: 30 }]}>
          <Text style={styles.sectionTitle}>Your propositions</Text>
          <FlatList
            data={showAllPropositions ? propositions : propositions.slice(0, 2)}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            scrollEnabled={false}
            ListEmptyComponent={<Text style={styles.emptyText}>Aucune proposition</Text>}
          />
          <TouchableOpacity
            style={styles.checkButton}
            onPress={() => setShowAllPropositions(prev => !prev)}
          >
            <Text style={styles.checkButtonText}>
              {showAllPropositions ? 'Show less' : 'Check your propositions'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    backgroundColor: '#005fa3',
    paddingTop: 25,
    paddingBottom: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },

  section: { paddingHorizontal: 16, marginTop: 20 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1e293b',
  },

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
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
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
  handshakeBadge: { backgroundColor: '#10B981' },

  checkButton: {
    marginTop: 10,
    backgroundColor: '#005fa3',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  checkButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },

  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },

  detailsGrid: { marginTop: 10 },
});
