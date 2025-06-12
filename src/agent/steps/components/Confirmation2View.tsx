import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

export interface Confirmation2Props {
  onPay(): void;
}

export default function Confirmation2View({ onPay }: Confirmation2Props) {
  return (
    <View style={styles.container}>
      <View style={styles.headerBackground} />

      <TouchableOpacity style={styles.paymentOption}>
        <FontAwesome5 name="paypal" size={24} color="#003087" />
        <Text style={styles.paymentText}>PayPal</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={onPay}
      >
        <Text style={styles.buttonText}>
          Valider et Payer avec PayPal
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerBackground: {
    height: 60,
    backgroundColor: '#0077b6',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    position: 'absolute',
    top: 0, left: 0, right: 0,
    zIndex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 60,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  paymentText: {
    marginLeft: 10,
    fontSize: 20,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#0066A2',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
