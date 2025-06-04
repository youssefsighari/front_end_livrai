// App.tsx
import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

// ← AJOUTS POUR FCM/NOTIF
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';
// FIN AJOUTS

import WelcomeScreen from './auth/WelcomeScreen';
import ChooseRole from './auth/ChooseRole';
import Register from './auth/register';
import ForgotPassword from './auth/screens/ForgotPassword';
import OtpVerification from './auth/screens/OtpVerification';
import ResetPassword from './auth/screens/ResetPassword';

// écrans login / client
import LoginScreen from './auth/login';
import StepsStack from './StepsStack';
import ClientActivities from './client/Activities';
import AccountScreen from './client/Profil';

// écrans agent
import AgentHome from './agent/home';
import Profil1 from './agent/Profil1';
import AgentActivities from './agent/Activities1/index';
import ModifyOffer from './agent/Activities1/ModifyOffer';

// écran Chat
import ChatScreen from './services/ChatScreen';
import ConversationsList from './services/ConversationsList';


// Root Stack
const RootStack = createStackNavigator();
// Bottom Tab
const Tab = createBottomTabNavigator();
// Agent specific Stack
const AgentStack = createStackNavigator();

function AgentStackScreen() {
  return (
    <AgentStack.Navigator screenOptions={{ headerShown: false }}>
      <AgentStack.Screen name="AgentActivities" component={AgentActivities} />
      <AgentStack.Screen name="AgentModifyOffer" component={ModifyOffer} />
    </AgentStack.Navigator>
  );
}

function MainTabs() {
  const [role, setRole] = React.useState<string | null>(null);

  // ─── 1) Enregistrement du token FCM & création du channel (au démarrage) ───
  React.useEffect(() => {
    (async () => {
      try {
        const authStatus = await messaging().requestPermission();
        if (
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL
        ) {
          // Crée le channel Android
          await notifee.createChannel({
            id: 'default',
            name: 'Notifications',
            importance: AndroidImportance.HIGH,
          });
          // Récupère le token
          const fcmToken = await messaging().getToken();
          console.log('🔑 FCM Token obtenu :', fcmToken);
          await messaging().subscribeToTopic('agents');
          console.log('🔔 Abonné au topic "agents"');
          // Enregistre-le côté backend
          const userId = await AsyncStorage.getItem('user_id');
          if (userId && fcmToken) {
            await fetch('http://192.168.1.32:5000/register-token', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ userId: Number(userId), token: fcmToken }),
            });
            console.log('✅ Token FCM enregistré pour userId=', userId);
          }
        }
      } catch (err) {
        console.error('❌ Erreur enregistrement FCM:', err);
      }
    })();
  }, []); // ne tourne qu’une fois

  // ─── 2) Installation des handlers de notification (toujours actifs) ───
  React.useEffect(() => {
    // Foreground
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      try {
        await notifee.displayNotification({
          title: remoteMessage.notification?.title,
          body: remoteMessage.notification?.body,
          android: { channelId: 'default' },
        });
      } catch (err) {
        console.error('❌ Erreur displayNotification:', err);
      }
    });

    // Background
    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      try {
        await notifee.displayNotification({
          title: remoteMessage.notification?.title,
          body: remoteMessage.notification?.body,
          android: { channelId: 'default' },
        });
      } catch (err) {
        console.error('❌ Erreur background displayNotification:', err);
      }
    });

    return () => {
      unsubscribe();
    };
  }, []); // ne tourne qu’une fois

  // ─── Récupération du rôle pour navigations ───
  React.useEffect(() => {
    AsyncStorage.getItem('role').then((r) => setRole(r));
  }, []);

  if (role === null) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (role === 'client') {
    return (
      <Tab.Navigator
        initialRouteName="Home"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: true,
          tabBarIcon: ({ color, size }) => {
            let iconName = '';
            if (route.name === 'Home') iconName = 'home-outline';
            if (route.name === 'Activité') iconName = 'basket-outline';
            if (route.name === 'ConversationsList') iconName = 'chatbubble-outline';
            if (route.name === 'Account') iconName = 'person-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#fff',
          tabBarInactiveTintColor: '#fff',
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabLabel,
        })}
      >
        <Tab.Screen name="Home" component={StepsStack} />
        <Tab.Screen name="Activité" component={ClientActivities} />
        <Tab.Screen name="ConversationsList" component={ConversationsList} />
        <Tab.Screen name="Account" component={AccountScreen} />
      </Tab.Navigator>
    );
  }

  // rôle agent
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarIcon: ({ color, size }) => {
          let iconName = '';
          if (route.name === 'Home') {
            iconName = 'home-outline';
          } else if (route.name === 'Activité') {
            iconName = 'basket-outline';
          } else if (route.name === 'ConversationsList') {
            iconName = 'chatbubble-outline';
          } else if (route.name === 'Account') {
            iconName = 'person-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#fff',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
      })}
    >
      <Tab.Screen name="Home" component={AgentHome} />
      <Tab.Screen name="Activité" component={AgentStackScreen} />
      <Tab.Screen name="ConversationsList" component={ConversationsList} />
      <Tab.Screen
        name="Account"
        component={Profil1}
        options={{ tabBarLabel: 'Mon Compte' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '863480903786-s1ukfap7tnio77ij0grkvfi2ikqkb3d5.apps.googleusercontent.com',
      offlineAccess: false,
      scopes: ['profile', 'email'],
    });
  }, []);

  return (
    <NavigationContainer>
      <RootStack.Navigator
        initialRouteName="Welcome"
        screenOptions={{ headerShown: false }}
      >
        <RootStack.Screen name="Login" component={LoginScreen} />
        <RootStack.Screen name="MainTabs" component={MainTabs} />
        <RootStack.Screen name="Welcome" component={WelcomeScreen} />
        <RootStack.Screen name="ChooseRole" component={ChooseRole} />
        <RootStack.Screen name="register" component={Register} />
        <RootStack.Screen name="ForgotPassword" component={ForgotPassword} />
        <RootStack.Screen name="OtpVerification" component={OtpVerification} />
        <RootStack.Screen name="ResetPassword" component={ResetPassword} />
        <RootStack.Screen name="Chat" component={ChatScreen} />
        <RootStack.Screen name="ConversationsList" component={ConversationsList} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  tabBar: {
    backgroundColor: '#0077b6',
    height: 60,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    position: 'absolute',
    overflow: 'hidden',
  },
  tabLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
});
