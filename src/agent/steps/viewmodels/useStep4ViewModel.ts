// viewmodels/useStep4ViewModel.ts
import { useMemo } from 'react';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList, Coord } from '../../../../types';

type Step4RouteProp = RouteProp<RootStackParamList, 'Step4'>;
type Step4NavProp   = StackNavigationProp<RootStackParamList, 'Step4'>;

export function useStep4ViewModel() {
  const navigation = useNavigation<Step4NavProp>();
  const route      = useRoute<Step4RouteProp>();
  const {
    departure,
    departureCoord,
    arrival,
    arrivalCoord,
    title,
    category,
    distance,
    products,
    deliveryDate,
  } = route.params;

  const displayDate = useMemo(
    () => (deliveryDate ? new Date(deliveryDate) : new Date()),
    [deliveryDate]
  );

  const parsedProducts = useMemo(
    () =>
      typeof products === 'string'
        ? JSON.parse(products) as { label: string; quantity: number }[]
        : products,
    [products]
  );

  const goToConfirmation = () => {
    navigation.navigate('Confirmation1', {
      departure,
      departureCoord,
      arrival,
      arrivalCoord,
      title,
      category,
      products: parsedProducts,
      distance,
      deliveryDate,
    });
  };

  return {
    departure,
    departureCoord,
    arrival,
    arrivalCoord,
    title,
    category,
    distance,
    displayDate,
    parsedProducts,
    goToConfirmation,
  };
}
