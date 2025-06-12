// src/screens/HomeScreen.tsx
import React from 'react'
import { HomeView } from '../components/HomeView'
import { useHomeViewModel } from '../viewmodels/useHomeViewModel'

export default function HomeScreen() {
  const vm = useHomeViewModel()

  return (
    <HomeView
      newOffers={vm.newOffers}
      propositions={vm.propositions}
      expandedId={vm.expandedId}
      showAllNew={vm.showAllNew}
      showAllPropositions={vm.showAllPropositions}
      toggleExpand={vm.toggleExpand}
      setShowAllNew={vm.setShowAllNew}
      setShowAllPropositions={vm.setShowAllPropositions}
    />
  )
}
