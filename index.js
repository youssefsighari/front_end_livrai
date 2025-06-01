// index.js
import 'react-native-gesture-handler';
/**
 * @format
 */

import { AppRegistry } from 'react-native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';

import App from './App';
import { name as appName } from './app.json';

GoogleSignin.configure({
  webClientId: '863480903786-1172c2ndck2btn3vtj2ur57ib63fscdj.apps.googleusercontent.com',
   offlineAccess: false,
   scopes: ['profile', 'email'],
   // si besoin iOS :
   // iosClientId: '…-apps.googleusercontent.com',
 });
 console.log('✅ GoogleSignin configuré globalement');

// ─── Crée le channel Android dès que possible ───
async function prepareNotificationChannel() {
  try {
    await notifee.createChannel({
      id: 'default',
      name: 'Notifications',
      importance: AndroidImportance.HIGH,
    });
    console.log('✅ Channel "default" ready');
  } catch (err) {
    console.error('❌ Failed to create channel:', err);
  }
}
prepareNotificationChannel();
// ────────────────────────────────────────────────

// ---------------- Handler background ----------------
messaging().setBackgroundMessageHandler(async remoteMessage => {
  try {
    await notifee.displayNotification({
      title: remoteMessage.notification?.title,
      body:  remoteMessage.notification?.body,
      android: {
        channelId: 'default',
        importance: AndroidImportance.HIGH,
      },
    });
    console.log('🔔 Background notification displayed');
  } catch (err) {
    console.error('❌ Background notification error:', err);
  }
});
// ----------------------------------------------------

AppRegistry.registerComponent(appName, () => App);
