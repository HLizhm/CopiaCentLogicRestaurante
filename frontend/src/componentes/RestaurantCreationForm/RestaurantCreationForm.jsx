import { Formik, Form, ErrorMessage } from 'formik';
import { useState } from 'react';
import * as Yup from 'yup';

import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';
import { FormInput } from '../Inputs/FormInput.jsx';
import { FaStore, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import { CiMail } from 'react-icons/ci';
import './RestaurantCreationForm.css';
import '../../styles/forms.css';

const restaurantSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(50, 'El nombre no puede exceder 50 caracteres')
    .required('El nombre del restaurante es requerido'),
  address: Yup.string()
    .min(10, 'La dirección debe tener al menos 10 caracteres')
    .max(200, 'La dirección no puede exceder 200 caracteres')
    .required('La dirección es requerida'),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, 'El teléfono debe tener 10 dígitos')
    .required('El teléfono es requerido'),
  email: Yup.string()
    .email('Email inválido')
    .required('El email es requerido')
});

export const RestaurantCreationForm = ({ onSubmit, isLoading = false, error = null }) => {
  const [submitError, setSubmitError] = useState(null);

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      setSubmitError(null);
      await onSubmit(values);
    } catch (err) {
      setSubmitError(err.message || 'Error al crear el restaurante');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-page-container restaurant-creation">
      <div className="form-container">
        <div className="top-container">
          <h2 className="form-title">CREAR RESTAURANTE</h2>
          <p className="form-subtitle">Configura tu restaurante para comenzar</p>
        </div>

        <Formik
          initialValues={{
            name: '',
            address: '',
            phone: '',
            email: ''
          }}
          validationSchema={restaurantSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, values, handleChange, handleBlur, errors, touched }) => (
            <Form className="form">
              <div className="form-group">
                <FormInput
                  type="text"
                  name="name"
                  placeholder="Nombre del restaurante"
                  icon={FaStore}
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  hasError={errors.name && touched.name}
                />
                <ErrorMessage name="name" component="div" className="error-message" />
              </div>

              <div className="form-group">
                <FormInput
                  type="text"
                  name="address"
                  placeholder="Dirección completa"
                  icon={FaMapMarkerAlt}
                  value={values.address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  hasError={errors.address && touched.address}
                />
                <ErrorMessage name="address" component="div" className="error-message" />
              </div>

              <div className="form-group">
                <FormInput
                  type="tel"
                  name="phone"
                  placeholder="Teléfono (10 dígitos)"
                  icon={FaPhone}
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  hasError={errors.phone && touched.phone}
                />
                <ErrorMessage name="phone" component="div" className="error-message" />
              </div>

              <div className="form-group">
                <FormInput
                  type="email"
                  name="email"
                  placeholder="Email del restaurante"
                  icon={CiMail}
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  hasError={errors.email && touched.email}
                />
                <ErrorMessage name="email" component="div" className="error-message" />
              </div>

              {(error || submitError) && (
                <div className="error-message">
                  {error || submitError}
                </div>
              )}

              <button
                type="submit"
                className="form-submit-button"
                disabled={isSubmitting || isLoading}
              >
                {(isSubmitting || isLoading) ? (
                  <>
                    <LoadingSpinner size="small" />
                    Creando...
                  </>
                ) : (
                  'CREAR RESTAURANTE'
                )}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
