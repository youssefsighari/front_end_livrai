// NotificationsScreen.tsx
import React, { useState, useEffect } from 'react';
import { FlatList, Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const userId = auth().currentUser?.uid;

  useEffect(() => {
    if (!userId) return;
    const unsubscribe = firestore()
      .collection('notifications')
      .doc(userId)
      .collection('list')
      .orderBy('timestamp', 'desc')
      .onSnapshot(snapshot => {
        const items = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setNotifications(items);
      });
    return unsubscribe;
  }, [userId]);

  const markAsRead = (id: string) => {
    firestore()
      .collection('notifications')
      .doc(userId!)
      .collection('list')
      .doc(id)
      .update({ read: true });
  };

  return (
    <FlatList
      data={notifications}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.container}
      ListEmptyComponent={<Text style={styles.empty}>Aucune notification</Text>}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={() => markAsRead(item.id)}>
          <View style={[styles.item, item.read && styles.read]}>
            <Text style={[styles.title, item.read ? styles.readText : styles.unreadText]}>
              {item.title}
            </Text>
            <Text style={styles.body}>{item.body}</Text>
            <Text style={styles.date}>
              {item.timestamp?.toDate().toLocaleString()}
            </Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 10 },
  empty: { textAlign: 'center', marginTop: 20, color: '#666' },
  item: {
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
    elevation: 1,
  },
  read: { backgroundColor: '#f0f0f0' },
  title: { fontSize: 16, marginBottom: 4 },
  unreadText: { fontWeight: 'bold' },
  readText: { fontWeight: 'normal', color: '#444' },
  body: { fontSize: 14, marginBottom: 6, color: '#333' },
  date: { fontSize: 12, color: '#888' },
});
