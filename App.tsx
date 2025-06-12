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




//import ForgotPassword from './auth/screens/ForgotPassword';
//import OtpVerification from './auth/screens/OtpVerification';



import LoginScreen from './src/auth/screens/LoginScreen'; 
import ChooseRoleScreen from './src/auth/screens/ChooseRoleScreen';
import WelcomeScreen from './src/auth/screens/WelcomeScreen';
import RegisterScreen from './src/auth/screens/RegisterScreen';
import ForgotPasswordScreen from './src/auth/screens/ForgotPasswordScreen'; 
import OtpVerificationScreen from './src/auth/screens/OtpVerificationScreen'; 
import ResetPasswordScreen from './src/auth/screens/ResetPasswordScreen';
import Step1Screen from './src/agent/steps/screens/Step1Screen';
import Step2Screen from './src/agent/steps/screens/Step2Screen';
import Step3Screen from './src/agent/steps/screens/Step3Screen';
import Step4Screen from './src/agent/steps/screens/Step4Screen';
import Confirmation1Screen from './src/agent/steps/screens/Confirmation1Screen';
import Confirmation2Screen from './src/agent/steps/screens/Confirmation2Screen';
import Confirmation3Screen from './src/agent/steps/screens/Confirmation3Screen';
import ProfileScreen from './src/agent/profil/screens/ProfileScreen';



import HomeScreen from './src/armateur/home/screens/HomeScreen';
import ArmateurActivities from './src/armateur/Activities1/index';
import ModifyOfferScreen    from './src/armateur/Activities1/screens/ModifyOfferScreen';




import ClientActivities from './client/Activities';
import AccountScreen from './client/Profil';

import Activities from './src/agent/Activities'


// écrans agent
import AgentHome from './agent/home';
import Profil1 from './agent/Profil1';
import AgentActivities from './agent/Activities1/index';
import ModifyOffer from './agent/Activities1/ModifyOffer';
import Activities1 from './agent/Activities1/index';

// écran Chat
import ChatScreen from './services/ChatScreen';
import ConversationsList from './services/ConversationsList';

const StepStack = createStackNavigator();
function StepStackScreen() {
  return (
    <StepStack.Navigator screenOptions={{ headerShown: false }}>
      <StepStack.Screen name="Step1" component={Step1Screen} />
      <StepStack.Screen name="Step2" component={Step2Screen} />
      <StepStack.Screen name="Step3" component={Step3Screen} />
      <StepStack.Screen name="Step4" component={Step4Screen} />
      <StepStack.Screen name="Confirmation1" component={Confirmation1Screen} />
      <StepStack.Screen name="Confirmation2" component={Confirmation2Screen} />
      <StepStack.Screen name="Confirmation3" component={Confirmation3Screen} />
      
    </StepStack.Navigator>
  );
}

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

function ArmateurStackScreen() {
  return (
    <AgentStack.Navigator screenOptions={{ headerShown: false }}>
      <AgentStack.Screen name="ArmateurActivities" component={ArmateurActivities} />
      <AgentStack.Screen name="ModifyOfferScreen" component={ModifyOfferScreen} />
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
        <Tab.Screen name="Home" component={StepStackScreen} />
        <Tab.Screen name="Activité" component={Activities} />
        <Tab.Screen name="ConversationsList" component={ConversationsList} />
        <Tab.Screen name="Account" component={ProfileScreen} />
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
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Activité" component={ArmateurStackScreen} />
      <Tab.Screen name="ConversationsList" component={ConversationsList} />
      <Tab.Screen
        name="Account"
        component={Profil1}
        options={{ tabBarLabel: 'Profil' }}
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
        <RootStack.Screen name="ChooseRoleScreen" component={ChooseRoleScreen} />
        <RootStack.Screen name="RegisterScreen" component={RegisterScreen} />
        <RootStack.Screen name="ForgotPasswordScreen" component={ForgotPasswordScreen} />
        <RootStack.Screen name="OtpVerificationScreen" component={OtpVerificationScreen} />
        <RootStack.Screen name="ResetPasswordScreen" component={ResetPasswordScreen} />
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
