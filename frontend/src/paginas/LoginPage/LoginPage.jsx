import { Link } from 'react-router-dom';
import LoginForm from '../../componentes/LoginForm/LoginForm.jsx';
import './LoginPage.css';

const LoginPage = () => {
    return (
        <div className='login-page'>
            <div className="left-side-container">
                <div className="left-side-background"></div>
                <div className="left-side-card">
                    <div className="left-side-card__img"></div>
                    <span>¡Regístrate y dale sabor a tu día!</span>
                    <Link to="/register" className="left-side-card__link">Registrase</Link>
                </div>
            </div>
            <LoginForm />
        </div>
    )
}

export default LoginPage;