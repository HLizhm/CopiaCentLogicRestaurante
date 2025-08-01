import { useSelector } from 'react-redux';
import { LoadingScreen } from "../componentes/LoadingScreen/LoadingScreen";
import { isTokenExpired } from "../utils/tokenUtils.js";
import { Navbar } from '../componentes/Navbar/Navbar.jsx';
import { useEffect, useState } from "react";
import { useLocation, Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {

    const location = useLocation();

    const [loading, setLoading] = useState(true);

    const { isAuthenticated, token } = useSelector(state => state.auth);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, [isAuthenticated, token]);

    if (loading) {
        return <LoadingScreen />;
    }

    if (isAuthenticated && !isTokenExpired(token)) {
        return <>
            <Navbar />
            <Outlet />
        </>;
    }
    
    return <Navigate to='/auth' replace state={{ from: location.pathname }} />
}

export default ProtectedRoute;