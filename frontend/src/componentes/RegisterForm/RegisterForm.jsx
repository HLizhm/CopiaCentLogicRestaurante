import { Formik, Form, ErrorMessage } from 'formik';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { FaPencilAlt, FaBuilding, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import { FiLock } from 'react-icons/fi';
import { CiMail } from 'react-icons/ci';

import { clearErrors } from '../../contexts/authContext.js';
import { register } from '../../hooks/useAuth.js';
import { registerSchema } from '../../schemas/register.js';
import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import { CustomButton } from '../CustomButton/CustomButton.jsx';
import { FormInput } from '../Inputs/FormInput.jsx';
import './RegisterForm.css';
import '../../styles/forms.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  password: '',
  restaurantName: '',
  restaurantAddress: '',
  restaurantPhone: '',
  restaurantEmail: '',
};

export const RegisterForm = ({ toggleButton }) => {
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
    dispatch(register(values));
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
      return <span className='succes-message'>¡Registro exitoso!</span>;
    }

    return null;
  };

  return (
    <div className='form-page-container register-form disabled'>
      <div className='form-container'>
        <Formik
          initialValues={INITIAL_VALUES}
          validationSchema={registerSchema}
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
                <div className='top-container'>
                  <span style={{textAlign: 'center'}}>INGRESA PARA UNA <br /> EXPERIENCIA DELICIOSA</span>
                  {renderErrorMessages()}
                </div>
                <div className='form__user-info'>
                  <span className='section-title'>Información Personal</span>
                  <FormInput
                    name="name"
                    id="register-name"
                    icon={<FaPencilAlt />}
                    type="text"
                    placeholder="NOMBRE COMPLETO"
                    onChange={handleFieldChange}
                  />
                  <ErrorMessage component='div' className='error-message' name="name" />

                  <FormInput
                    name="email"
                    id="register-email"
                    type="email"
                    icon={<CiMail />}
                    placeholder="CORREO ELECTRÓNICO"
                    onChange={handleFieldChange}
                  />
                  <ErrorMessage component='div' className='error-message' name="email" />

                  <FormInput
                    name="password"
                    id="register-password"
                    type="password"
                    icon={<FiLock />}
                    placeholder="CONTRASEÑA"
                    onChange={handleFieldChange}
                  />
                  <ErrorMessage component='div' className='error-message' name="password" />
                </div>

                <div className='form__restaurant-info'>
                  <span className='section-title'>Información del Restaurante</span>
                  <FormInput
                    name="restaurantName"
                    id="register-restaurant-name"
                    icon={<FaBuilding />}
                    type="text"
                    placeholder="NOMBRE DEL RESTAURANTE"
                    onChange={handleFieldChange}
                  />
                  <ErrorMessage component='div' className='error-message' name="restaurantName" />

                  <FormInput
                    name="restaurantAddress"
                    id="register-restaurant-address"
                    type="text"
                    icon={<FaMapMarkerAlt />}
                    placeholder="DIRECCIÓN DEL RESTAURANTE"
                    onChange={handleFieldChange}
                  />
                  <ErrorMessage component='div' className='error-message' name="restaurantAddress" />

                  <FormInput
                    name="restaurantPhone"
                    id="register-restaurant-phone"
                    type="tel"
                    icon={<FaPhone />}
                    placeholder="TELÉFONO DEL RESTAURANTE"
                    onChange={handleFieldChange}
                  />
                  <ErrorMessage component='div' className='error-message' name="restaurantPhone" />

                  <FormInput
                    name="restaurantEmail"
                    id="register-restaurant-email"
                    type="email"
                    icon={<CiMail />}
                    placeholder="EMAIL DEL RESTAURANTE"
                    onChange={handleFieldChange}
                  />
                  <ErrorMessage component='div' className='error-message' name="restaurantEmail" />
                </div>

                <div className='submit-button-container'>
                  <CustomButton
                    text='Registrar Restaurante'
                    type='submit'
                    extraClass='form-submit-button'
                    disabled={error}
                  />
                </div>
              </Form>
            );
          }}
        </Formik>

        <div className='form-footer'>
          <span className='bottom-message'>
            Al ingresar acepta los términos y condiciones
          </span>
          {toggleButton}
        </div>
      </div>
    </div>
  );
};