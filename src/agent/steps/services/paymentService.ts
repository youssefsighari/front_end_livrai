import axios from 'axios';

const API_BASE = 'http://192.168.100.180:3000/api';

export async function createPayPalOrder(): Promise<string> {
  const res = await axios.post(`${API_BASE}/payments/create-payment`);
  return res.data.id as string;
}

export interface OffrePayload {
  user_id: number;
  departure: string;
  arrival: string;
  delivery_date: string;
  title: string;
  category: string;
  price: null;
  total_distance: number;
}
export async function createOffre(payload: OffrePayload): Promise<number> {
  const res = await axios.post(`${API_BASE}/offres`, payload);
  return res.data.offreId as number;
}

export interface ProduitItem { libelle: string; quantite: number; }
export async function createProduits(
  offreId: number,
  produits: ProduitItem[]
): Promise<void> {
  await axios.post(`${API_BASE}/produits`, {
    offre_id: offreId,
    produits
  });
}
