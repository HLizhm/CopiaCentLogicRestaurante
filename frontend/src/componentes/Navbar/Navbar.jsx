import { useDispatch, useSelector } from 'react-redux';
import { CustomButton } from '../CustomButton/CustomButton.jsx';
import { logout } from '../../contexts/authContext.js';
import './Navbar.css'

export const Navbar = () => {
    // Load the global state and get isAuthenticated
    const { isAuthenticated } = useSelector(state => state.auth);
    const dispatch = useDispatch();

    const toggleWrapper = () => {
        const wrapper = document.getElementById("header__wrapper")
        wrapper.classList.toggle("opened")
        return;
    }

    const handleLogout = () => {
        dispatch(logout())
    }

    return (
        <header className="header">
            <span className="header__span">CentLogicRestaurant</span>
            <CustomButton action={toggleWrapper} icon='/src/assets/icons/menu-icon28x28.svg' extraClass='toggle-button' />
            <nav className="header__nav">
                <ul className="nav__ul">
                    <li className="nav__li">
                        <a href="/profile" className="nav__link">Perfil</a>
                    </li>
                    <li className="nav__li">
                        <a href="/dashboard" className="nav__link">Dashboard</a>
                    </li>
                    {!isAuthenticated ?
                        <li className="nav__li">
                            <a href="/login" className="nav__link">Iniciar Sesión</a>
                        </li> : null}
                    {!isAuthenticated ?
                        <li className="nav__li">
                            <a href="/register" className="nav__link">Registrarse</a>
                        </li> : null}
                    {isAuthenticated ?
                        <CustomButton action={handleLogout} text="Cerrar Sesión" extraClass='nav__button' /> : null}
                </ul>
            </nav>
            <div id="header__wrapper" className="header__wrapper">
                <div className='toggle-buttton-container'>
                    <CustomButton action={toggleWrapper} icon='/src/assets/icons/menu-icon28x28.svg' extraClass='toggle-button' />
                </div>
                <nav className='wrapper__nav'>
                    <ul className="wrapper__ul">
                        <li className="nav__li">
                            <a href="/profile" className="nav__link">Perfil</a>
                        </li>
                        <li className="nav__li">
                            <a href="/dashboard" className="nav__link">Dashboard</a>
                        </li>
                        {!isAuthenticated ?
                            <li className="nav__li">
                                <a href="/login" className="nav__link">Iniciar Sesión</a>
                            </li> : null}
                        {!isAuthenticated ?
                            <li className="nav__li">
                                <a href="/register" className="nav__link">Registrarse</a>
                            </li> : null}
                        {isAuthenticated ?
                            <CustomButton action={handleLogout} text="Cerrar Sesión" extraClass='nav__button' /> : null}
                    </ul>
                </nav>
            </div>
        </header>
    )
}