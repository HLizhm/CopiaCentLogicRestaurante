import LoginForm from '../../componentes/LoginForm/LoginForm.jsx';
import { Provider } from 'react-redux';
import store from '../../stores';
import './LoginPage.css'

const LoginPage = () => {
    return (
        <Provider store={store}>
            <LoginForm />
        </Provider>
    )
}

export default LoginPage;