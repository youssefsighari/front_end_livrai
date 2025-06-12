import React from 'react'
import Step2View from '../components/Step2View'
import { useStep2ViewModel } from '../viewmodels/useStep2ViewModel'
console.log('▶ useStep2ViewModel =', useStep2ViewModel);
console.log('▶ Step2View        =', Step2View);


export default function Step2Screen() {
  const vm = useStep2ViewModel()
  return (
    <Step2View
      mapRef={vm.mapRef}
      departure={vm.departure}
      departureCoord={vm.departureCoord}
      marker={vm.marker}
      arrival={vm.arrival}
      onPlaceSelected={vm.handlePlaceSelected}
      onNext={vm.goNext}
    />
  )
}
