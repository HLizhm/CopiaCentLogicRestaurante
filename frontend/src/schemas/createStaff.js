import * as yup from 'yup';

export const createStaffSchema = yup.object().shape({
    name: yup.string().required('Nombre Requerido'),
    email: yup.string().email('Correo Inválido').required('Correo Requerido'),
    password: yup.string()
        .required('Contraseña Requerida')
        .min(6, 'Mínimo 6 carácteres'),
    role: yup.string()
        .required('Rol Requerido')
        .oneOf(['gerente', 'cajero', 'mesero'], 'Rol inválido'),
    restaurantId: yup.string().required('Restaurante Requerido')
})
