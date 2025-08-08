import * as yup from 'yup';

export const createTableSchema = yup.object().shape({
    number: yup.number().required('Número Requerido'),
    status: yup.string().required('Estado Requerido'),
    capacity: yup.number().required('Capacidad Requerida'),
});