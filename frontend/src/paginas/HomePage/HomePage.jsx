import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Navbar } from '../../componentes/Navbar/Navbar';
import './HomePage.css';

export default function HomePage() {

    const { isAuthenticated } = useSelector(state => state.auth);

    return (
        <>
            { isAuthenticated ? <Navbar /> : null}
            <div className='home-container'>
                <h1 className='home-title'>CentLogic Restaurant</h1>
                <nav className='home-nav'>
                    <ul className='home-nav-list'>
                        {!isAuthenticated &&
                            <>
                                <li className='nav-list-item'>
                                    <Link to="/auth">Iniciar Sesión</Link>
                                </li>
                                <li className='nav-list-item'>
                                    <Link to="/auth?mode=register">Registrarse</Link>
                                </li>
                            </>}
                        <li className='nav-list-item'>
                            <Link to="/changelog">Changelog / Qué incluye la versión 1.0.0</Link>
                        </li>
                        <li className='nav-list-item'>
                            <Link to="/progreso">Progreso General</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </>
    )
}