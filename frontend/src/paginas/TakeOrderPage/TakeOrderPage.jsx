import { OrderCreationFlow } from '../../componentes/OrderCreationFlow/OrderCreationFlow';
import SideBar from '../../componentes/SideBar/SideBar';
import './TakeOrderPage.css';

const TakeOrderPage = () => {
  return (
    <div className='take-order-page'>
      <SideBar />
      <OrderCreationFlow />
    </div>
  )
}

export default TakeOrderPage;