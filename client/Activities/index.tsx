// client/Activities/index.tsx
import React, { useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'
import Pending       from './pending'
import CounterOffre  from './contreoffre'
import Handshake     from './handshake'

type ScreenKey = 'Offers' | 'Pending' | 'Handshake'
const filters = ['Offers', 'Pending', 'Handshake'] as const

export default function Activities() {
  const [screen, setScreen] = useState<ScreenKey>('Pending')

  const renderScreen = () => {
    switch (screen) {
      case 'Offers':    return <CounterOffre />
      case 'Pending':   return <Pending />
      case 'Handshake': return <Handshake />
    }
  }

  return (
    <View style={styles.container}>
      {/* HEADER COMMUN */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Activities</Text>
      </View>

      {/* BARRE DE FILTRES SOUS LE HEADER */}
      <View style={styles.filterWrapper}>
        {filters.map(filter => {
          const isActive = filter === screen
          return (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                isActive && styles.filterButtonActive,
              ]}
              onPress={() => setScreen(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  isActive && styles.filterTextActive,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          )
        })}
      </View>

      {/* CONTENU */}
      <View style={{ flex: 1 }}>
        {renderScreen()}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    backgroundColor:   '#005fa3',
    paddingTop:        25,
    paddingBottom:     20,
    paddingHorizontal: 20,
    borderBottomLeftRadius:  20,
    borderBottomRightRadius: 20,
    alignItems:        'center',
  },
  headerTitle: {
    color:    '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  filterWrapper: {
    backgroundColor: '#eaf1f9',
    borderRadius:    20,
    marginHorizontal:16,
    marginTop:       14,
    padding:         4,
    flexDirection:   'row',
    justifyContent:  'center',
  },
  filterButton: {
    paddingVertical:   8,
    paddingHorizontal: 16,
    borderRadius:      20,
  },
  filterButtonActive: {
    backgroundColor: '#1D4ED8',
  },
  filterText: {
    color:      '#000',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#fff',
  },
})
