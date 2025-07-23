import './Navbar.css'

export const Navbar = () => {
    return (
        <nav className="nav">
            <ul className="nav__ul">
                <li className="nav__li">
                    <a href="/login" className="nav__link">Iniciar Sesión</a>
                </li>
                <li className="nav__li">
                    <a href="/register" className="nav__link">Registrarse</a>
                </li>
                <li className="nav__li">
                    <a href="/profile" className="nav__link">Perfil</a>
                </li>
                <li className="nav__li">
                    <a href="/dashboard" className="nav__link">Dashboard</a>
                </li>
            </ul>
        </nav>
    )
}