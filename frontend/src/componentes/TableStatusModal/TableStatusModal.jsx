import { CustomButton } from '../CustomButton/CustomButton';
import { useSelector, useDispatch } from 'react-redux';
import { updateTableStatus } from '../../stores/tablesStore';
import { Modal } from '../Modal/Modal';
import { useState } from 'react';
import { ReservationForm } from '../ReservationForm/ReservationForm';
import { TableInfoBlock } from '../TableInfoBlock/TableInfoBlock';
import './TableStatusModal.css';

const tableStatus = [
    { value: 'disponible', label: 'Disponible' },
    { value: 'mantenimiento', label: 'Mantenimiento' },
    { value: 'reservada', label: 'Reservada' },
    { value: 'ocupada', label: 'Ocupada' },
]

export const TableStatusModal = ({ tableData, isOpen, onClose }) => {
    const { token } = useSelector(state => state.auth);
    const [changingData, setChangingData] = useState(false);
    const [isReserved, setIsReserved] = useState(false);
    const tableId = tableData._id;
    const [newStatus, setNewStatus] = useState('');
    const dispatch = useDispatch();

    const handleSelectChange = (e) => {
        setIsReserved(e.target.value === 'reservada');
        setChangingData(true);
        setNewStatus(e.target.value);
    }

    const handleSubmit = () => {
        try {
            dispatch(updateTableStatus({ token, tableId, newData: { status: newStatus } }))
        } catch (error) {
            console.error('Error al cambiar el estado de la mesa: ', error);
        }
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <p className='table-status-modal__message'>
                Detalles de la mesa:
            </p>
            <TableInfoBlock tableData={tableData} />
            <select
                className='table-status-modal__select'
                name='status'
                id={`table-${tableId}-select`}
                onChange={handleSelectChange}
            >
                <option className='table-status-modal__option' value={''} disabled>Cambiar estado</option>
                {tableStatus.map((status, index) =>
                    <option
                        className='table-status-modal__option'
                        value={status.value}
                        key={`status-${index}`}>
                        {status.label}
                    </option>
                )}
            </select>
            {isReserved && <ReservationForm tableId={tableId} />}
            {!isReserved && <CustomButton text='Guardar' extraClass='table-status-modal__save-button' disabled={!changingData} action={handleSubmit} />}
        </Modal>
    )
}
