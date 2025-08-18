import { Formik, ErrorMessage, Field, Form } from "formik";
import { updateTableStatus } from "../../stores/tablesStore";
import './ReservationForm.css';
import { useDispatch, useSelector } from "react-redux";

const initialValues = {
    reservationTime: '',
    name: '',
    email: '',
    phone: '',
    partySize: '',
}

export const ReservationForm = ({ tableId }) => {
    const dispatch = useDispatch();
    const { token } = useSelector(state => state.auth);
    const handleCustomSubmit = (values, { resetForm }) => {
        resetForm();
        const newData = {
            status: 'reservada',
            reservationTime: values.reservationTime,
            reservationCustomer: {
                name: values.name,
                email: values.email,
                phone: values.phone,
                partySize: values.partySize,
            },
        };
        try {
            dispatch(updateTableStatus({ token, tableId, newData }))
        } catch (error) {
            console.error('Error al enviar formulario', error)
        }
    }

    return (
        <Formik
            initialValues={initialValues}
            onSubmit={handleCustomSubmit}
        >
            {() => (
                <Form className='reservation-form'>
                    <label htmlFor='reservationTime' className='reservation-form__label'>Fecha de reservación:</label>
                    <Field
                        className='reservation-form__input'
                        name='reservationTime'
                        id='reservationTime'
                        type='date'
                    />
                    <ErrorMessage component={'span'} className="reservation-form__error" name='reservationTime' />
                    <label htmlFor='name' className='reservation-form__label'>Nombre del cliente:</label>
                    <Field
                        className='reservation-form__input'
                        name='name'
                        id='name'
                        autoComplete='name'
                    />
                    <ErrorMessage component={'span'} className="reservation-form__error" name='name' />
                    <label htmlFor='phone' className='reservation-form__label'>Teléfono:</label>
                    <Field
                        className='reservation-form__input'
                        name='phone'
                        id='phone'
                        autoComplete='phone'
                        type='tel'
                    />
                    <ErrorMessage component={'span'} className="reservation-form__error" name='phone' />
                    <label htmlFor='email' className='reservation-form__label'>Correo Electrónico:</label>
                    <Field
                        className='reservation-form__input'
                        name='email'
                        id='email'
                        autoComplete='email'
                        type='email'
                    />
                    <ErrorMessage component={'span'} className="reservation-form__error" name='email' />
                    <label htmlFor='party-size' className='reservation-form__label'>Número de invitados:</label>
                    <Field
                        className='reservation-form__input'
                        name='partySize'
                        id='party-size'
                        type='number'
                    />
                    <ErrorMessage component={'span'} className="reservation-form__error" name='partySize' />
                    <button className='reservation-form__submit-button' type='submit'>Enviar</button>
                </Form>
            )}
        </Formik>
    )
}
