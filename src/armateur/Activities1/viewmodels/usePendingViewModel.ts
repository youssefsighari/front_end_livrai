// agent/Activities1/usePendingViewModel.ts
import { useEffect, useState } from 'react';
import { fetchPendingOffers, Offre } from '../services/pendingService';

export function usePendingViewModel() {
  const [offres, setOffres] = useState<Offre[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchPendingOffers();
        setOffres(data);
      } catch (error) {
        console.error('Erreur lors de la récupération des offres :', error);
      }
    })();
  }, []);

  const handleToggleExpand = (id: number) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return { offres, expandedId, handleToggleExpand };
}
