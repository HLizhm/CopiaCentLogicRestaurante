import { RegisterForm } from '/src/componentes/RegisterForm/RegisterForm.jsx';
import { Link } from 'react-router-dom';
import './RegisterPage.css';

const RegisterPage = () => {
    return (
        <div className='register-page'>
            <div className="left-side-container">
                <div className="left-side-background"></div>
                <div className="left-side-card">
                    <div className="left-side-card__img"></div>
                    <span>¡Inicia sesión y dale sabor a tu día!</span>
                    <Link to="/login" className="left-side-card__link">Iniciar Sesión</Link>
                </div>
            </div>
            <RegisterForm />
        </div>
    )
}

export default RegisterPage;