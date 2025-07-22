import { useSelector } from 'react-redux';
import LoginForm from '../../componentes/LoginForm/LoginForm.jsx';
import { Navigate } from 'react-router-dom';

const LoginPage = () => {

    const { isAuthenticated } = useSelector(state => state.auth)

    if (isAuthenticated) {
        return <Navigate to="/user_profile" /> 
    }
    return (<LoginForm />)
}

export default LoginPage;