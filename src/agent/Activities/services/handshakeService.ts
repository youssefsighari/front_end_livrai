import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'

export type Produit = {
  libelle: string
  quantite: number
}

export type Offre = {
  id: number
  departure: string
  arrival: string
  title: string
  delivery_date?: string
  total_distance?: number
  label: string
  quantity: number
  price: number
  produits: Produit[]
}


export async function getUserId(): Promise<string | null> {
  return AsyncStorage.getItem('user_id')
}


export async function fetchConfirmedOffers(userId: string): Promise<Offre[]> {
  const resp = await axios.get<Offre[]>(
    `http://192.168.100.180:3000/api/offres/mes-offres-acceptees/${userId}`
  )
  return resp.data.map(o => ({ ...o, produits: o.produits || [] }))
}
