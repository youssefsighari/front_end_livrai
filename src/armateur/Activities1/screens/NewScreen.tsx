// agent/Activities/NewScreen.tsx
import React from 'react';
import { NewComponent } from '../components/NewComponent';
import { useNewViewModel } from '../viewmodels/useNewViewModel';

export default function NewScreen() {
  const { offres, expandedId, handleToggleExpand } = useNewViewModel();

  return (
    <NewComponent
      offres={offres}
      expandedId={expandedId}
      handleToggleExpand={handleToggleExpand}
    />
  );
}
