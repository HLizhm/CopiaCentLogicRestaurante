import './CustomLink.css'

export const CustomLink = ({ href = '#', icon, text = 'Enlace'}) => {
    return (
        <a href={href} className='nav-link'>
            {icon}
            <span>{text}</span>
        </a>
    )
}