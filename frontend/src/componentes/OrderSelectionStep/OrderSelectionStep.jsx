import { OrderSideBar } from '../OrderSideBar/OrderSideBar';
import { OrderHeader } from '../OrderHeader/OrderHeader';
import { CategorySelectionStep } from '../CategorySelectionStep/CategorySelectionStep';
import './OrderSelectionStep.css';

export const OrderSelectionStep = ({ goBack, tableData }) => {
  return (
    <div className='order-selection'>
      <OrderHeader goBack={goBack} tableNumber={tableData.number} />
      <div className='order-selection__div'>
        <CategorySelectionStep />
        <OrderSideBar />
      </div>
    </div>
  )
}
