import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Step1 from './Step1'; // Importer le composant Step1

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Step1">
        <Stack.Screen name="Step1" component={Step1} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
