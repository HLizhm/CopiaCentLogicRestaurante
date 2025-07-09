import './Inputs.css';

export const Input = ({ field, type = 'text', label = '', name = '', options=[], autoComplete='', ...props}) => {
    if (type === 'text' || type === 'password' || type === 'email') {
        return (
        <>
            {label && <label htmlFor={name} className='input-label'>{label}</label>}
            <input {...field} {...props} key={name} id={name} className='input' type={type} name={name} autoComplete={autoComplete} />
        </>
        )
    } else if (type === 'select') {
        return (
            <>
                {label && <label htmlFor={name} className='input-label'>{label}</label>}
                <select {...field} {...props} key={name} id={name} className='input' name={name}>
                    {options.map(option => (
                        <option key={option.value} className='input-option' value={option.value}>{option.label}</option>
                    ))}
                </select>
            </>
        )
    }
    return null;
}
