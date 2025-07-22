import { Formik, Form, Field, ErrorMessage } from 'formik';
import { loginSchema } from '../../schemas/login.js';
import { clearErrors } from '../../contexts/authContext.js';
import { useSelector, useDispatch } from "react-redux";
import { login } from '../../hooks/useAuth.js'
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import '../../styles/forms.css'
import './LoginForm.css';

const LoginForm = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    // To clean the errors when the user access to the page
    useEffect(() => { dispatch(clearErrors()) }, [dispatch]);

    const authSlice = useSelector((state) => state.auth)

    const { isLoading, error, isAuthenticated } = authSlice;

    useEffect(() => {
        if (isAuthenticated) {
            navigate(location.state?.from?.pathname || '/user_profile')
        }
    }, [isAuthenticated, navigate, location.state])

    const handleSubmit = async (values) => {
        dispatch(login(values));
    }

    return (
        <div className='form-page-container'>
            <div className='form-container'>
                <Formik
                    validationSchema={loginSchema}
                    initialValues={{
                        email: '',
                        password: '',
                    }}
                    onSubmit={handleSubmit} >

                    {({ }) => (
                        <Form className='form'>
                            <h2 className='form-title'>CentLogic Restaurant</h2>
                            <div className='top-container'>
                                {isLoading ? <LoadingSpinner size={'small'} /> : null}
                                {(Array.isArray(error) && !isLoading) &&
                                    <ul className='errors-list'>
                                        {error.map((err, index) => <li className='error-message' key={index}>{err}</li>)}
                                    </ul>}
                                {(!Array.isArray(error) && !isLoading) && <span className='error-message'>{error}</span>}
                                {(isAuthenticated && !isLoading) && <span className='succes-message'>¡Inicio de sesión exitoso!</span>}
                            </div>
                            <h3 className='form-subtitle'>Iniciar sesión</h3>
                            <div className='form-group'>
                                <label htmlFor='email' className='input-label'>Ingrese su correo electrónico:</label>
                                <Field id='email' name='email' type='email' className='input' autoComplete='email' />
                                <ErrorMessage component='div' className='error-message' name="email" />
                                <label htmlFor='password' className='input-label'>Ingrese su contraseña:</label>
                                <Field id='password' name='password' type='password' className='input' />
                                <ErrorMessage component='div' className='error-message' name="password" />
                            </div>
                            <button type="submit"
                                className=' button form-submit-button' disabled={isLoading || isAuthenticated}>
                                <span><strong>Ingresar</strong></span>
                            </button>
                        </Form>
                    )}
                </Formik>
                <div className='form-footer'>
                    <div className='divider'>
                        <span className=''>O continue con</span>
                    </div>
                    <button className='button acount-button' disabled={isLoading || isAuthenticated}>
                        <img src='/src/assets/icons/google-icon28x28.svg' className='acount-button-img' />
                        <span className='acount-button-span'>Google</span>
                    </button>
                    <Link to="/register">Registrarse</Link>
                    <span className='bottom-message'>Al ingresar acepta los términos y condiciones</span>
                </div>
            </div>
        </div>
    )
}

export default LoginForm;