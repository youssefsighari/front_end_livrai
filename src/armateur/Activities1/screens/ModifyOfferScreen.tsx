import React from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../../types';
import { useModifyOfferViewModel } from '../viewmodels/useModifyOfferViewModel';
import { ModifyOfferView } from '../components/ModifyOfferView';

type ModifyOfferNavProp = NativeStackNavigationProp<RootStackParamList, 'ModifyOfferScreen'>;
type ModifyOfferRouteProp = RouteProp<RootStackParamList, 'ModifyOfferScreen'>;

export default function ModifyOfferScreen() {
  const navigation = useNavigation<ModifyOfferNavProp>();
  const route = useRoute<ModifyOfferRouteProp>();
  const { id, price } = route.params;

  const { editablePrice, setEditablePrice, sendCounterOffer } = useModifyOfferViewModel(
    price,
    () => navigation.goBack()
  );

  return (
    <ModifyOfferView
      editablePrice={editablePrice}
      onChangePrice={setEditablePrice}
      onSubmit={() => sendCounterOffer(id)}
      onBack={() => navigation.goBack()}
    />
  );
}  