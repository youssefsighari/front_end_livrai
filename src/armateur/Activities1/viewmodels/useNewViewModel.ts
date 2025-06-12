// agent/Activities/useNewViewModel.ts
import { useEffect, useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { fetchNewOffers, Offre } from '../services/newService';

export function useNewViewModel() {
  const [offres, setOffres] = useState<Offre[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const fetchOffres = async () => {
    try {
      const data = await fetchNewOffers();
      setOffres(data);
    } catch (error) {
      console.error('Erreur lors de la récupération des offres :', error);
    }
  };

  useEffect(() => {
    fetchOffres();
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchOffres();
    }, [])
  );

  const handleToggleExpand = (id: number) =>
    setExpandedId(prev => (prev === id ? null : id));

  return { offres, expandedId, handleToggleExpand };
}
