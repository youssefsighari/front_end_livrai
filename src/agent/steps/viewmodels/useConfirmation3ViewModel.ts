// useConfirmation3ViewModel.ts
import { useCallback } from 'react';
import type { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import type { RootStackParamList } from '../../../../types';

type Confirmation3NavProp = StackNavigationProp<RootStackParamList, 'Confirmation3'>;

export function useConfirmation3ViewModel() {
  const navigation = useNavigation<Confirmation3NavProp>();

  const goHome = useCallback(() => {
    navigation.navigate('Step1');
  }, [navigation]);

  return { goHome };
}
