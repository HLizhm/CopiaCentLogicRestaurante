import './Modal.css';

export const Modal = ({ isOpen, onClose, children, className='' }) => {
    if (!isOpen) return  null;
    return (
        <div className={`modal-container is-open-${isOpen} ${className}`} role='dialog' aria-modal='true'>
            <div className='modal' onClick={e => e.stopPropagation()}>
                <button className='modal__close-button' onClick={onClose} aria-label='Cerrar modal'>X</button>
                {children}
            </div>
        </div>
    )
}
