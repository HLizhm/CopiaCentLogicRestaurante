import { Formik, Form, Field, ErrorMessage } from 'formik';
import { FormInput } from '../Inputs/FormInput.jsx';
import { loginSchema } from '../../schemas/login.js';
import { useSelector, useDispatch } from 'react-redux';
import { fetchLogin, resetErrors } from '../../stores/authContext';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import '../../styles/forms.css'
import './LoginForm.css';

const LoginForm = () => {
    const user = useSelector((state) => state.user); // Initialize the user state
    const { isLoading, error, errorsList, isAuthenticated } = user;
    const dispatch = useDispatch();

    useEffect(() => { dispatch(resetErrors()) }, [dispatch])

    return (
        <div className='form-container'>
            <Formik
                validationSchema={loginSchema}
                initialValues={{
                    email: '',
                    password: '',
                }}
                onSubmit={async (values, { setSubmitting }) => {
                    dispatch(fetchLogin(values));
                    setSubmitting(false);
                }} >

                {({ isSubmitting }) => (
                    <Form className='form'>
                        <h2 className='form-title'>CentLogic Restaurant</h2>
                        <div className='top-container'>
                            {(isSubmitting || isLoading) ? <LoadingSpinner /> : null}
                            {(errorsList && !isLoading) &&
                                <ul className='errors-list'>
                                    {errorsList.map(error => <li className='error-message' key={errorsList.indexOf(error)}>{error}</li>)}
                                </ul>}
                            {(error && !isLoading) && <span className='error-message'>{error}</span>}
                            {isAuthenticated && <span className='sucess-message'>Registro exitoso!</span>}
                        </div>
                        <h3 className='form-subtitle'>Iniciar sesión</h3>
                        <div className='form-group'>
                            <Field as={FormInput} name='email' label='Ingrese su correo:' type='email' autoComplete='email' />
                            <ErrorMessage component='div' className='error-message' name="email" />
                            <Field as={FormInput} name='password' label='Ingrese su contraseña:' type='password' autoComplete='current-password' />
                            <ErrorMessage component='div' className='error-message' name="password" />
                        </div>
                        <button type="submit"
                            className=' button form-submit-button' disabled={isSubmitting || isLoading}>
                            <span><strong>Ingresar</strong></span>
                        </button>
                    </Form>
                )}
            </Formik>
            <div className='form-footer'>
                <div className='divider'>
                    <span className=''>O continue con</span>
                </div>
                <button className='button acount-button' disabled={isLoading}>
                    <img src='/src/assets/icons/google-icon28x28.svg' className='acount-button-img' />
                    <span className='acount-button-span'>Google</span>
                </button>
                <Link to="/register">Registrarse</Link>
                <span className='bottom-message'>Al ingresar acepta los términos y condiciones</span>
            </div>
        </div>
    )
}

export default LoginForm;