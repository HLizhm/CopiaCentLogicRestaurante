import { CustomButton } from '../CustomButton/CustomButton';
import './OrderTypeStep.css';

export const OrderTypeStep = ({ changeStep }) => {

  const options = [
    { action: () => changeStep('tableSelection'), label: 'abrir mesa' },
    { action: '', label: 'pick up' },
    { action: '', label: 'personalizado' },
  ]

  return (
    <div className='order-type-step'>
      {options.map((option, index) => (
        <CustomButton text={option.label} key={'type-'+index} className='order-type-step__button' onClick={option.action} />
      ))}
    </div>
  )
}
