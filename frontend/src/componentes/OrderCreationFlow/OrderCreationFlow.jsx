import { useState } from 'react';
import { OrderTypeStep } from '../OrderTypeStep/OrderTypeStep';
import { TableSelectionStep } from '../TableSelectionStep/TableSelectionStep';
import { OrderSelectionStep } from '../OrderSelectionStep/OrderSelectionStep';

// Steps to do:
/*
  1. OrderTypeStep
  1.1. Abrir Mesa -> TableSelectionStep -> ProductSelectionStep
  1.2. Pick up ->  ProductSelectionStep
  All of it finally goes to the tableManagementPage
*/

const OrderCreationFlow = () => {

  const [stepsHistory, setStepsHistory] = useState(['orderType']);
  const [extraData, setExtraData] = useState({});
  const currentStep = stepsHistory[stepsHistory.length - 1];

  const goToStep = (step) => {
    setStepsHistory(prev => [...prev, step]);
  };

  const goBack = () => {
    if (stepsHistory.length > 1) {
      setStepsHistory(prev => prev.slice(0, -1))
    }
  }

  const getExtraData = (data) => {
    setExtraData(data);
  }

  switch (currentStep) {
    case 'orderType':
      return <OrderTypeStep changeStep={goToStep} />
    case 'tableSelection':
      return <TableSelectionStep changeStep={goToStep} getExtraData={getExtraData} />
    case 'orderSelectionStep':
      return <OrderSelectionStep changeStep={goToStep} goBack={goBack} tableData={extraData.table} />
  }
}

export default OrderCreationFlow;