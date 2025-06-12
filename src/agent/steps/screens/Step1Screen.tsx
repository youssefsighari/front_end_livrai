import React from 'react'
import Step1View from '../components/Step1View'
import { useStep1ViewModel } from '../viewmodels/useStep1ViewModel'

export default function Step1Screen() {
  const vm = useStep1ViewModel()
  return (
    <Step1View
      mapRef={vm.mapRef}
      marker={vm.marker}
      departure={vm.departure}
      onPlaceSelected={vm.handlePlaceSelected}
      onNext={vm.goNext}
    />
  )
}
