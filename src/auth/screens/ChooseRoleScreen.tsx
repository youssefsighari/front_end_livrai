// src/screens/ChooseRoleScreen.tsx
import React from 'react';
import ChooseRoleView from '../components/ChooseRoleView';
import { useChooseRoleViewModel } from '../viewmodels/useChooseRoleViewModel';

export default function ChooseRoleScreen() {
  const vm = useChooseRoleViewModel();
  return <ChooseRoleView {...vm} />;
}
