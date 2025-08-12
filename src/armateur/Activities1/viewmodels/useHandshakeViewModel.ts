import { useEffect, useState } from 'react';
import { fetchAcceptedOffers, Offre } from '../services/handshakeService';

export function useHandshakeViewModel() {
  const [offers, setOffers] = useState<Offre[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchAcceptedOffers();
        setOffers(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Erreur chargement des offres acceptées :', error);
        setOffers([]); // évite tout état incohérent
      }
    })();
  }, []);

  const handleToggleExpand = (id: number) =>
    setExpandedId(prev => (prev === id ? null : id));

  return { offers, expandedId, handleToggleExpand };
}
