import { FormInput } from '../Inputs/FormInput.jsx';
import './RegisterForm.css';
import '../../styles/forms.css'
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useSelector, useDispatch } from 'react-redux';
import { fetchRegister, resetErrors } from '../../stores/authContext.jsx'
import { registerSchema } from '../../schemas/register.js'
import { Link } from 'react-router-dom';

import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import { useEffect } from 'react';

const roles = [
    { value: 'manager', label: 'Administrador' },
    { value: 'cashier', label: 'Cajero' },
    { value: 'waiter', label: 'Mesero' },
];

export const RegisterForm = () => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.user);
    const { isLoading, error, errorsList, isAuthenticated } = user;

    useEffect(() => {dispatch(resetErrors())}, [dispatch]);

    return (
        <div className='form-container'>
            <Formik

                initialValues={
                    {
                        role: '',
                        name: '',
                        email: '',
                        password: '',
                    }
                }

                validationSchema={registerSchema}

                onSubmit={
                    async (values, { setSubmitting }) => {
                        dispatch(fetchRegister(values))
                        setSubmitting(false)
                    }
                }

            >
                {({ isSubmitting }) => (
                    <Form className='form'>
                        <h2 className='form-title'>CentLogic Restaurant</h2>
                        <div className='top-container'>
                            {(isSubmitting || isLoading) && <LoadingSpinner />}
                            {(errorsList && !isLoading) &&
                                <ul className='errors-list'>
                                    {errorsList.map(error => <li className='error-message' key={errorsList.indexOf(error)}>{error}</li>)}
                                </ul>}
                            {(error && !isLoading) && <span className='error-message'>{error}</span>}
                            {isAuthenticated && <span className='sucess-message'>Registro exitoso!</span>}
                        </div>
                        <h3 className='form-subtitle'>Registrarse</h3>
                        <div className='form-group'>
                            <Field as={FormInput} name='role' label='Ingrese el rol:' type='select' autoComplete='current-role' options={roles} />
                            <ErrorMessage component='div' className='error-message' name='role' />
                            <Field as={FormInput} name='name' label='Ingrese su nombre:' type='text' autoComplete='current-name' />
                            <ErrorMessage component='div' className='error-message' name='name' />
                            <Field as={FormInput} name='email' label='Ingrese su correo:' type='email' autoComplete='email' />
                            <ErrorMessage component='div' className='error-message' name='email' />
                            <Field as={FormInput} name='password' label='Ingrese su contraseña:' type='password'
                                autoComplete='current-password' />
                            <ErrorMessage component='div' className='error-message' name='password' />
                        </div>
                        <button type="submit" className='button form-submit-button' disabled={isSubmitting || isLoading}>
                            <span><strong>Ingresar</strong></span>
                        </button>
                    </Form>
                )}
            </Formik>
            <div className='form-footer'>
                <Link to="/">Iniciar Sesión</Link>
                <span className='bottom-message'>Al ingresar acepta los términos y condiciones</span>
            </div>
        </div>
    )
}