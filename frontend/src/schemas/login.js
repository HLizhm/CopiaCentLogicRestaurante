import * as yup from 'yup';

export const loginSchema = yup.object().shape({
    email: yup.string().email('Correo inválido').required('Correo Requerido'),
    password: yup.string()
        .min(6, 'Mínimo 6 carácteres')
        .required('Contraseña Requerida'),
});