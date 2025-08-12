import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import axios from 'axios';

export default function ConversationsList() {
  const [conversations, setConversations] = useState([]);
  const [readStatus, setReadStatus] = useState({});
  const navigation = useNavigation();

  const fetchConversations = useCallback(async () => {
    try {
      const storedId = await AsyncStorage.getItem('user_id');
      if (!storedId) {
        console.warn('Aucun user_id trouvé dans AsyncStorage');
        setConversations([]);
        return;
      }
      const userId = Number(storedId);
      const response = await axios.get(
        `http://192.168.100.180:3000/api/conversations/user/${userId}`
      );
      setConversations(response.data);

      // Initialiser uniquement les nouvelles conversations à "non-lues"
      setReadStatus((prev) => {
        const updatedStatus = { ...prev };
        response.data.forEach((conv) => {
          if (updatedStatus[conv.id] === undefined) {
            updatedStatus[conv.id] = false;
          }
        });
        return updatedStatus;
      });
    } catch (error) {
      console.error('Erreur récupération conversations :', error);
      setConversations([]);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchConversations();
    }, [fetchConversations])
  );

  const onPressConversation = async (convId) => {
    const storedId = await AsyncStorage.getItem('user_id');
    const userId = storedId ? Number(storedId) : null;

    setReadStatus((prev) => ({ ...prev, [convId]: true }));

    navigation.navigate('Chat', {
      conversationId: convId,
      senderId: userId,
    });
  };

  const renderConversation = ({ item }) => {
    const lastMessage = item.messages && item.messages.length > 0
      ? item.messages[0].content
      : 'Aucun message';

    const isUnread = readStatus[item.id] === false;

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => onPressConversation(item.id)}
      >
        <View style={styles.cardContent}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, isUnread && styles.boldText]}>
              Conversation #{item.id}
            </Text>
            <Text style={[styles.message, isUnread && styles.boldText]}>
              {lastMessage}
            </Text>
          </View>
          {isUnread && <View style={styles.unreadDot} />}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Conversations</Text>
      </View>
      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderConversation}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucune conversation.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
   header: {
    backgroundColor: '#005fa3',
    paddingTop: 25,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  card: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
  },
  message: {
    color: '#555',
    marginTop: 4,
  },
  boldText: {
    fontWeight: 'bold',
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#007bff',
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: '#999',
  },
});
