import { useDispatch, useSelector } from 'react-redux';
import { CustomButton } from '../CustomButton/CustomButton.jsx';
import { logout } from '../../contexts/authContext.js';
import './Navbar.css'

export const Navbar = () => {
    // Load the global state and get isAuthenticated
    const { isAuthenticated } = useSelector(state => state.auth);
    const dispatch = useDispatch();
    
    return (
        <header className="header">
            <span className="header__span">CentLogicRestaurant</span>
            <nav className="header__nav">
                <ul className="nav__ul">
                    {!isAuthenticated ?
                        <li className="nav__li">
                            <a href="/login" className="nav__link">Iniciar Sesión</a>
                        </li> : null}
                    {!isAuthenticated ?
                        <li className="nav__li">
                            <a href="/register" className="nav__link">Registrarse</a>
                        </li> : null}
                    {isAuthenticated ?
                        <CustomButton action={() => dispatch(logout())} text="Cerrar Sesión" extraClass='nav__button' /> : null}
                    <li className="nav__li">
                        <a href="/profile" className="nav__link">Perfil</a>
                    </li>
                    <li className="nav__li">
                        <a href="/dashboard" className="nav__link">Dashboard</a>
                    </li>
                </ul>
            </nav>
        </header>
    )
}