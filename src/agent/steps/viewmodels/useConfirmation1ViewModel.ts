// viewmodels/useConfirmation1ViewModel.ts
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../../../../types';

type Confirmation1NavProp  = StackNavigationProp<RootStackParamList, 'Confirmation1'>;
type Confirmation1RouteProp = RouteProp<RootStackParamList, 'Confirmation1'>;

export function useConfirmation1ViewModel() {
  const navigation = useNavigation<Confirmation1NavProp>();
  const route      = useRoute<Confirmation1RouteProp>();
  const params     = route.params;

  const handleNext = () => {
    navigation.navigate('Confirmation2', params);
  };

  return { handleNext };
}
