// src/screens/CounterOfferScreen.tsx
import React from 'react'
import { View, StyleSheet } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useCounterOfferViewModel } from '../viewmodels/useCounterOfferViewModel'
import { CounterOfferView } from '../components/CounterOfferView'

export default function CounterOfferScreen() {
  const navigation = useNavigation<any>()
  const { counterOffers, expandedId, toggleExpand, handleAccept, handleDecline } =
    useCounterOfferViewModel(navigation.navigate)

  return (
    <View style={styles.container}>
      <CounterOfferView
        counterOffers={counterOffers}
        expandedId={expandedId}
        toggleExpand={toggleExpand}
        onAccept={handleAccept}
        onDecline={handleDecline}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
})
