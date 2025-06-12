import React from 'react';
import { WelcomeView } from '../components/WelcomeView';
import { useWelcomeViewModel } from '../viewmodels/useWelcomeViewModel';

export default function WelcomeScreen() {
  const { onLoginPress, onRegisterPress } = useWelcomeViewModel();

  return (
    <WelcomeView
      onLoginPress={onLoginPress}
      onRegisterPress={onRegisterPress}
    />
  );
}
