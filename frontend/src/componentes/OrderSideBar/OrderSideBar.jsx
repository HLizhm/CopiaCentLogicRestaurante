import { CustomButton } from '../CustomButton/CustomButton';
import './OrderSideBar.css';

export const OrderSideBar = () => {
  return (
    <div className='order-sidebar'>
        <span className='order-sidebar__title'>Orden No.50</span>
        <input className='order-sidebar__search-product' placeholder='Buscar producto'/>
        <section className='order-sidebar__info-section'>
            <span className='order-sidebar__title'>Producto</span>
            <ol className='order-sidebar__products-list'>
            </ol>
        </section>
        <CustomButton text='Cancelar' className='order-sidebar__button order-cancel-button' />
        <CustomButton text='Confirmar' className='order-sidebar__button order-confirm-button' />
    </div>
  )
}
