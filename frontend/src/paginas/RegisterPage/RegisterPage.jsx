import { Navigate } from 'react-router-dom';
import { RegisterForm } from '/src/componentes/RegisterForm/RegisterForm.jsx';
import { useSelector } from 'react-redux';

const RegisterPage = () => {

    const { isAuthenticated } = useSelector(state => state.auth);

    if (isAuthenticated) {
        return <Navigate to="/user_profile" />
    }

    return (<RegisterForm />)
}

export default RegisterPage;