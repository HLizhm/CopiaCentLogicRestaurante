import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from '/src/paginas/HomePage/HomePage.jsx';
import AuthPage from '/src/paginas/AuthPage/AuthPage.jsx';
import PrincipalPage from '../paginas/PrincipalPage/PrincipalPage.jsx';
import Profile from '/src/paginas/Profile/Profile.jsx';
import { StaffManagement } from '../paginas/StaffManagement/StaffManagement.jsx';
import ProtectedRoute from './ProtectedRoute';
import { useLoadUser } from '../hooks/useLoadUser.js';
import { useValidateToken } from '../hooks/useValidateToken.js';
import TablesManagementPage from '../paginas/TablesManagementPage/TablesManagementPage';
import TakeOrderPage from '../paginas/TakeOrderPage/TakeOrderPage.jsx';
import Changelog from '../paginas/Changelog/Changelog.jsx';
import ProgressOverview from '../paginas/ProgressOverview/ProgressOverview.jsx';

const AppRouter = () => {
    useLoadUser();
    useValidateToken();
    return (
        <>
            <Router>
                <Routes>
                    <Route path='/auth' element={<AuthPage />} />
                    <Route path='/' element={<HomePage />} />
                    <Route path='/changelog' element={<Changelog />} />
                    <Route path='/progreso' element={<ProgressOverview />} />
                    <Route element={<ProtectedRoute />}>
                        <Route path='/profile' element={<Profile />} />
                        <Route path='/principal-page' element={<PrincipalPage />} />
                        <Route path='/tables-management-page' element={<TablesManagementPage />}/>
                        <Route path='/staff-management' element={<StaffManagement />} />
                        <Route path='/take-order' element={<TakeOrderPage />} />
                    </Route>
                </Routes>
            </Router>
        </>
    )
}

export default AppRouter;