import './CustomLink.css'

export const CustomLink = ({ href = '#', icon, text = 'Enlace', colors = 'default'}) => {
    return (
        <a href={href} className={`nav-link ${colors}`}>
            {icon && <img src={icon} alt={text} />}
            <span>{text}</span>
        </a>
    )
}