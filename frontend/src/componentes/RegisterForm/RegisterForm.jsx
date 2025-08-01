import { Formik, Form, ErrorMessage } from 'formik';
import { useSelector, useDispatch } from 'react-redux';
import { clearErrors } from '../../contexts/authContext.js';
import { register } from '../../hooks/useAuth.js';
import { registerSchema } from '../../schemas/register.js'
import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import { CustomButton } from '../CustomButton/CustomButton.jsx';
import { FormInput } from '../Inputs/FormInput.jsx';
import { FaRegUser, FaPencilAlt } from 'react-icons/fa';
import { FiLock } from 'react-icons/fi';
import { CiMail } from 'react-icons/ci';
import './RegisterForm.css';
import '../../styles/forms.css'

const roles = [
    { value: 'gerente', label: 'Administrador' },
    { value: 'cajero', label: 'Cajero' },
    { value: 'mesero', label: 'Mesero' },
];

export const RegisterForm = ({ toggleButton }) => {
    const location = useLocation();
    const dispatch = useDispatch();
    // To clean the errors when the user access to the page
    useEffect(() => { dispatch(clearErrors()) }, [dispatch]);
    const navigate = useNavigate();

    const { isLoading, error, isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isAuthenticated) {
            navigate(location.state?.from || '/principal-page')
        }
    }, [isAuthenticated, navigate, location.state])

    const handleSubmit = async (values) => {
        dispatch(register(values));
    }

    return (
        <div className='form-page-container register-form disabled'>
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
                    {({ handleChange }) => {

                        const handleFieldChange = (e) => {
                            handleChange(e);
                            dispatch(clearErrors());
                        }

                        return (
                            <Form className='form'>
                                <h2 className='form-title'>Ingresa para una <br /> experiencia deliciosa</h2>
                                <div className='top-container'>
                                    {isLoading && <LoadingSpinner size='small' />}

                                    {(Array.isArray(error) && !isLoading) ?
                                        <ul className='errors-list'>
                                            {error.map((error, index) => <li className='error-message' key={index}>{error}</li>)}
                                        </ul> : <span className='error-message'>{error}</span>}

                                    <ErrorMessage component='div' className='error-message' name="role" />
                                    <ErrorMessage component='div' className='error-message' name="name" />
                                    <ErrorMessage component='div' className='error-message' name="email" />
                                    <ErrorMessage component='div' className='error-message' name="password" />

                                    {(isAuthenticated && !isLoading) && <span className='succes-message'>¡Registro exitoso!</span>}
                                </div>
                                <div className='form-group'>
                                    <FormInput
                                        icon={<FaRegUser />}
                                        name="role"
                                        id="register-role"
                                        type="select"
                                        options={roles}
                                        onChange={handleFieldChange}
                                    />
                                    <FormInput
                                        name="name"
                                        id="register-name"
                                        icon={<FaPencilAlt />}
                                        type="text"
                                        placeholder="NOMBRE"
                                        onChange={handleFieldChange}
                                    />
                                    <FormInput
                                        name="password"
                                        id="register-password"
                                        type="password"
                                        icon={<FiLock />}
                                        placeholder="CONTRASEÑA"
                                        onChange={handleFieldChange}
                                    />
                                    <FormInput
                                        name="email"
                                        id="register-email"
                                        type="email"
                                        icon={<CiMail />}
                                        placeholder="CORREO ELECTRÓNICO"
                                        onChange={handleFieldChange}
                                    />
                                </div>
                                <CustomButton text='Ingresar' type='submit' extraClass='form-submit-button' disabled={error} />
                            </Form>
                        )
                    }}
                </Formik>
                <div className='form-footer'>
                    <span className='bottom-message'>Al ingresar acepta los términos y condiciones</span>
                    {toggleButton}
                </div>
            </div>
        </div>
    )
}
