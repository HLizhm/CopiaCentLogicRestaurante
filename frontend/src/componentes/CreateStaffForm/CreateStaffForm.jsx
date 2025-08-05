import { Formik, Form, ErrorMessage } from 'formik';
import { useState } from 'react';
import { createStaffSchema } from '../../schemas/createStaff.js';
import { CustomButton } from '../CustomButton/CustomButton.jsx';
import { FormInput } from '../Inputs/FormInput.jsx';
import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import { FaRegUser, FaPencilAlt } from 'react-icons/fa';
import { FiLock } from 'react-icons/fi';
import { CiMail } from 'react-icons/ci';
import axios from 'axios';
import './CreateStaffForm.css';

const roles = [
    { value: 'gerente', label: 'Gerente' },
    { value: 'cajero', label: 'Cajero' },
    { value: 'mesero', label: 'Mesero' },
];

export const CreateStaffForm = ({ restaurantId, onSuccess }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (values, { resetForm }) => {
        setIsLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const token = localStorage.getItem('token');
            const response = await axios.post(
                'http://localhost:5000/api/v1/auth/create-staff',
                {
                    ...values,
                    restaurantId
                },
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            setSuccess(true);
            resetForm();
            if (onSuccess) {
                onSuccess(response.data.data);
            }
        } catch (error) {
            if (error.response?.status === 400 && error.response?.data?.errors) {
                setError(error.response.data.errors.map(err => err.msg));
            } else {
                setError(error.response?.data?.message || 'Error al crear personal');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className='create-staff-form-container'>
            <div className='form-container'>
                <Formik
                    initialValues={{
                        name: '',
                        email: '',
                        password: '',
                        role: ''
                    }}
                    validationSchema={createStaffSchema}
                    onSubmit={handleSubmit}
                >
                    {({ handleChange }) => {
                        const handleFieldChange = (e) => {
                            handleChange(e);
                            setError(null);
                            setSuccess(false);
                        };

                        return (
                            <Form className='form'>
                                <h2 className='form-title'>Crear Personal</h2>
                                
                                <div className='top-container'>
                                    {isLoading && <LoadingSpinner size='small' />}
                                    
                                    {(Array.isArray(error) && !isLoading) ?
                                        <ul className='errors-list'>
                                            {error.map((error, index) => 
                                                <li className='error-message' key={index}>{error}</li>
                                            )}
                                        </ul> : error && <span className='error-message'>{error}</span>}

                                    <ErrorMessage component='div' className='error-message' name="name" />
                                    <ErrorMessage component='div' className='error-message' name="email" />
                                    <ErrorMessage component='div' className='error-message' name="password" />
                                    <ErrorMessage component='div' className='error-message' name="role" />

                                    {success && <span className='success-message'>¡Personal creado exitosamente!</span>}
                                </div>

                                <div className='form-group'>
                                    <FormInput
                                        name="name"
                                        id="staff-name"
                                        icon={<FaPencilAlt />}
                                        type="text"
                                        placeholder="NOMBRE"
                                        onChange={handleFieldChange}
                                    />
                                    <FormInput
                                        name="email"
                                        id="staff-email"
                                        type="email"
                                        icon={<CiMail />}
                                        placeholder="CORREO ELECTRÓNICO"
                                        onChange={handleFieldChange}
                                    />
                                    <FormInput
                                        name="password"
                                        id="staff-password"
                                        type="password"
                                        icon={<FiLock />}
                                        placeholder="CONTRASEÑA"
                                        onChange={handleFieldChange}
                                    />
                                    <FormInput
                                        icon={<FaRegUser />}
                                        name="role"
                                        id="staff-role"
                                        type="select"
                                        options={roles}
                                        onChange={handleFieldChange}
                                    />
                                </div>
                                
                                <CustomButton 
                                    text='Crear Personal' 
                                    type='submit' 
                                    extraClass='form-submit-button' 
                                    disabled={isLoading}
                                />
                            </Form>
                        );
                    }}
                </Formik>
            </div>
        </div>
    );
};
