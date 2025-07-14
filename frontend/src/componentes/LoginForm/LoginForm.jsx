import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Input } from '../Inputs/Inputs.jsx';
import { loginSchema } from '../../schemas/login.js';
import { useSelector, useDispatch } from 'react-redux';
import { saveProfile } from '../../stores/userSlice.js'
import { loginAuth } from '../../utils/loginAuth.js';

import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import './LoginForm.css';

const LoginForm = () => {
    const [error, setError] = useState(null);
    const dispatch = useDispatch();
    const user = useSelector((state) => state.user); // Initialize the user state

    return (
        <div className='form-container'>
            <Formik
                validationSchema={loginSchema}
                initialValues={{
                    email: user.email || '',
                    password: user.password || '',
                }}
                onSubmit={async (values, {setSubmitting}) => {
                    try {
                        setError(null);
                        const userData = await loginAuth(values);
                        dispatch(saveProfile(userData.data));
                        localStorage.setItem('token', userData.token); // Save token
                        console.log('Login exitoso!');
                    } catch (err) {
                        setError(err.message);
                    } finally {
                        setSubmitting(false);
                    }
                }} >

                {({ isSubmitting }) => (
                    <Form className='form'>
                        <h2 className='form-title'>CentLogic Restaurant</h2>
                        <div className='top-container'>
                            {isSubmitting && <LoadingSpinner />}
                            {error && <div className='error-message'>{error}</div>}
                        </div>
                        <h3 className='login-title'>Iniciar sesión</h3>
                        <div className='form-group'>
                            <Field as={Input} name='email' label='Ingrese su correo:' type='email' autoComplete='email' />
                            <ErrorMessage component='div' className='error-message' name="email" />
                            <Field as={Input} name='password' label='Ingrese su contraseña:' type='password' autoComplete='current-password' />
                            <ErrorMessage component='div' className='error-message' name="password" />
                        </div>
                        <button type="submit"
                            className=' button form-submit-button' disabled={isSubmitting}>
                            <span><strong>Ingresar</strong></span>
                        </button>
                    </Form>
                )}
            </Formik>
            <div className='divider'>
                <span className=''>O continue con</span>
            </div>
            <button className='button acount-button'>
                <img src='/src/assets/icons/google-icon28x28.svg' className='acount-button-img' />
                <span className='acount-button-span'>Google</span>
            </button>
            <span>Al ingresar acepta los términos y condiciones</span>
        </div>
    )
}

export default LoginForm;