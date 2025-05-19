// Confirmation1.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../../types';

type Confirmation1NavProp  =
  StackNavigationProp<RootStackParamList, 'Confirmation1'>;
type Confirmation1RouteProp =
  RouteProp<RootStackParamList, 'Confirmation1'>;

export default function Confirmation1() {
  const navigation = useNavigation<Confirmation1NavProp>();
  const route      = useRoute<Confirmation1RouteProp>();
  const params     = route.params;

  const handleNext = () => {
    navigation.navigate('Confirmation2', params);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerBackground} />

      <View style={styles.body}>
        <View style={styles.centerContent}>
          {/* Remplacé l’icône vectorielle par un emoji */}
          <Text style={styles.emoji}>💳</Text>
          <Text style={styles.text}>
            Merci de valider votre moyen de paiement
          </Text>
        </View>

        <View style={styles.buttonWrapper}>
          <TouchableOpacity
            style={styles.button}
            onPress={handleNext}
          >
            <Text style={styles.buttonText}>
              Moyens de paiement
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerBackground: {
    height: 60,
    backgroundColor: '#0077b6',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
    justifyContent: 'space-between',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  text: {
    marginTop: 0,
    fontSize: 17,
    textAlign: 'center',
  },
  buttonWrapper: {
    alignItems: 'center',
    marginBottom: 50,
  },
  button: {
    backgroundColor: '#0066A2',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
    width: Math.min(width - 40, 330),
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
