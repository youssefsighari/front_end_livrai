import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// 1. Importe ici tes écrans
import Step1 from './client/steps/Step1';
import Step2 from './client/steps/Step2';
import Step3         from './client/steps/Step3';
import Step4         from './client/steps/Step4';
import Confirmation1 from './client/steps/Confirmation1';
import Confirmation2 from './client/steps/Confirmation2';
import Confirmation3 from './client/steps/Confirmation3';


// … ajoute les autres StepX si besoin

// 2. Initialise ton Stack
const Stack = createStackNavigator();

// 3. Exporte le composant qui retournera ton Navigator
export default function StepsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false, // on masque les headers natifs
      }}
    >
      {/* 4. Déclare chaque écran du flow */}
      <Stack.Screen name="Step1" component={Step1} />
      <Stack.Screen name="Step2" component={Step2} />
      <Stack.Screen name="Step3" component={Step3} />
<Stack.Screen name="Step4" component={Step4} />
<Stack.Screen name="Confirmation1" component={Confirmation1} />
<Stack.Screen name="Confirmation2" component={Confirmation2} />
<Stack.Screen name="Confirmation3" component={Confirmation3} />

      {/* … autres Stack.Screen */}
    </Stack.Navigator>
  );
}
