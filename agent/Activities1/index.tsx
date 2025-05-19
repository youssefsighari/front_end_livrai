// agent/Activities1/index.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import Pending    from './pending';
import Handshake  from './handshake';
import NewRequest from './new';

console.log('Pending →', Pending);
console.log('Handshake →', Handshake);
console.log('NewRequest →', NewRequest);


type ScreenKey = 'Pending' | 'Handshake' | 'New';
const filters = ['Pending', 'Handshake', 'New'] as const;

export default function AgentActivities() {
  const [screen, setScreen] = useState<ScreenKey>('Pending');

  const renderScreen = () => {
    switch (screen) {
      case 'Pending':   return <Pending />;
      case 'Handshake': return <Handshake />;
      case 'New':       return <NewRequest />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Agent Activities</Text>
      </View>
      <View style={styles.filterWrapper}>
        {filters.map(f => {
          const active = f === screen;
          return (
            <TouchableOpacity
              key={f}
              style={[styles.filterButton, active && styles.filterButtonActive]}
              onPress={() => setScreen(f)}
            >
              <Text style={[styles.filterText, active && styles.filterTextActive]}>
                {f}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={{ flex: 1 }}>{renderScreen()}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#005fa3',
    paddingTop: 25,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    alignItems: 'center',
  },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  filterWrapper: {
    backgroundColor: '#eaf1f9',
    borderRadius: 20,
    marginHorizontal: 16,
    marginTop: 14,
    padding: 4,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  filterButtonActive: {
    backgroundColor: '#1D4ED8',
  },
  filterText: {
    color: '#000',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#fff',
  },
});
