// agent/Activities/HandshakeScreen.tsx
import React from 'react';
import { HandshakeComponent } from '../components/HandshakeView';
import { useHandshakeViewModel } from '../viewmodels/useHandshakeViewModel';

export default function HandshakeScreen() {
  const { offers, expandedId, handleToggleExpand } = useHandshakeViewModel();

  return (
    <HandshakeComponent
      offers={offers}
      expandedId={expandedId}
      handleToggleExpand={handleToggleExpand}
    />
  );
}
