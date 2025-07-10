import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Input } from '../Inputs/Inputs.jsx';
import { loginSchema } from '../../schemas/login.js';
import { useSelector, useDispatch } from 'react-redux';
import { saveUserProfileStart, saveUserProfileSuccess } from '../../stores/userSlice.js';

import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import './LoginForm.css';

const LoginForm = () => {
    const dispatch = useDispatch();
    const { isLoading, profile } = useSelector((state) => state.user);

    const handleSubmit = (values, { setSubmitting }) => {
        console.log('Sending data...')
        dispatch(saveUserProfileStart()); // Loading: true
        setTimeout(() => {
            dispatch(saveUserProfileSuccess({ profile: values, token: 'demo-token' }));
            setSubmitting(false);
            console.log('Login succesfully');
        }, 1000)
    }

    return (
        <div className='form-container'>
            <Formik
                validationSchema={loginSchema}
                initialValues={{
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
                            <Field as={Input} name='email' label='Ingrese su correo:' type='email' autoComplete='email' />
                            <ErrorMessage component='div' className='error-message' name="email" />
                            <Field as={Input} name='password' label='Ingrese su contraseña:' type='password' autoComplete='current-password' />
                            <ErrorMessage component='div' className='error-message' name="current-password" />
                        </div>
                        <button type="submit"
                            className=' button form-submit-button' disabled={isSubmitting || isLoading}>
                            <span><strong>Ingresar</strong></span>
                        </button>
                    </Form>
                )}
            </Formik>
            <div className='divider'>
                <span className=''>O continue con</span>
            </div>
            <button className='button acount-button' disabled={isLoading}>
                <img src='frontend/src/assets/icons/google-icon28x28.svg' className='acount-button-img' />
                <span className='acount-button-span'>Google</span>
            </button>
            <span>Al ingresar acepta los términos y condiciones</span>
        </div>
    )
}

export default LoginForm;