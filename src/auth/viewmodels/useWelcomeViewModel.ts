import { useCallback } from 'react';
import type { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types';
import { useNavigation } from '@react-navigation/native';

type WelcomeScreenProp = StackNavigationProp<RootStackParamList, 'Welcome'>;

export function useWelcomeViewModel() {
  const navigation = useNavigation<WelcomeScreenProp>();

  const onLoginPress = useCallback(() => {
    navigation.navigate('Login');
  }, [navigation]);

  const onRegisterPress = useCallback(() => {
    navigation.navigate('ChooseRoleScreen');
  }, [navigation]);      

  return {
    onLoginPress,
    onRegisterPress,
  };
}
