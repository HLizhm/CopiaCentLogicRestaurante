import { CustomButton } from '../CustomButton/CustomButton';
import { useSelector, useDispatch } from 'react-redux';
import { updateTableStatus } from '../../stores/tablesStore';
import { IoMdClose } from 'react-icons/io';
import './TableStatusModal.css';
import { useState } from 'react';

const tableStatus = [
    { value: 'disponible', label: 'Disponible' },
    { value: 'mantenimiento', label: 'Mantenimiento' },
    { value: 'reservada', label: 'Reservada' },
    { value: 'ocupada', label: 'Ocupada' },
]

export const TableStatusModal = ({ tableData }) => {

    const { token } = useSelector(state => state.auth);
    const [changingData, setChangingData] = useState(false);
    const [isReserved, setIsReserved] = useState(false);
    const [newData, setNewData] = useState({
        status: '',
        reservationTime: '',
        reservationCustomer: '',
    })
    const [reservationCustomer, setReservationCustomer] = useState({
        name: '',
        phone: '',
        email: '',
        partySize: '',
    });
    const tableId = tableData._id;
    const dispatch = useDispatch();

    const ReservationForm = () => {
        return (
            <>
                <label htmlFor='reservationTime' className='reservation-form__label'>Fecha de reservación:</label>
                <input
                    className='reservation-form__input'
                    name='reservationTime'
                    id='reservationTime'
                    value={newData.reservationTime}
                    onChange={handleNewDataInputChange}
                    type='date'
                />
                <label htmlFor='name' className='reservation-form__label'>Nombre del cliente:</label>
                <input
                    className='reservation-form__input'
                    name='name'
                    id='name'
                    value={reservationCustomer.name}
                    onChange={handleCustomerInputChange}
                    type='text'
                />
                <label htmlFor='phone' className='reservation-form__label'>Teléfono:</label>
                <input
                    className='reservation-form__input'
                    name='phone'
                    id='phone'
                    value={reservationCustomer.phone}
                    onChange={handleCustomerInputChange}
                    type='tel'
                />
                <label htmlFor='email' className='reservation-form__label'>Correo Electrónico:</label>
                <input
                    className='reservation-form__input'
                    name='email'
                    id='email'
                    value={reservationCustomer.email}
                    onChange={handleCustomerInputChange}
                    type='email'
                />
                <label htmlFor='partySize' className='reservation-form__label'>Número de invitados:</label>
                <input
                    className='reservation-form__input'
                    name='partySize'
                    id='party-size'
                    value={reservationCustomer.partySize}
                    onChange={handleCustomerInputChange}
                    type='number'
                />
            </>
        )
    }

    const handleSubmit = () => {
        newData.reservationCustomer = reservationCustomer;
        try {
            dispatch(updateTableStatus({ token, tableId, newData }))
            handleDisplayModal();
        } catch (error) {
            console.error('Error al cambiar el estado de la mesa: ', error);
        };
    };

    const handleCustomerInputChange = (e) => {
        setReservationCustomer({
            ...reservationCustomer,
            [e.target.name]: e.target.value,
        });
    };

    const handleNewDataInputChange = (e) => {
        setChangingData(true);
        setNewData({
            ...newData,
            [e.target.name]: e.target.value,
        });
    };

    const handleDisplayModal = () => {
        document.querySelector(`.table-${tableId}`).classList.toggle('disabled');
    }

    const handleSelectChange = (e) => {
        setIsReserved(e.target.value === 'reservada');
    }

    const TableInfo = () => {
        return (
            <div className='table-info-container'>
                <div className='table-data'>
                    <span>MESA NO.{tableData.number}</span>
                </div>
                <div className='table-data'>
                    <span>CAPACIDAD: {tableData.capacity}</span>
                </div>
                <div className='table-data'>
                    <span>ESTADO: {tableData.status}</span>
                </div>
                <div className='table-data'>
                    <span>UBICACIÓN: {tableData.location}</span>
                </div>
                {tableData.status === 'reservada' ?
                    <>
                        <div className='table-data'>
                            <span>HORA DE RESERVACIÓN: {tableData.reservationTime}</span>
                        </div>
                        <div className='table-data'>
                            <span>RESERVÓ: {tableData.reservationCustomer?.name}</span>
                        </div>
                    </> : null
                }
            </div>
        )
    }

    return (
        <div className={`table-modal-container table-${tableId} disabled`}>
            <div className={`table-status-modal`}>
                <CustomButton icon={<IoMdClose />}
                    extraClass='table-status-modal__close-button'
                    action={handleDisplayModal} />
                <p className='table-status-modal__message'>
                    Detalles de la mesa:
                </p>
                <TableInfo />
                <div className='table-status-modal__inputs-container'>
                    <select
                        className='table-status-modal__select'
                        name='status'
                        id={`table-${tableId}-select`}
                        value={newData.status}
                        onChange={(e) => {
                            handleNewDataInputChange(e)
                            handleSelectChange(e)
                        }}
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
                    {isReserved && <ReservationForm />}
                </div>
                <CustomButton text='Guardar' extraClass='table-status-modal__save-button' disabled={!changingData} action={handleSubmit} />
            </div>
        </div>
    )
}
