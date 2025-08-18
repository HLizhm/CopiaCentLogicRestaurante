import { Modal } from '../Modal/Modal';
import 'ProductSelectionStep.css';

export const ProductSelectionStep = ({ tableId }) => {
    return (
        <Modal className='product-selection'>
            <div className='product-selection__header'>
                <span>Selecciona los ingredientes</span>
                <span>Capturar orden</span>
            </div>
            <div className='product-selection__grid'>
                <div className='product-selection__ing-buttons'>
                </div>
                <div className='product-selection__get-order'></div>
            </div>
        </Modal>
    )
}
