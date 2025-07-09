import * as yup from 'yup';

export const loginSchema = yup.object().shape({
    user: yup.string().required('Campo Requerido'),
    email: yup.string().email('Correo inválido').required('Campo Requerido'),
    password: yup.string().required('Campo Requerido'),
});