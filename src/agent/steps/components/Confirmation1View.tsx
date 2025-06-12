// Confirmation1View.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useConfirmation1ViewModel } from '../viewmodels/useConfirmation1ViewModel';

export default function Confirmation1View() {
  const { handleNext } = useConfirmation1ViewModel();
  const { width }     = Dimensions.get('window');
  

  return (
    <View style={styles.container}>
      <View style={styles.headerBackground} />

      <View style={styles.body}>
        <View style={styles.centerContent}>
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
    width: Math.min(Dimensions.get('window').width - 40, 330),
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
