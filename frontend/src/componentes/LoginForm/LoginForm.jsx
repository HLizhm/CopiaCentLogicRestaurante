import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { Formik, Form, ErrorMessage } from 'formik';
import { CiMail } from 'react-icons/ci';
import { FiLock } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

import { loginSchema } from '../../schemas/login.js';
import { clearErrors } from '../../contexts/authContext.js';
import { login } from '../../hooks/useAuth.js';
import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import { CustomButton } from '../CustomButton/CustomButton.jsx';
import { FormInput } from '../Inputs/FormInput.jsx';
import '../../styles/forms.css';
import './LoginForm.css';

const INITIAL_VALUES = {
  email: '',
  password: '',
};

const LoginForm = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearErrors());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(location.state?.from || '/principal-page');
    }
  }, [isAuthenticated, navigate, location.state]);

  const handleSubmit = (values) => {
    dispatch(login(values));
  };

  const renderErrorMessages = () => {
    if (isLoading) return <LoadingSpinner size='small' />;
    
    if (Array.isArray(error) && !isLoading) {
      return (
        <ul className='errors-list'>
          {error.map((errorMsg, index) => (
            <li className='error-message' key={index}>{errorMsg}</li>
          ))}
        </ul>
      );
    }
    
    if (error && !isLoading) {
      return <span className='error-message'>{error}</span>;
    }
    
    if (isAuthenticated && !isLoading) {
      return <span className='succes-message'>¡Inicio de sesión exitoso!</span>;
    }
    
    return null;
  };

  return (
    <div className='form-page-container login-form'>
      <div className='form-container'>
        <Formik
          initialValues={INITIAL_VALUES}
          validationSchema={loginSchema}
          validateOnChange={false}
          validateOnBlur={true}
          validateOnMount={false}
          onSubmit={handleSubmit}
        >
          {({ handleChange }) => {
            const handleFieldChange = (e) => {
              handleChange(e);
              dispatch(clearErrors());
            };

            return (
              <Form className='form'>
                <h2 className='form-title'>¡BIENVENIDO DE NUEVO!</h2>
                <h5>INGRESA A TU CUENTA</h5>
                
                <div className='top-container'>
                  {renderErrorMessages()}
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
                  <ErrorMessage component='div' className='error-message' name="email" />
                  
                  <FormInput
                    placeholder="CONTRASEÑA"
                    name="password"
                    id="login-password"
                    type="password"
                    icon={<FiLock />}
                    onChange={handleFieldChange}
                  />
                  <ErrorMessage component='div' className='error-message' name="password" />
                </div>
                
                <CustomButton 
                  type='submit' 
                  text='Ingresar' 
                  extraClass='form-submit-button' 
                  disabled={error} 
                />
              </Form>
            );
          }}
        </Formik>
        
        <div className='form-footer'>
          <span>continuar con</span>
          <CustomButton icon={<FcGoogle />} extraClass='account-button' />
          <span className='bottom-message'>
            Al ingresar acepta los términos y condiciones
          </span>
          <span className='bottom-title'>CentLogicRestaurant</span>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;