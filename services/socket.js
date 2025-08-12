// services/socket.js
import { io } from 'socket.io-client';

const SOCKET_URL = 'http://192.168.100.180:3000';

const socket = io(SOCKET_URL, {
  transports: ['websocket'],
  jsonp: false,
});

export default socket;
