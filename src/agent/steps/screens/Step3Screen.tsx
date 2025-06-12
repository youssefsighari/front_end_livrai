// Step3Screen.tsx
import React from 'react';
import { useStep3ViewModel } from '../viewmodels/useStep3ViewModel';
import { Step3View }       from '../components/Step3View';

export default function Step3Screen() {
  const vm = useStep3ViewModel();
  return <Step3View {...vm} />;
}
