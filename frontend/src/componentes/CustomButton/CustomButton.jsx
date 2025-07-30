import './CustomButton.css'

export function CustomButton({action=null, type='button', text=null, extraClass='', icon='', disabled=false}) {
    return (
        <button className={`button ${extraClass}`} type={type} onClick={action} disabled={disabled}>
            {icon ? <img className='button__icon' src={icon} /> : null}
            {text ? <span className="button__span">{text}</span> : null}
        </button>
    )
}