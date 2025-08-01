import { Formik, Form, ErrorMessage } from 'formik';
import { loginSchema } from '../../schemas/login.js';
import { clearErrors } from '../../contexts/authContext.js';
import { useSelector, useDispatch } from "react-redux";
import { login } from '../../hooks/useAuth.js'
import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import { CustomButton } from '../../componentes/CustomButton/CustomButton.jsx';
import { FormInput } from '../Inputs/FormInput.jsx';
import { CiMail } from "react-icons/ci";
import { FiLock } from "react-icons/fi";
import { FcGoogle } from 'react-icons/fc';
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
            navigate(location.state?.from || '/principal-page');
        }
    }, [isAuthenticated, navigate, location.state])

    const handleSubmit = async (values) => {
        dispatch(login(values));
    }

    return (
        <div className='form-page-container login-form'>
            <div className='form-container'>
                <Formik
                    validationSchema={loginSchema}
                    initialValues={{
                        email: '',
                        password: '',
                    }}
                    onSubmit={handleSubmit} >

                    {({ handleChange }) => {

                        const handleFieldChange = (e) => {
                            handleChange(e);
                            dispatch(clearErrors());
                        }

                        return (
                            <Form className='form'>
                                <h2 className='form-title'>¡BIENVENIDO DE NUEVO!</h2>
                                <h5>INGRESA A TU CUENTA</h5>
                                <div className='top-container'>
                                    {isLoading ? <LoadingSpinner size={'small'} /> : null}
                                    {(Array.isArray(error) && !isLoading) ?
                                        <ul className='errors-list'>
                                            {error.map((err, index) => <li className='error-message' key={index}>{err}</li>)}
                                        </ul> : null}
                                    {(!Array.isArray(error) && !isLoading) ? <span className='error-message'>{error}</span> : null}
                                    {(isAuthenticated && !isLoading) && <span className='succes-message'>¡Inicio de sesión exitoso!</span>}
                                    <ErrorMessage component='div' className='error-message' name="email" />
                                    <ErrorMessage component='div' className='error-message' name="password" />
                                </div>
                                <div className='form-group'>
                                    <FormInput
                                        placeholder="CORREO ELECTRÓNICO"
                                        name="email"
                                        type="email"
                                        id="login-email"
                                        icon={<CiMail />}
                                        onChange={handleFieldChange}
                                    />
                                    <FormInput
                                        placeholder="CONTRASEÑA"
                                        name="password"
                                        id="login-password"
                                        type="password"
                                        icon={<FiLock />}
                                        onChange={handleFieldChange}
                                    />
                                </div>
                                <CustomButton type='submit' text='Ingresar' extraClass='form-submit-button' disabled={error} />
                            </Form>
                        );
                    }}
                </Formik>
                <div className='form-footer'>
                    <span className=''>continuar con</span>
                    <CustomButton icon={<FcGoogle />} extraClass='account-button' />
                    <span className='bottom-message'>Al ingresar acepta los términos y condiciones</span>
                    <span className='bottom-title'>CentLogicRestaurant</span>
                </div>
            </div>
        </div>
    )
}

export default LoginForm;