import './CustomButton.css'

export function CustomButton({action=null, type='button', text='Button', extraClass='', icon=''}) {
    return (
        <button className={`button ${extraClass}`} type={type} onClick={action}>
            {icon ? <img className='button__icon' src={icon} /> : null}
            <span className="button__span">{text}</span>
        </button>
    )
}