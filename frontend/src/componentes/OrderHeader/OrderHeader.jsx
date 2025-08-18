import { CustomButton } from '../CustomButton/CustomButton';
import './OrderHeader.css';

export const OrderHeader = ({goBack, tableNumber}) => {

  return (
    <div className='order-header'>
        <CustomButton text='regresar' className='order-header__go-back-button' onClick={goBack}/>
        <div className='order-header__waiter-info'>
            <span>Mesa {tableNumber}</span>
        </div>
    </div>
  )
}
