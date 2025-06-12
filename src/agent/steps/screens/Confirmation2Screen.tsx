import React from 'react';
import Confirmation2View from '../components/Confirmation2View';
import { useConfirmation2ViewModel } from '../viewmodels/useConfirmation2ViewModel';

export default function Confirmation2Screen() {
  const { handlePay } = useConfirmation2ViewModel();
  return <Confirmation2View onPay={handlePay} />;
}
