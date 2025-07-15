import * as yup from 'yup';

export const registerSchema = yup.object().shape({
    role: yup.string().required('Rol Requerido'),
    name: yup.string().required('Nombre Requerido'),
    email: yup.string().email('Correo Inválido').required('Correo Requerido'),
    password: yup.string()
        .required('Contraseña Requerida')
        .min(6, 'Mínimo 6 carácteres')
})