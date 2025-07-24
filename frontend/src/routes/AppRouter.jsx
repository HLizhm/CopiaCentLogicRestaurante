import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from '/src/paginas/HomePage/HomePage.jsx';
import LoginPage from '/src/paginas/LoginPage/LoginPage.jsx';
import RegisterPage from '/src/paginas/RegisterPage/RegisterPage.jsx';
import Profile from '/src/paginas/Profile/Profile.jsx';
import DashboardRouter from '/src/paginas/DashboardRouter/DashboardRouter.jsx';
import ProtectedRoute from './ProtectedRoute';
import { useLoadUser } from '../hooks/useLoadUser.js';
import { useValidateToken } from '../hooks/useValidateToken.js';
import { Navbar } from '../componentes/Navbar/Navbar.jsx';

// Inside the Route with the element Protected Route should be the private routes.

const AppRouter = () => {
    useLoadUser();
    useValidateToken();
    return (
        <>
            <Navbar />
            <Router>
                <Routes>
                    <Route path='/login' element={<LoginPage />} />
                    <Route path='/register' element={<RegisterPage />} />
                    <Route path='/' element={<HomePage />} />
                    <Route element={<ProtectedRoute />}>
                        <Route path='/profile' element={<Profile />} />
                        <Route path='/dashboard' element={<DashboardRouter />} />
                    </Route>
                </Routes>
            </Router>
        </>
    )
}

export default AppRouter;