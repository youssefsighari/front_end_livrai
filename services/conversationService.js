// services/conversationService.js
import socket from './socket'; 
// ↑ même dossier, on met ./socket

export function joinConversation(conversationId) {
  socket.emit('join_conversation', conversationId);
}

// Si tu veux exposer d’autres méthodes liées à Socket.IO, tu peux aussi faire :
export function sendMessage(conversationId, senderId, content) {
  socket.emit('send_message', { conversationId, senderId, content });
}
