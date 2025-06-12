// src/screens/HandshakeScreen.tsx
import React from 'react'
import { View, StyleSheet } from 'react-native'
import { useHandshakeViewModel } from '../viewmodels/useHandshakeViewModel'
import { HandshakeView } from '../components/HandshakeView'

export default function HandshakeScreen() {
  const { offers, expandedId, toggleExpand, refresh } = useHandshakeViewModel()

  return (
    <View style={styles.container}>
      <HandshakeView
        offers={offers}
        expandedId={expandedId}
        toggleExpand={toggleExpand}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
})
