import * as yup from 'yup';

export const tableStatusModalSchema = yup.object().shape({
    reservationTime: yup.string().required('Fecha de reservación requerida'),
    name: yup.string().required('Nombre Requerido'),
    email: yup.string().email('Correo inválido').required('Correo requerido'),
    phone: yup.string().required('Teléfono requerido'),
    partySize: yup.number()
        .positive('Número de invitados inválido')
        .required('Número de invitado requerido'), 
})