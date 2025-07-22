import './HomePage.css';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function HomePage() {

    const { isAuthenticated } = useSelector(state => state.auth);

    return (
        <div className='home-container'>
            <h1 className='home-title'>CentLogic Restaurant</h1>
            <nav className='home-nav'>
                <ul className='home-nav-list'>
                    {!isAuthenticated &&
                        <>
                            <li className='nav-list-item'>
                                <Link to="/login">Iniciar Sesión</Link>
                            </li>
                            <li className='nav-list-item'>
                                <Link to="/register">Registrarse</Link>
                            </li>
                        </>}
                </ul>
            </nav>
        </div>
    )
}