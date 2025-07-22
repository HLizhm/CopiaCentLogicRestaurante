import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useSelector, useDispatch } from 'react-redux';
import { clearErrors } from '../../contexts/authContext.js';
import { register } from '../../hooks/useAuth.js';
import { registerSchema } from '../../schemas/register.js'
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import './RegisterForm.css';
import '../../styles/forms.css'

const roles = [
    { value: 'manager', label: 'Administrador' },
    { value: 'cashier', label: 'Cajero' },
    { value: 'waiter', label: 'Mesero' },
];

export const RegisterForm = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    // To clean the errors when the user access to the page
    useEffect(() => { dispatch(clearErrors()) }, [dispatch]);
    const navigate = useNavigate();

    const { isLoading, error, isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isAuthenticated) {
            navigate(location.state?.from?.pathname || '/user_profile')
        }
    }, [isAuthenticated, navigate, location.state])

    const handleSubmit = async (values) => {
        dispatch(register(values));
    }

    return (
        <div className='form-page-container'>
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

                    onSubmit={handleSubmit}

                >
                    {({ }) => (
                        <Form className='form'>
                            <h2 className='form-title'>CentLogic Restaurant</h2>
                            <div className='top-container'>
                                {isLoading && <LoadingSpinner size='small' />}
                                {(Array.isArray(error) && !isLoading) &&
                                    <ul className='errors-list'>
                                        {error.map((error, index) => <li className='error-message' key={index}>{error}</li>)}
                                    </ul>}
                                {(!Array.isArray(error) && !isLoading) && <span className='error-message'>{error}</span>}
                                {(isAuthenticated && !isLoading) && <span className='succes-message'>¡Registro exitoso!</span>}
                            </div>
                            <h3 className='form-subtitle'>Registrarse</h3>
                            <div className='form-group'>
                                <label htmlFor='role' className='input-label'>Ingrese su rol: </label>
                                <Field className='input' name='role' as='select'>
                                    <option value='' key='select-disabled' disabled></option>
                                    {roles.map((role, index) => (
                                        <option key={'select-'+ index} value={role.value}>{role.label}</option>
                                    ))}
                                </Field>
                                <ErrorMessage component='div' className='error-message' name='role' />
                                <label htmlFor='name' className='input-label'>Ingrese su nombre: </label>
                                <Field className='input' name='name'/>
                                <ErrorMessage component='div' className='error-message' name='name' />
                                <label htmlFor='email' className='input-label'>Ingrese su correo electrónico: </label>
                                <Field className='input' name='email' type='email' autoComplete='email' />
                                <ErrorMessage component='div' className='error-message' name='email' />
                                <label htmlFor='password' className='input-label'>Ingrese su contraseña: </label>
                                <Field className='input' name='password' type='password' />
                                <ErrorMessage component='div' className='error-message' name='password' />
                            </div>
                            <button type="submit" className='button form-submit-button' disabled={isLoading || isAuthenticated}>
                                <span><strong>Ingresar</strong></span>
                            </button>
                        </Form>
                    )}
                </Formik>
                <div className='form-footer'>
                    <Link to="/login">Iniciar Sesión</Link>
                    <span className='bottom-message'>Al ingresar acepta los términos y condiciones</span>
                </div>
            </div>
        </div>
    )
}