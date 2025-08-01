import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from '/src/paginas/HomePage/HomePage.jsx';
import AuthPage from '/src/paginas/AuthPage/AuthPage.jsx';
import PrincipalPage from '../paginas/PrincipalPage/PrincipalPage.jsx';
import Profile from '/src/paginas/Profile/Profile.jsx';
import DashboardRouter from '/src/paginas/DashboardRouter/DashboardRouter.jsx';
import ProtectedRoute from './ProtectedRoute';
import { useLoadUser } from '../hooks/useLoadUser.js';
import { useValidateToken } from '../hooks/useValidateToken.js';

// Inside the Route with the element Protected Route should be the private routes.

const AppRouter = () => {
    useLoadUser();
    useValidateToken();
    return (
        <>
            <Router>
                <Routes>
                    <Route path='/auth' element={<AuthPage />} />
                    <Route path='/' element={<HomePage />} />
                    <Route element={<ProtectedRoute />}>
                        <Route path='/profile' element={<Profile />} />
                        <Route path='/dashboard' element={<DashboardRouter />} />
                        <Route path='/principal-page' element={<PrincipalPage />} />
                    </Route>
                </Routes>
            </Router>
        </>
    )
}

export default AppRouter;