import * as yup from 'yup';

export const loginSchema = yup.object().shape({
    email: yup.string().email('Correo inválido').required('Campo Requerido'),
    password: yup.string().required('Campo Requerido'),
});