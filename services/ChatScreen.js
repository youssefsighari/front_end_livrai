// services/ChatScreen.js

import React, { useEffect, useState } from 'react';
import {
  View,
  TextInput,
  Button,
  FlatList,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import socket from './socket';
import { joinConversation } from './conversationService';

export default function ChatScreen({ route }) {
  const { conversationId, senderId } = route.params;
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState('');

  useEffect(() => {
    // Rejoindre la conversation Socket
    joinConversation(conversationId);

    // Écouter les nouveaux messages
    socket.on('new_message', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    // Charger les messages existants
    fetchMessages();

    return () => {
      socket.off('new_message');
    };
  }, [conversationId]);

  const fetchMessages = async () => {
    try {
      const response = await fetch(
        `http://192.168.100.180:3000/conversations/${conversationId}/messages`
      );
      const data = await response.json();
      setMessages(data);
    } catch (err) {
      console.error('Erreur fetch messages :', err);
    }
  };

  const sendMessage = () => {
    if (!content.trim()) return;

    socket.emit('send_message', {
      conversationId,
      senderId,
      content,
    });
    setContent('');
  };

  const renderItem = ({ item }) => {
    const isSent = item.senderId === senderId;

    return (
      <View
        style={[
          styles.messageContainer,
          isSent ? styles.messageRight : styles.messageLeft,
        ]}
      >
        <View
          style={[
            styles.bubble,
            isSent ? styles.bubbleRight : styles.bubbleLeft,
          ]}
        >
          <Text
            style={[
              styles.messageText,
              isSent ? styles.messageTextSent : styles.messageTextReceived,
            ]}
          >
            {item.content}
          </Text>
          {/*
            Optionnel : afficher l’heure sous forme de petite légende
            <Text style={styles.timeText}>
              {new Date(item.createdAt).toLocaleTimeString()}
            </Text>
          */}
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <FlatList
            data={messages}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.flatList}
          />

          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Écrire un message…"
              value={content}
              onChangeText={setContent}
              style={styles.input}
            />
            <Button title="Envoyer" onPress={sendMessage} />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  flatList: {
    padding: 16,
  },
  messageContainer: {
    marginVertical: 4,
    flexDirection: 'row',
    maxWidth: '80%',
  },
  // Alignement pour message reçu (à gauche)
  messageLeft: {
    justifyContent: 'flex-start',
  },
  // Alignement pour message envoyé (à droite)
  messageRight: {
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
  },
  bubble: {
    padding: 10,
    borderRadius: 8,
  },
  // Bulle côté gauche (gris clair)
  bubbleLeft: {
    backgroundColor: '#E5E5EA',
    borderTopLeftRadius: 0,
  },
  // Bulle côté droit (bleu)
  bubbleRight: {
    backgroundColor: '#0B93F6',
    borderTopRightRadius: 0,
  },
  // Texte pour messages reçus
  messageTextReceived: {
    color: '#000',
  },
  // Texte pour messages envoyés
  messageTextSent: {
    color: '#FFF',
  },
  /*
  timeText: {
    fontSize: 10,
    color: '#555',
    marginTop: 4,
    textAlign: 'right',
  },
  */
  inputContainer: {
    flexDirection: 'row',
    padding: 8,
    borderTopWidth: 1,
    borderColor: '#DDD',
    backgroundColor: '#FFF',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 20,
    paddingHorizontal: 12,
    marginRight: 8,
    height: 40,
    backgroundColor: '#FFF',
  },
});
