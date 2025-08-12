// agent/Activities1/pendingService.ts
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
  status: string;
  view_status: string;
  produits?: { libelle?: string; quantite?: number }[];
};

const API_BASE = 'http://192.168.100.180:3000/api';

export async function fetchPendingOffers(): Promise<Offre[]> {
  const userId = await AsyncStorage.getItem('user_id');
  if (!userId) return [];

  const url = `${API_BASE}/offres/offres-agent/${userId}`;
  const response = await axios.get<Offre[]>(url);
  return response.data;
}
