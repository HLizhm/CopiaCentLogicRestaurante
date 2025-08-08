import { createTable } from '../../stores/tablesStore';
import { useDispatch, useSelector } from 'react-redux';
import { createTableSchema } from '../../schemas/createTableSchema';
import { Formik, Form, ErrorMessage } from 'formik';
import { FormInput } from '../Inputs/FormInput';
import { IoMdClose } from 'react-icons/io';
import './CreateTableModal.css';
import { CustomButton } from '../CustomButton/CustomButton';
import { useState } from 'react';

export const CreateTableModal = () => {
    const dispatch = useDispatch();
    const [tableType, setTableType] = useState('');
    const [isBusy, setIsBusy] = useState(false);
    const [isReserved, setIsReserved] = useState(false);
    const { token } = useSelector(state => state.auth);

    const handleSubmit = async (values) => {
        dispatch(createTable({ token, body: values }));
    }

    const handleCloseModal = () => {
        document.querySelector('.form-modal-container').classList.remove('active');
    }

    const handleFieldChange = (e, handleChange) => {
        handleChange(e);
        if (e.target.value === 'ocupada') {
            setIsBusy(true);
        } else if (e.target.value === 'reservada') {
            setIsReserved(true);
        } else {
            setIsBusy(false);
            setIsReserved(false);
        }
    }

    const ReservationForm = () => {
        return (
            <>
                <label htmlFor='reservationTime' className='create-form__label'>Fecha de reservación:</label>
                <FormInput
                    name='reservationTime'
                    id='reservationTime'
                    type='date'
                />
                <label htmlFor='name' className='create-form__label'>Nombre del cliente:</label>
                <FormInput
                    name='name'
                    id='name'
                    type='text'
                />
                <label htmlFor='phone' className='create-form__label'>Teléfono:</label>
                <FormInput
                    name='phone'
                    id='phone'
                    type='tel'
                />
                <label htmlFor='email' className='create-form__label'>Correo Electrónico:</label>
                <FormInput
                    name='email'
                    id='email'
                    type='email'
                />
                <label htmlFor='partySize' className='create-form__label'>Número de invitados:</label>
                <FormInput
                    name='partySize'
                    id='partySize'
                    type='number'
                />
            </>
        )
    }

    const BusyForm = () => {
        return (<>
            <label htmlFor='currentOrder' className='create-form__label'>Orden actual:</label>
            <FormInput
                name='currentOrder'
                id='currentOrder'
            />
        </>)
    }

    return (
        <Formik
            validationSchema={createTableSchema}
            initialValues={{
                capacity: '',
                number: '',
                status: '',
            }}
            onSubmit={handleSubmit}
        >
            {({ handleChange }) => {
                return (
                    <div className='form-modal-container'>
                        <Form className='create-form'>
                            <CustomButton icon={<IoMdClose />} extraClass='close-modal-button' action={handleCloseModal} />
                            <span className='create-form__span'>Datos de la mesa</span>
                            <div className='create-form__errors'>
                                <ErrorMessage component={'span'} name='status' />
                                <ErrorMessage component={'span'} name='number' />
                                <ErrorMessage component={'span'} name='capacity' />
                            </div>
                            <FormInput
                                placeholder="ESTADO"
                                name="status"
                                id="status"
                                onChange={(e) => handleFieldChange(e, handleChange)}
                            />
                            <FormInput
                                placeholder="NUMERO"
                                name="number"
                                id="number"
                                type='number'
                            />
                            <FormInput
                                placeholder="CAPACIDAD"
                                name="capacity"
                                id="capacity"
                                type='number'
                            />
                            {isReserved ? <ReservationForm /> : null}
                            {isBusy ? <BusyForm /> : null}
                            <CustomButton text="Crear" extraClass='create-form__submit-button' type='submit' />
                        </Form>
                    </div>
                )
            }}
        </Formik>
    )
}
