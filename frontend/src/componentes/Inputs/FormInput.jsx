import { Field } from 'formik';
import React from 'react';
import { FaEye, FaEyeSlash} from 'react-icons/fa';
import { useState } from 'react';
import './FormInput.css';

export const FormInput = ({name, type = "text", icon, options, ...rest}) => {
    const [pwrdVisible, setPswrdVisible] = useState(false);

    function handleClick() {
        setPswrdVisible(prev => !prev);
    }

    let eyeIcon = null;
    let currentType = type;
    const eyeIconStyles = {right: '10px', cursor: 'pointer'};

    if (type === 'password') {
        if (pwrdVisible) {
            eyeIcon = <FaEye style={eyeIconStyles} onClick={handleClick} />
            currentType = 'text'
        } else {
            eyeIcon = <FaEyeSlash style={eyeIconStyles} onClick={handleClick} />
            currentType = 'password'
        }
    }

    if (type !== 'select') {
        return (
            <div className='input-wrapper'>
                {icon}
                <Field
                id={name}
                name={name}
                type={currentType}
                className="form-input-field"
                {...rest}
                />
                {eyeIcon}
            </div>
        )
    }
    else {
        return (
            <div className='input-wrapper'>
                {icon}
                <Field
                id={name}
                name={name}
                as='select'
                className="form-input-field"
                {...rest}
                >
                    {options.map((option, index) => <option value={option.value} key={'option-'+index}>{option.label}</option>)}
                </Field>
            </div>
        )
    }
}