// agent/Activities/handshakeService.ts
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Produit = {
  libelle: string;
  quantite: number;
};

export type Offre = {
  id: number;
  title: string;
  departure: string;
  arrival: string;
  delivery_date: string;
  total_distance: string;
  label: string;
  quantity: number;
  price: number;
  produits?: Produit[];
};

const API_BASE = 'http://192.168.100.180:3000/api';

export async function fetchAcceptedOffers(): Promise<Offre[]> {
  const userId = await AsyncStorage.getItem('user_id');
  if (!userId) return [];

  const url = `${API_BASE}/offres/mes-offres-acceptees/armateur/${userId}`;
  const response = await axios.get<Offre[]>(url);
  return response.data;
}
