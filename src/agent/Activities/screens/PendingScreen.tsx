// src/screens/PendingScreen.tsx
import React from 'react'
import { View, StyleSheet } from 'react-native'
import { usePendingViewModel } from '../viewmodels/usePendingViewModel'
import { PendingView } from '../components/PendingView'

export default function PendingScreen() {
  const { offres, expandedId, toggleExpand, refresh } = usePendingViewModel()

  return (
    <View style={styles.container}>
      <PendingView
        offres={offres}
        expandedId={expandedId}
        toggleExpand={toggleExpand}
        onRefresh={refresh}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
})
