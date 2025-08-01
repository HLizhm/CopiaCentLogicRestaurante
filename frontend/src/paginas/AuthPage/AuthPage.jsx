import LoginForm from '../../componentes/LoginForm/LoginForm.jsx';
import { RegisterForm } from '../../componentes/RegisterForm/RegisterForm.jsx';
import './AuthPage.css';
import { CustomButton } from '../../componentes/CustomButton/CustomButton.jsx';

const transitionDuration = 500;

const toggleForm = () => {
    const leftSideContainer = document.querySelector('.left-side-container');
    const loginForm = document.querySelector('.login-form');
    const registerForm = document.querySelector('.register-form');
    const leftSideCard = document.querySelector('.left-side-card');

    leftSideContainer.style.transition = `${transitionDuration}ms all ease-in-out`;

    if (leftSideContainer.classList.contains('full-size')) {
        leftSideContainer.classList.remove('full-size');
        leftSideCard.classList.remove('disabled');
        registerForm.classList.add('disabled');
        setTimeout(() => {
            loginForm.classList.remove('disabled');
        }, transitionDuration)
    } else {
        leftSideContainer.classList.add('full-size');
        leftSideCard.classList.add('disabled');
        loginForm.classList.add('disabled');
        setTimeout(() => {
            registerForm.classList.remove('disabled');
        }, transitionDuration)
    }
}

const authPage = () => {
    return (
        <div className='auth-page'>
            <div className="left-side-container">
                <div className="left-side-background"></div>
                <RegisterForm toggleButton={<CustomButton text='INICIAR SESIÓN' extraClass='left-side-card__button' action={toggleForm} />}/>
                <div className="left-side-card">
                    <div className="left-side-card__img"></div>
                    <span>¡Regístrate y <br/> dale sabor a tu día!</span>
                    <CustomButton text='REGISTRARSE' extraClass='left-side-card__button' action={toggleForm} />
                </div>
            </div>
            <LoginForm />
        </div>
    )
}

export default authPage;