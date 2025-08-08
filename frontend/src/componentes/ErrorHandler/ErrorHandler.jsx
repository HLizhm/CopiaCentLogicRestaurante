import { BiSolidErrorAlt } from 'react-icons/bi';
import './ErrorHandler.css';

export const ErrorHandler = ({ errorMessage }) => {
  return (
    <div className='error-handler-page'>
        <h2 className='error-handler__gen-message'>¡un error ha ocurrido!</h2>
        <h4 className='error-handler__spec-message'>{errorMessage}</h4>
        <div className='error-handler__icon'>
          <BiSolidErrorAlt />
        </div>
        <button className='error-handler__retry-btn' onClick={() => window.location.reload()}>Reintentar</button>
    </div>
  )
}
