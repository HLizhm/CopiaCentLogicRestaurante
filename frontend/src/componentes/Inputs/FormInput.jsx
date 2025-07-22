import { useDispatch } from 'react-redux';
import { clearErrors } from '../../contexts/authContext';
import './FormInput.css';

export const FormInput = ({ field, type = 'text', label = '', name = '', options=[], autoComplete='', ...props}) => {

    const dispatch = useDispatch();

    if (type === 'text' || type === 'password' || type === 'email') {
        return (
        <>
            {label && <label htmlFor={name} className='input-label'>{label}</label>}
            <input {...field} {...props} key={name} id={name} className='input' type={type} name={name} autoComplete={autoComplete} onChange={(e) => {
                field.onChange(e);
                dispatch(clearErrors())}} />
        </>
        )
    } else if (type === 'select') {
        return (
            <>
                {label && <label htmlFor={name} className='input-label'>{label}</label>}
                <select {...field} {...props} key={name} id={name} className='input' name={name} onChange={(e) => {
                field.onChange(e);
                dispatch(clearErrors())}}>
                    <option key='empty-option' value={''} disabled></option>
                    {options.map(option => (
                        <option key={option.value} value={option.value} >{option.label}</option>
                    ))}
                </select>
            </>
        )
    }
    return null;
}
