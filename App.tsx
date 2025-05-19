import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, View, StyleSheet } from 'react-native';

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
import AgentActivities from './agent/Activities1/index';
import ModifyOffer from './agent/Activities1/ModifyOffer';

// Root Stack
const RootStack = createStackNavigator();
// Bottom Tab
const Tab = createBottomTabNavigator();
// Agent specific Stack
const AgentStack = createStackNavigator();

function AgentStackScreen() {
  return (
    <AgentStack.Navigator screenOptions={{ headerShown: false }}>
      <AgentStack.Screen
        name="AgentActivities"
        component={AgentActivities}
      />
      <AgentStack.Screen
        name="AgentModifyOffer"
        component={ModifyOffer}
      />
    </AgentStack.Navigator>
  );
}

function MainTabs() {
  const [role, setRole] = React.useState<string | null>(null);

  React.useEffect(() => {
    AsyncStorage.getItem('role').then(r => setRole(r));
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
            if (route.name === 'Account') iconName = 'person-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#fff',
          tabBarInactiveTintColor: '#fff',
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabLabel,
        })}
      >
        <Tab.Screen name="Home" component={StepsStack} options={{ title: 'Home' }} />
        <Tab.Screen
          name="Activité"
          component={ClientActivities}
          options={{ title: 'Activité' }}
        />
        <Tab.Screen
          name="Account"
          component={AccountScreen}
          options={{ title: 'Account' }}
        />
      </Tab.Navigator>
    );
  }

  // agent
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarIcon: ({ color, size }) => {
          const icon = route.name === 'Home' ? 'home-outline' : 'basket-outline';
          return <Ionicons name={icon} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#fff',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
      })}
    >
      <Tab.Screen name="Home" component={AgentHome} options={{ title: 'Home' }} />
      <Tab.Screen
        name="Activité"
        component={AgentStackScreen}
        options={{ title: 'Activité' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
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
        <RootStack.Screen name="register"   component={Register} />
        <RootStack.Screen name="ForgotPassword"   component={ForgotPassword} /> 
        <RootStack.Screen name="OtpVerification"   component={OtpVerification}/>
        <RootStack.Screen name="ResetPassword"   component={ResetPassword}/>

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
