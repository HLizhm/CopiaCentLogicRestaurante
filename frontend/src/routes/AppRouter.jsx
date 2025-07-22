import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from '/src/paginas/HomePage/HomePage.jsx';
import LoginPage from '/src/paginas/LoginPage/LoginPage.jsx';
import RegisterPage from '/src/paginas/RegisterPage/RegisterPage.jsx';
import UserProfile from '/src/paginas/UserProfile/UserProfile.jsx';
import ProtectedRoute from './ProtectedRoute';
import Menu from '/src/paginas/Menu/Menu.jsx';
import { useLoadUser } from '../hooks/useLoadUser.js';
import { useValidateToken} from '../hooks/useValidateToken.js';

const AppRouter = () => {
    useLoadUser();
    useValidateToken();
    return (
        <Router>
            <Routes>
                <Route path='/login' element={<LoginPage />} />
                <Route path='/register' element={<RegisterPage />} />
                <Route path='/user_profile' element={
                    <ProtectedRoute>
                        <UserProfile />
                    </ProtectedRoute>
                } />
                <Route path='/menu' element={
                    <ProtectedRoute>
                        <Menu />
                    </ProtectedRoute>
                } />
                <Route path='/' element={<HomePage />} />
            </Routes>
        </Router>
    )
}

export default AppRouter;