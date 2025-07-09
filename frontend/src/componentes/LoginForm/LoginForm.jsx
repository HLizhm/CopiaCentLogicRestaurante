import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Input } from '../Inputs/Inputs.jsx';
import { loginSchema } from '../../schemas/login.js';
import { useSelector, useDispatch } from 'react-redux';
import { saveUserProfileStart, saveUserProfileSuccess } from '../../stores/userSlice.js';

import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import './LoginForm.css';


// Types of users
const users = [
    { value: 'manager', label: 'Administrador' },
    { value: 'cashier', label: 'Cajero' },
    { value: 'waiter', label: 'Mesero' },
];

const LoginForm = () => {
    const dispatch = useDispatch();
    const { isLoading, profile} = useSelector((state) => state.user);

    const handleSubmit = (values, { setSubmitting }) => {
        dispatch(saveUserProfileStart()); // Loading: true
        console.log('Sending data...')
        setTimeout(() => {
            console.log(JSON.stringify(values, null, 2));
            dispatch(saveUserProfileSuccess(values));
            setSubmitting(false);
        }, 1000);
    }

    return (
        <Formik
            validationSchema={loginSchema}
            initialValues={{
                user: profile?.user || users[0].value,
                email: profile?.email || '',
                password: profile?.password || '',
            }}
            onSubmit={handleSubmit} >

            {({ isSubmitting }) => (
                <Form className='form'>
                    <h2 className='form-title'>CentLogic Abarrotes</h2>
                    {isSubmitting && isLoading && <div className='login-spinner-container'>
                        <LoadingSpinner />
                    </div>}
                    <h3 className='login-title'>Iniciar sesión</h3>
                    <div className='form-group'>
                        <Field as={Input} name='user' label='Seleccione su usuario' type='select' options={users} autoComplete='current-user' />
                        <ErrorMessage component='div' className='error-message' name="user" />
                        <Field as={Input} name='email' label='Ingrese su correo:' type='email' autoComplete='email' />
                        <ErrorMessage component='div' className='error-message' name="email" />
                        <Field as={Input} name='password' label='Ingrese su contraseña:' type='password' autoComplete='current-password' />
                        <ErrorMessage component='div' className='error-message' name="password" />
                    </div>
                    <button type="submit"
                        className=' button form-submit-button' disabled={isSubmitting || isLoading}>
                        <span><strong>Ingresar</strong></span>
                    </button>
                    <div className='divider'>
                        <span className=''>O continue con</span>
                    </div>
                    <button className='button acount-button' disabled={isSubmitting || isLoading}>
                        <img src='frontend/src/assets/icons/google-icon28x28.svg' className='acount-button-img' />
                        <span className='acount-button-span'>Google</span>
                    </button>
                    <span>Al ingresar acepta los términos y condiciones</span>
                </Form>
            )}
        </Formik>
    )
}

export default LoginForm;