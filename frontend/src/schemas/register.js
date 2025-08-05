import * as yup from 'yup';

export const registerSchema = yup.object().shape({
    name: yup.string().required('Nombre Requerido'),
    email: yup.string().email('Correo Inválido').required('Correo Requerido'),
    password: yup.string()
        .required('Contraseña Requerida')
        .min(6, 'Mínimo 6 carácteres'),
    restaurantName: yup.string().required('Nombre del restaurante requerido'),
    restaurantAddress: yup.string().required('Dirección del restaurante requerida'),
    restaurantPhone: yup.string().required('Teléfono del restaurante requerido'),
    restaurantEmail: yup.string().email('Email del restaurante inválido').required('Email del restaurante requerido')
})