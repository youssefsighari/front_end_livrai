// agent/Activities1/PendingScreen.tsx
import React from 'react';
import { PendingComponent } from '../components/PendingComponent';
import { usePendingViewModel } from '../viewmodels/usePendingViewModel';

export default function PendingScreen() {
  const { offres, expandedId, handleToggleExpand } = usePendingViewModel();

  return (
    <PendingComponent
      offres={offres}
      expandedId={expandedId}
      handleToggleExpand={handleToggleExpand}
    />
  );
}
