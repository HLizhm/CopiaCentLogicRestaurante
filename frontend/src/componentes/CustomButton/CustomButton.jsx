import './CustomButton.css'

export function CustomButton({action, type='button', text=null, extraClass='', icon, disabled=false}) {
    return (
        <button className={`button ${extraClass}`} type={type} onClick={action} disabled={disabled}>
            {icon}
            {text ? <span className="button__span">{text}</span> : null}
        </button>
    )
}