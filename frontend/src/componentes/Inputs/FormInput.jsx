import { useState } from 'react';
import { Field } from 'formik';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './FormInput.css';

const EYE_ICON_STYLES = { right: '10px', cursor: 'pointer' };

export const FormInput = ({ 
  name, 
  type = "text", 
  icon, 
  options, 
  id, 
  ...rest 
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(prev => !prev);
  };

  const renderPasswordToggle = () => {
    if (type !== 'password') return null;

    const IconComponent = isPasswordVisible ? FaEye : FaEyeSlash;
    return (
      <IconComponent 
        style={EYE_ICON_STYLES} 
        onClick={togglePasswordVisibility} 
      />
    );
  };

  const getInputType = () => {
    if (type === 'password') {
      return isPasswordVisible ? 'text' : 'password';
    }
    return type;
  };

  if (type === 'select') {
    return (
      <div className='input-wrapper'>
        {icon}
        <Field
          id={id}
          name={name}
          as='select'
          className="form-input-field"
          {...rest}
        >
          {options.map((option, index) => (
            <option value={option.value} key={`option-${index}`}>
              {option.label}
            </option>
          ))}
        </Field>
      </div>
    );
  }

  return (
    <div className='input-wrapper'>
      {icon}
      <Field
        id={id}
        name={name}
        type={getInputType()}
        className="form-input-field"
        {...rest}
      />
      {renderPasswordToggle()}
    </div>
  );
};